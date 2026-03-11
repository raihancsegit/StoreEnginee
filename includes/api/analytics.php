<?php

namespace StoreEngine\API;

use DateTime;
use StoreEngine\API\Schema\AnalyticsSchema;
use StoreEngine\Classes\Countries;
use StoreEngine\Classes\OrderCollection;
use StoreEngine\Utils\Caching;
use StoreEngine\Utils\Helper;
use WP_Error;
use WP_REST_Controller;
use WP_REST_Request;
use WP_REST_Response;
use WP_REST_Server;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

class Analytics extends WP_REST_Controller {
	use AnalyticsSchema;

	public static function init() {
		$self            = new self();
		$self->namespace = STOREENGINE_PLUGIN_SLUG . '/v1';
		$self->rest_base = 'analytics';

		add_action( 'rest_api_init', [ $self, 'register_routes' ] );
	}

	public function register_routes() {
		register_rest_route( $this->namespace, '/' . $this->rest_base, [
			[
				'methods'             => WP_REST_Server::READABLE,
				'callback'            => [ $this, 'get_analytics' ],
				'permission_callback' => [ $this, 'get_permission_check' ],
				'args'                => [
					'context' => $this->get_context_param( [ 'default' => 'view' ] ),
					'from'    => [
						'title'       => __( 'From Date', 'storeengine' ),
						'type'        => 'string',
						'description' => __( 'Start unix timestamp.', 'storeengine' ),
						'default'     => gmdate( 'Y-m-d', strtotime( '- 1 month' ) ),
					],
					'to'      => [
						'title'       => __( 'To', 'storeengine' ),
						'type'        => 'string',
						'description' => __( 'End unix timestamp.', 'storeengine' ),
						'default'     => gmdate( 'Y-m-d' ),
					],
					'compare' => [
						'title'       => __( 'Compare days', 'storeengine' ),
						'type'        => 'integer',
						'description' => __( 'Compare data with last xx days.', 'storeengine' ),
						'default'     => 30,
					],
				],
			],
		] );
	}

	public function get_permission_check() {
		return Helper::check_rest_user_cap( 'manage_options' );
	}

	public static function add_refund_statuses( array $statuses ): array {
		$statuses[] = 'refunded';

		return $statuses;
	}

	public function get_analytics( WP_REST_Request $request ) {
		if ( ! rest_parse_date( $request->get_param( 'from' ) . ' 00:00:00' ) ) {
			return new WP_Error( 'invalid_form_date', __( 'Invalid from date.', 'storeengine' ) );
		}

		if ( ! rest_parse_date( $request->get_param( 'to' ) . ' 00:00:00' ) ) {
			return new WP_Error( 'invalid_to_date', __( 'Invalid to date.', 'storeengine' ) );
		}

		if ( strtotime( Helper::get_first_order_date( 'Y-m-d' ) ) > strtotime( $request->get_param( 'from' ) ) ) {
			$request->set_param( 'from', Helper::get_first_order_date( 'Y-m-d' ) );
		}

		$args = [
			$request->get_param( 'from' ),
			$request->get_param( 'to' ),
			$request->get_param( 'compare' )
		];

		return rest_ensure_response( [
			'stats'         => [
				[
					'label' => __( 'Sales', 'storeengine' ),
					'icon'  => 'money-receive',
					'data'  => $this->get_sales_stats( ...$args ),
				],
				[
					'label' => __( 'Orders', 'storeengine' ),
					'icon'  => 'bag',
					'data'  => $this->get_orders_stats( ...$args ),
				],
				[
					'label' => __( 'Refund', 'storeengine' ),
					'icon'  => 'money-send',
					'data'  => $this->get_refund_stats( ...$args ),
				],
				[
					'label' => __( 'New Customers', 'storeengine' ),
					'icon'  => 'users',
					'data'  => $this->get_customer_stats( ...$args ),
				],
			],
			'growth'        => $this->growth_report( ...$args ),
			'heat_map'      => $this->heat_map( ...$args ),
			'recent_orders' => $this->get_recent_orders(),
			'top_products'  => $this->get_top_selling_products( ...$args ),
		] );
	}

	protected function get_sales_stats( string $from, string $to, int $compare ): array {
		global $wpdb;

		// Not checking any refunds here, only total sales amount. Including refunds might brake the output,
		// As when there's no sales but refund(s) in any specific day and admin only checking that day's analytics.
		// This will then return the total refund as sales value.
		$query = $wpdb->prepare( "
		    SELECT
		        curr.total_sales AS current_sales,
		        prev.total_sales AS previous_sales,
		        CASE
		            WHEN prev.total_sales = 0 THEN NULL
		            ELSE ROUND(
		                ((curr.total_sales - prev.total_sales) / prev.total_sales) * 100,
		                2
		            )
		        END AS sales_rate
		    FROM (
	            SELECT
	                COALESCE(SUM(CAST(total.meta_value AS DECIMAL(10,2))), 0) AS total_sales
	            FROM
	                {$wpdb->prefix}storeengine_orders_meta AS total
	            INNER JOIN
	                {$wpdb->prefix}storeengine_orders_meta AS date_meta
	                ON total.order_id = date_meta.order_id
	            WHERE
	                total.meta_key = '_total'
	                AND date_meta.meta_key = '_order_placed_date_gmt'
	                AND CAST(date_meta.meta_value AS DATE) BETWEEN %s AND %s
	        ) AS curr
		    CROSS JOIN (
	            SELECT
	                COALESCE(SUM(CAST(total.meta_value AS DECIMAL(10,2))), 0) AS total_sales
	            FROM
	                {$wpdb->prefix}storeengine_orders_meta AS total
	            INNER JOIN
	                {$wpdb->prefix}storeengine_orders_meta AS date_meta
	                ON total.order_id = date_meta.order_id
	            WHERE
	                total.meta_key = '_total'
	                AND date_meta.meta_key = '_order_placed_date_gmt'
	                AND CAST(date_meta.meta_value AS DATE)
	                    BETWEEN DATE_SUB(%s, INTERVAL %d DAY) AND DATE_SUB(%s, INTERVAL %d DAY)
	        ) AS prev;
			",
			$from,
			$to,
			$from,
			$compare,
			$to,
			$compare
		);
		$key   = $this->get_cache_key( 'storeengine_orders', $query, $from, $to, $compare );
		$data  = wp_cache_get( $key, 'storeengine_orders-queries' );
		if ( false === $data ) {
			$result = $wpdb->get_row( $query ); // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery, WordPress.DB.PreparedSQL.NotPrepared -- prepared above.

			if ( $result ) {
				$data = [
					'count'  => (float) $result->current_sales,
					'format' => true,
					'rate'   => (float) $result->sales_rate,
				];
				wp_cache_set( $key, $data, 'storeengine_orders-queries' );
			} else {
				$data = [
					'count' => __( 'N/A', 'storeengine' ),
					'rate'  => 0,
				];
			}
		}

		return $data;
	}

	protected function get_orders_stats( string $from, string $to, int $compare ): array {
		global $wpdb;

		// Fetch total and comparison period order counts
		$query = $wpdb->prepare( "
		SELECT
			SUM(CASE
				WHEN DATE(m.meta_value) BETWEEN %s AND %s THEN 1
				ELSE 0
			END) AS total_orders,
			SUM(CASE
				WHEN DATE(m.meta_value) BETWEEN DATE_SUB(%s, INTERVAL %d DAY)
				     AND DATE_SUB(%s, INTERVAL 1 DAY)
				THEN 1
				ELSE 0
			END) AS compare_orders
		FROM {$wpdb->prefix}storeengine_orders AS o
		INNER JOIN {$wpdb->prefix}storeengine_orders_meta AS m
			ON o.id = m.order_id
		WHERE
			o.type = 'order'
			AND m.meta_key = '_order_placed_date_gmt'
			AND m.meta_value <> ''
	", $from, $to, $from, $compare, $from );
		$key   = $this->get_cache_key( 'storeengine_orders', $query, $from, $to, $compare );
		$data  = wp_cache_get( $key, 'storeengine_orders-queries' );

		if ( false === $data ) {
			$result = $wpdb->get_row( $query ); // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery, WordPress.DB.PreparedSQL.NotPrepared -- prepared above.

			if ( $result ) {
				$total_orders   = (int) $result->total_orders;
				$compare_orders = (int) $result->compare_orders;

				// Calculate rate (increase/decrease)
				if ( $compare_orders > 0 ) {
					$order_rate = round( ( ( $total_orders - $compare_orders ) / $compare_orders ) * 100, 2 );
				} else {
					$order_rate = $total_orders > 0 ? 100 : 0;
				}

				$data = [
					'count' => $total_orders,
					'rate'  => $order_rate,
				];

				wp_cache_set( $key, $data, 'storeengine_orders-queries' );
			} else {
				$data = [
					'count' => __( 'N/A', 'storeengine' ),
					'rate'  => 0,
				];
			}
		}

		return $data;
	}

	protected function get_refund_stats( string $from, string $to, int $compare ): array {
		global $wpdb;

		$query = $wpdb->prepare( "
		    SELECT
		        curr.total_refunds AS current_refunds,
		        prev.total_refunds AS previous_refunds,
		        CASE
		            WHEN prev.total_refunds = 0 THEN NULL
		            ELSE ROUND(
		                ((curr.total_refunds - prev.total_refunds) / prev.total_refunds) * 100,
		                2
		            )
		        END AS refund_rate
		    FROM
		        (
		            SELECT
		                COALESCE(SUM(CAST(o.total_amount AS DECIMAL(10,2))), 0) AS total_refunds
		            FROM {$wpdb->prefix}storeengine_orders AS o
		            WHERE o.type = 'refund_order'
		              AND CAST(o.date_created_gmt AS DATE) BETWEEN %s AND %s
		        ) AS curr
		    CROSS JOIN
		        (
		            SELECT
		                COALESCE(SUM(CAST(o.total_amount AS DECIMAL(10,2))), 0) AS total_refunds
		            FROM {$wpdb->prefix}storeengine_orders AS o
		            WHERE o.type = 'refund_order'
		              AND CAST(o.date_created_gmt AS DATE)
		                BETWEEN DATE_SUB(%s, INTERVAL %d DAY)
		                AND DATE_SUB(%s, INTERVAL %d DAY)
		        ) AS prev
			",
			// current
			$from, $to,
			// previous
			$from, $compare, $to, $compare
		);
		$key   = $this->get_cache_key( 'storeengine_orders', $query, $from, $to, $compare );
		$data  = wp_cache_get( $key, 'storeengine_orders-queries' );
		if ( false === $data ) {
			$result = $wpdb->get_row( $query ); // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery, WordPress.DB.PreparedSQL.NotPrepared -- prepared above.

			if ( $result ) {
				$data = [
					'count'  => (float) $result->current_refunds,
					'format' => true,
					'rate'   => (float) $result->refund_rate,
				];

				wp_cache_set( $key, $data, 'storeengine_orders-queries' );
			} else {
				$data = [
					'count'  => __( 'N/A', 'storeengine' ),
					'format' => false,
					'rate'   => 0,
				];
			}
		}

		return $data;
	}

	protected function get_customer_stats( string $from, string $to, int $compare ): array {
		global $wpdb;

		$query = $wpdb->prepare( "
			    SELECT
			        curr.new_customers AS current_customers,
			        prev.new_customers AS previous_customers,
			        CASE
			            WHEN prev.new_customers = 0 THEN NULL
			            ELSE ROUND(
			                ((curr.new_customers - prev.new_customers) / prev.new_customers) * 100,
			                2
			            )
			        END AS customer_rate
			    FROM
			        (
			            SELECT COUNT(u.ID) AS new_customers
			            FROM {$wpdb->users} AS u
			            INNER JOIN {$wpdb->usermeta} AS um
			                ON um.user_id = u.ID
			                AND um.meta_key = %s
			                AND um.meta_value LIKE %s
			            WHERE
			                DATE(u.user_registered) BETWEEN %s AND %s
			        ) AS curr
			    CROSS JOIN
			        (
			            SELECT COUNT(u.ID) AS new_customers
			            FROM {$wpdb->users} AS u
			            INNER JOIN {$wpdb->usermeta} AS um
			                ON um.user_id = u.ID
			                AND um.meta_key = %s
			                AND um.meta_value LIKE %s
			            WHERE
			                DATE(u.user_registered)
			                BETWEEN DATE_SUB(%s, INTERVAL %d DAY)  AND DATE_SUB(%s, INTERVAL %d DAY)
			        ) AS prev
			",
			$wpdb->prefix . 'capabilities', '%storeengine_customer%',
			$from, $to,
			$wpdb->prefix . 'capabilities', '%storeengine_customer%',
			$from, $compare, $to, $compare
		);
		$key   = $this->get_cache_key( 'users', $query, $from, $to, $compare );
		$data  = wp_cache_get( $key, 'users-queries' );

		if ( false === $data ) {
			$result = $wpdb->get_row( $query ); // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery, WordPress.DB.PreparedSQL.NotPrepared -- prepared above.

			if ( $result ) {
				$data = [
					'count' => (float) $result->current_customers,
					'rate'  => (float) $result->customer_rate,
				];

				wp_cache_set( $key, $data, 'storeengine_orders-queries' );
			} else {
				$data = [
					'count' => __( 'N/A', 'storeengine' ),
					'rate'  => 0,
				];
			}
		}

		return $data;
	}

	protected function growth_report( string $from, string $to ): array {
		global $wpdb;

		// Chart data structure.
		$chart_data = [
			'datasets' => [
				[
					'label'           => __( 'Sales', 'storeengine' ),
					'format'          => true,
					'data'            => [],
					'borderColor'     => '#16A34A',
					'backgroundColor' => '#16A34A',
				],
				[
					'label'           => __( 'Refunds', 'storeengine' ),
					'format'          => true,
					'data'            => [],
					'borderColor'     => '#FF4D4D',
					'backgroundColor' => '#FF4D4D',
				],
				[
					'label'           => __( 'Orders', 'storeengine' ),
					'data'            => [],
					'borderColor'     => '#FF7A00',
					'backgroundColor' => '#FF7A00',
				],
			]
		];

		// Prepare query.
		$query   = $wpdb->prepare(
			"
				SELECT
					daily.date,
					COALESCE(SUM(daily.sales), 0) AS total_sales,
					COALESCE(SUM(daily.refunds), 0) AS total_refunds,
					COALESCE(SUM(daily.orders), 0) AS total_orders
				FROM (
					-- Orders: count by _order_placed_date_gmt meta, same as get_orders_stats()
					SELECT
						DATE(dm.meta_value) AS date,
						SUM(CAST(o.total_amount AS DECIMAL(10,2))) AS sales,
						0 AS refunds,
						COUNT(DISTINCT dm.order_id) AS orders
					FROM {$wpdb->prefix}storeengine_orders_meta AS dm
					LEFT JOIN {$wpdb->prefix}storeengine_orders AS o
						ON o.id = dm.order_id
					WHERE
						dm.meta_key = '_order_placed_date_gmt'
						AND dm.meta_value <> ''
						AND DATE(dm.meta_value) BETWEEN %s AND %s
						AND (o.type = 'order' OR o.type IS NULL)
					GROUP BY DATE(dm.meta_value)

					UNION ALL

					-- Refunds
					SELECT
						DATE(o.date_created_gmt) AS date,
						0 AS sales,
						SUM(CAST(o.total_amount AS DECIMAL(10,2))) AS refunds,
						0 AS orders
					FROM {$wpdb->prefix}storeengine_orders AS o
					WHERE
						o.type = 'refund_order'
						AND DATE(o.date_created_gmt) BETWEEN %s AND %s
					GROUP BY DATE(o.date_created_gmt)
				) AS daily
				GROUP BY daily.date
				ORDER BY daily.date ASC
				",
			$from,
			$to,
			$from,
			$to
		);
		$key     = $this->get_cache_key( 'storeengine_orders', $query, $from, $to );
		$data = wp_cache_get( $key, 'storeengine_orders-queries' );

		if ( false === $data ) {
			$results = $wpdb->get_results( $query, OBJECT_K ); // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery, WordPress.DB.PreparedSQL.NotPrepared -- prepared above.

			// Continuous date range
			$start = new DateTime( $from );
			$end   = new DateTime( $to );
			$end->modify( '+1 day' );

			$data = [
				'labels'  => [],
				'sales'   => [],
				'refunds' => [],
				'orders'  => [],
			];

			for ( $date = $start; $date < $end; $date->modify( '+1 day' ) ) {
				$day              = $date->format( 'Y-m-d' );
				$data['labels'][] = $date->format( 'M j, Y' );

				if ( isset( $results[ $day ] ) ) {
					$row               = $results[ $day ];
					$data['sales'][]   = abs( (float) $row->total_sales );
					$data['refunds'][] = abs( (float) $row->total_refunds );
					$data['orders'][]  = (int) $row->total_orders;
				} else {
					$data['sales'][]   = 0;
					$data['refunds'][] = 0;
					$data['orders'][]  = 0;
				}
			}

			$data['totals'] = [
				'sales'      => array_sum( $data['sales'] ),
				'refunds'    => array_sum( $data['refunds'] ),
				'orders'     => array_sum( $data['orders'] ),
				'avg_return' => 0,
			];

			// Refund rate.
			if ( $data['totals']['sales'] && $data['totals']['refunds'] ) {
				$data['totals']['avg_return']  = ( $data['totals']['refunds'] / $data['totals']['sales'] ) * 100;
			}

			wp_cache_set( $key, $data, 'storeengine_orders-queries' );
		}

		$chart_data['labels']              = $data['labels'];
		$chart_data['totals']              = $data['totals'];
		$chart_data['datasets'][0]['data'] = $data['sales'];
		$chart_data['datasets'][1]['data'] = $data['refunds'];
		$chart_data['datasets'][2]['data'] = $data['orders'];

		return $chart_data;
	}

	protected function heat_map( string $from, string $to ): array {
		global $wpdb;

		$query = $wpdb->prepare( "
			    SELECT
			        oa.country AS country,
			        COUNT(DISTINCT oa.order_id) AS total
			    FROM {$wpdb->prefix}storeengine_orders_meta AS om
			    INNER JOIN {$wpdb->prefix}storeengine_order_addresses AS oa
			        ON om.order_id = oa.order_id
			        AND oa.address_type = 'billing'
			    WHERE om.meta_key = '_order_placed_date_gmt'
			      AND om.meta_value <> ''
			      AND DATE(om.meta_value) BETWEEN %s AND %s
			    GROUP BY oa.country
			    ORDER BY total DESC
			",
			$from, $to
		);
		$key   = $this->get_cache_key( 'storeengine_orders', $query, $from, $to );
		$data  = wp_cache_get( $key, 'storeengine_orders-queries' );

		if ( false === $data ) {
			$data    = [];
			$results = $wpdb->get_results( $query, ARRAY_N );  // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery, WordPress.DB.PreparedSQL.NotPrepared -- prepared above.

			foreach ( $results as [$cc, $total] ) {
				if ( ! $cc ) {
					continue;
				}

				$name   = Countries::init()->get_country( $cc ) ?? $cc;
				$data[] = [
					'cc'    => $cc,
					'name'  => $name,
					'value' => (int) $total,
				];
			}

			wp_cache_set( $key, $data, 'storeengine_orders-queries' );
		}

		return $data;
	}

	protected function get_recent_orders(): array {
		$query = new OrderCollection( [
			'per_page' => 6,
			'orderby'  => 'id',
			'order'    => 'DESC',
			'where'    => [
				'relation' => 'AND',
				[
					'key'   => 'type',
					'value' => 'order',
				],
				[
					'key'     => 'status',
					'value'   => [ 'pending', 'completed', 'processing', 'payment_confirmed' ],
					'compare' => 'IN',
				],
			],
		] );

		if ( ! $query->have_results() ) {
			return [];
		}

		$data = [];
		$na   = __( 'N/A', 'storeengine' );

		while ( $query->have_results() ) {
			$order    = $query->next_result();
			$products = $order->get_line_product_items();
			$total    = count( $products );

			if ( $total ) {
				$product = reset( $products )->get_name();
				if ( $total > 1 ) {
					// translators: %1$s. Product name, %2$d. Number of remaining item (count).
					$product = sprintf( __( '%1$s and %2$d more', 'storeengine' ), $product, $total - 1 );
				}
			} else {
				$product = $na;
			}

			$date  = $na;
			$since = $na;

			if ( $order->get_order_placed_date_gmt() ) {
				$date  = $order->get_order_placed_date_gmt()->format( 'Y-m-d H:i:s' );
				/* translators: %s: Human-readable time difference. */
				$since = sprintf( __( '%s ago', 'storeengine' ), human_time_diff( $order->get_order_placed_date_gmt()->format( 'U' ) ) );
			}

			$data[] = [
				'product'  => $product,
				'customer' => $order->get_customer() ? $order->get_customer()->get_name() : __( 'N/A', 'storeengine' ),
				'amount'   => $order->get_total(),
				'status'   => $order->get_status(),
				'payment'  => $order->get_paid_status(),
				'date'     => $date,
				'since'    => $since,
			];
		}

		return $data;
	}

	/**
	 * Get Top Selling Products.
	 *
	 * @param string $from From Date.
	 * @param string $to To Date.
	 * @param int $compare Compare to (days).
	 *
	 * @return array
	 */
	protected function get_top_selling_products( string $from, string $to, int $compare ): array {
		global $wpdb;

		// @TODO Use order-product-lookup table data.
		//       Also, if product id not found in post table, show them as deleted/remmoved item.
		$query = $wpdb->prepare( "
			SELECT
			    product_id,
			    product_name,
			    total_sales,
			    units_sold,
			    compare_sales,
			    compare_units,
			    CASE
			        WHEN compare_sales = 0 AND total_sales > 0 THEN 100
			        WHEN compare_sales = 0 THEN 0
			        ELSE ROUND( (total_sales - compare_sales) / compare_sales * 100, 2 )
			    END AS sales_rate,
			    CASE
			        WHEN compare_units = 0 AND units_sold > 0 THEN 100
			        WHEN compare_units = 0 THEN 0
			        ELSE ROUND( (units_sold - compare_units) / compare_units * 100, 2 )
			    END AS units_rate
			FROM (
			    -- This subquery computes total/current & previous period aggregates
			    SELECT
			        p.ID AS product_id,
			        p.post_title AS product_name,
			        SUM(CASE WHEN DATE(date_meta.meta_value) BETWEEN %s AND %s
			                 THEN CAST(line_total.meta_value AS DECIMAL(10,2))
			                 ELSE 0 END) AS total_sales,
			        SUM(CASE WHEN DATE(date_meta.meta_value) BETWEEN %s AND %s
			                 THEN CAST(quantity.meta_value AS UNSIGNED)
			                 ELSE 0 END) AS units_sold,
			        SUM(CASE WHEN DATE(date_meta.meta_value) BETWEEN DATE_SUB(%s, INTERVAL %d DAY) AND DATE_SUB(%s, INTERVAL 1 DAY)
			                 THEN CAST(line_total.meta_value AS DECIMAL(10,2))
			                 ELSE 0 END) AS compare_sales,
			        SUM(CASE WHEN DATE(date_meta.meta_value) BETWEEN DATE_SUB(%s, INTERVAL %d DAY) AND DATE_SUB(%s, INTERVAL 1 DAY)
			                 THEN CAST(quantity.meta_value AS UNSIGNED)
			                 ELSE 0 END) AS compare_units
			    FROM {$wpdb->prefix}storeengine_order_items AS oi
			    INNER JOIN {$wpdb->prefix}storeengine_order_item_meta AS product_id
			        ON product_id.order_item_id = oi.order_item_id
			        AND product_id.meta_key = '_product_id'
			    INNER JOIN {$wpdb->prefix}storeengine_order_item_meta AS quantity
			        ON quantity.order_item_id = oi.order_item_id
			        AND quantity.meta_key = '_quantity'
			    INNER JOIN {$wpdb->prefix}storeengine_order_item_meta AS line_total
			        ON line_total.order_item_id = oi.order_item_id
			        AND line_total.meta_key = '_line_total'
			    INNER JOIN {$wpdb->prefix}storeengine_orders AS o
			        ON o.id = oi.order_id
			        AND o.type = 'order'
			        AND o.status IN ('processing', 'payment_confirmed', 'completed')
			    INNER JOIN {$wpdb->prefix}storeengine_orders_meta AS date_meta
			        ON date_meta.order_id = o.id
			        AND date_meta.meta_key = '_order_placed_date_gmt'
			    INNER JOIN {$wpdb->prefix}posts AS p
			        ON p.ID = product_id.meta_value
			        AND p.post_type = 'storeengine_product'
			        AND p.post_status = 'publish'
			    WHERE date_meta.meta_value <> ''
			    GROUP BY p.ID, p.post_title
			) AS totals
			WHERE total_sales > 0
			ORDER BY total_sales DESC
			LIMIT 5;
			",
			// Current period
			$from, $to,
			$from, $to,
			// Compare period
			$from, $compare, $from,
			$from, $compare, $from,
		);
		// Expire cache on posts update for product name changes.
		$key     = $this->get_cache_key( 'storeengine_orders', $query, $from, $to, $compare ) . ':' . wp_cache_get_last_changed( 'posts' );
		$results = wp_cache_get( $key, 'storeengine_orders-queries' );

		if ( false === $results ) {
			$results = $wpdb->get_results( $query ); // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery, WordPress.DB.PreparedSQL.NotPrepared -- prepared above.

			if ( ! empty( $results ) ) {
				foreach ( $results as $result ) {
					$result->product_id    = (int) $result->product_id;
					$result->total_sales   = (float) $result->total_sales;
					$result->units_sold    = (int) $result->units_sold;
					$result->compare_sales = (float) $result->compare_sales;
					$result->compare_units = (int) $result->compare_units;
					$result->sales_rate    = (float) $result->sales_rate;
					$result->units_rate    = (float)$result->units_rate;
				}
			}

			wp_cache_set( $key, $results, 'storeengine_orders-queries' );
		}

		return $results ?: [];
	}

	protected function get_cache_key( $group, $sql, ...$args): string {
		return get_class( $this ) . ':' . Caching::get_query_cache_key( $group, $sql, ...$args );
	}

	/**
	 * @param $request
	 *
	 * @return WP_REST_Response
	 * @deprecated 1.5.7
	 */
	public function get_analytics_old( $request ): WP_REST_Response {
		// HTML datetime-local tag doesn't have seconds.
		$start_date = gmdate( 'Y-m-d H:i:00', strtotime( $request->get_param( 'start_date' ) ) );
		$end_date   = gmdate( 'Y-m-d H:i:59', strtotime( $request->get_param( 'end_date' ) ?? gmdate( 'd-m-Y h:i:s', strtotime( '-7 days' ) ) ) );

		add_filter( 'storeengine/order_paid_statuses', [ __CLASS__, 'add_refund_statuses' ] );

		// get data.
		$analytics    = new \StoreEngine\Classes\Analytics();
		$totals       = $analytics->get_orders_totals( $start_date, $end_date );
		$total_orders = (float) $totals->total_orders;
		$total_sales  = (float) $totals->total_sales;
		$total_tax    = (float) $totals->total_tax;

		$total_refunds = $analytics->get_total_refunds( $start_date, $end_date );
		$total_refunds = $total_refunds ? (float) $total_refunds->total_refunds : 0;
		$gross_sales   = $total_sales - $total_refunds;

		$product_sold        = $analytics->get_product_sold( $start_date, $end_date );
		$total_products_sold = $product_sold ? (float) $product_sold->total_products_sold : 0;
		$new_customers_count = Helper::get_new_customers_count( $start_date, $end_date );

		remove_filter( 'storeengine/order_paid_statuses', [ __CLASS__, 'add_refund_statuses' ] );

		$response = compact( 'total_orders', 'total_sales', 'total_refunds', 'gross_sales', 'total_tax', 'total_products_sold', 'new_customers_count' );

		return new WP_REST_Response( $response, 200 );
	}
}
