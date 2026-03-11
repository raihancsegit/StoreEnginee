<?php

namespace StoreEngine\Integrations;

if ( ! defined( 'ABSPATH' ) ) {
	die();
}

use StoreEngine\Addons\Subscription\Classes\Subscription;
use StoreEngine\Classes\AbstractOrder;
use StoreEngine\Classes\Data\IntegrationRepositoryData;
use StoreEngine\Classes\Integration;
use StoreEngine\Classes\Order;
use StoreEngine\Classes\Order\OrderItemProduct;
use StoreEngine\Classes\OrderStatus\OrderStatus;
use StoreEngine\Utils\ArrayUtil;
use StoreEngine\Utils\Constants;
use StoreEngine\Utils\Helper;
use StoreEnginePro\Addons\InstallmentPlan\Classes\InstallmentPlan;

abstract class AbstractIntegration {
	protected static $integrations = [];
	protected $id;
	protected $label;
	protected $logo;

	public function __construct() {
		$this->id    = $this->get_id();
		$this->label = $this->get_label();
		$this->logo  = $this->get_logo();
		$this->dispatch_hooks();
		self::$integrations[ $this->id ] = $this;
	}

	public static function get_integration( $id ) {
		return self::$integrations[ $id ] ?? null;
	}

	abstract public function get_id();

	abstract public function get_label();

	abstract public function get_logo();

	abstract public function enabled();

	abstract public function get_items_label(): string;

	abstract public function get_items( array $args = [] );

	abstract public function get_item();

	abstract protected function purchase_created( Integration $integration, AbstractOrder $order, OrderItemProduct $order_item );

	abstract protected function purchase_removed( Integration $integration, AbstractOrder $order, OrderItemProduct $order_item );

	public function dispatch_hooks() {
		if ( $this->enabled() ) {
			add_action( 'storeengine/order/payment_status_changed', [ $this, 'order_payment_status_changed' ], 10, 2 );
			add_action( 'storeengine/subscription/status_updated', [ $this, 'subscription_status_updated' ], 10, 3 );
			add_action( 'storeengine_pro/installment-plan/status_updated', [ $this, 'installment_status_updated' ], 10, 3 );
		}
	}

	public function order_payment_status_changed( Order $order, string $status ) {
		foreach ( $order->get_line_product_items() as $order_item ) {
			if ( 'onetime' !== $order_item->get_price_type() ) {
				continue;
			}

			if ( 'paid' === $status ) {
				$this->run_integration( $order_item, $order );
				continue;
			}

			$this->remove_integration( $order_item, $order );
		}
	}

	public function subscription_status_updated( Subscription $subscription, string $new_status ) {
		foreach ( $subscription->get_line_product_items() as $order_item ) {

			if ( 'active' === $new_status ) {
				$this->run_integration( $order_item, $subscription );
				continue;
			}

			$this->remove_integration( $order_item, $subscription );
		}
	}

	public function installment_status_updated( InstallmentPlan $installment_plan, string $new_status ) {
		foreach ( $installment_plan->get_line_product_items() as $order_item ) {
			if ( in_array( $new_status , [ 'active', 'completed' ], true ) ) {
				$this->run_integration( $order_item, $installment_plan );
				continue;
			}

			$this->remove_integration( $order_item, $installment_plan );
		}
	}

	protected function run_integration( OrderItemProduct $order_item, AbstractOrder $order ) {
		$integrations   = Helper::get_integrations_by_price_id( $order_item->get_price_id() );
		$handle_outside = apply_filters( 'storeengine/integrations/run_integration_outside', false, $integrations, $order_item );

		if ( $handle_outside ) {
			return;
		}

		foreach ( $integrations as $integration ) {
			if ( $integration->get_provider() !== $this->get_id() ) {
				continue;
			}

			$this->purchase_created( $integration, $order, $order_item );
		}
	}

	protected function remove_integration( OrderItemProduct $order_item, AbstractOrder $order ) {
		$integrations = Helper::get_integrations_by_price_id( $order_item->get_price_id() );

		if ( apply_filters( 'storeengine/integrations/run_integration_outside', false, $integrations, $order_item ) ) {
			return;
		}

		foreach ( $integrations as $integration ) {
			if ( $integration->get_provider() !== $this->get_id() ) {
				continue;
			}
			$this->purchase_removed( $integration, $order, $order_item );
		}
	}

	/**
	 * @param $integration_id
	 *
	 * @return IntegrationRepositoryData[]
	 */
	public function get_integration_repository( $integration_id ): array {
		return Helper::get_integration_repository_by_id( $this->get_id(), $integration_id );
	}

	/**
	 * Parse ID array/string into int array.
	 * @param string|string[]|int[]|float[]|object $ids
	 *
	 * @return int[]
	 */
	protected function parse_ids( $ids ): array {
		if ( empty( $ids ) || ! is_array( $ids ) ) {
			if ( is_string( $ids ) ) {
				$ids = explode( ',', $ids );
			} elseif ( is_object( $ids ) ) {
				$ids = array_values( get_object_vars( $ids ) );
			} else {
				$ids = [];
			}
		}

		ArrayUtil::flatten( $ids );
		sort( $ids );

		return array_unique( array_filter( array_map( 'absint', $ids ) ) );
	}

	/* ------------------------
	 * Deprecated Methods.
	 * ------------------------ */

	/**
	 * @param Order $order
	 * @param string $status
	 *
	 * @return void
	 * @deprecated 1.6.9
	 */
	protected function handle_order_unpaid_status( Order $order, string $status ) {}

	/**
	 * @param Subscription $subscription
	 * @param string $new_status
	 *
	 * @return void
	 * @deprecated 1.6.9
	 */
	protected function handle_subscription_paid_status( Subscription $subscription, string $new_status ) {}

	/**
	 * @param Subscription $subscription
	 * @param string $new_status
	 *
	 * @return void
	 * @deprecated 1.6.9
	 */
	protected function handle_subscription_unpaid_status( Subscription $subscription, string $new_status ) {}
}
