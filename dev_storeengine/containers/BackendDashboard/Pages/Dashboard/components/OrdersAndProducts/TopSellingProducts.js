import React from 'react';
import { __, sprintf } from '@wordpress/i18n';
import AnalyticsSectionHeader from '@Components/AnalyticsSectionHeader';
import Price from '@Components/Currency';
import ChangeRate from '@Components/ChangeRate';
import { Link } from 'react-router-dom';

import './styles.scss';
import { get_route_path } from '@Utils/helper';

const TopSellingProducts = ( { products, timeline } ) => {
	return (
		<div className="storeengine-dashboard-products storeengine-analytics-section-card">
			<AnalyticsSectionHeader
				label={ __( 'Top Selling Products', 'storeengine' ) }
				timeline={ timeline }
			/>
			<div className="storeengine-dashboard-products__product-lists">
				{ products && products.length ? (
					products.map( ( product, index ) => (
						<div
							className="storeengine-dashboard-products__product-row"
							key={ index }
						>
							<div className="storeengine-dashboard-products__product-rank">
								{ index + 1 }
							</div>
							<div className="storeengine-dashboard-products__product-info">
								<p className="storeengine-dashboard-products__product-name">
									<Link
										to={ get_route_path( {
											page: 'products',
											id: product.product_id,
											action: 'edit',
										} ) }
									>
										{ product.product_name }
									</Link>
								</p>
								<p className="storeengine-dashboard-products__product-stats">
									<span>
										{ sprintf(
											// translators: %d number of item sold.
											__( '%d sold', 'storeengine' ),
											product.units_sold
										) }
									</span>
									<span> • </span>
									<span>
										<Price value={ product.total_sales } />
									</span>
								</p>
							</div>
							<div className="storeengine-dashboard-products__product-change">
								<ChangeRate rate={ product.sales_rate } />
							</div>
						</div>
					) )
				) : (
					<p>{ __( 'Not enough data.', 'storeengine' ) }</p>
				) }
			</div>
		</div>
	);
};

export default React.memo( TopSellingProducts );
