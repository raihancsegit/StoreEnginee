import React from 'react';
import { get_route_path, ucwords } from '@Utils/helper';
import { __ } from '@wordpress/i18n';
import Price from '@Components/Currency';
import { Link } from 'react-router-dom';

import './styles.scss';

const orderStatuses = {
	'auto-draft': __( 'Draft', 'storeengine' ),
	draft: __( 'Draft', 'storeengine' ),
	on_hold: __( 'On Hold', 'storeengine' ),
	pending_payment: __( 'Pending', 'storeengine' ),
	processing: __( 'Processing', 'storeengine' ),
	completed: __( 'Completed', 'storeengine' ),
	cancelled: __( 'Cancelled', 'storeengine' ),
	trash: __( 'Trash', 'storeengine' ),
};

const RecentOrders = ( { orders } ) => {
	return (
		<div className="storeengine-dashboard-orders storeengine-analytics-section-card">
			<div className="storeengine-dashboard-orders__chart-header storeengine-flex storeengine-flex-justify-between">
				<h3 className="storeengine-analytics-section--title">
					{ __( 'Recent Orders', 'storeengine' ) }
				</h3>
				<Link
					className="storeengine-dashboard-orders__view-btn"
					to={ get_route_path( {
						page: 'storeengine-orders',
					} ) }
				>
					<span>{ __( 'View All', 'storeengine' ) }</span>
					<span className="storeengine-icon storeengine-icon--right-arrow"></span>
				</Link>
			</div>
			<div className="storeengine-dashboard-orders__table">
				<table>
					<thead>
						<tr>
							<th>{ __( 'Product', 'storeengine' ) }</th>
							<th>{ __( 'Customer', 'storeengine' ) }</th>
							<th>{ __( 'Amount', 'storeengine' ) }</th>
							<th>{ __( 'Status', 'storeengine' ) }</th>
							<th>{ __( 'Date', 'storeengine' ) }</th>
						</tr>
					</thead>
					<tbody>
						{ orders && orders.length > 0 ? (
							orders.map( ( order, index ) => (
								<tr key={ index }>
									<td>{ order.product }</td>
									<td>{ order.customer }</td>
									<td>
										<Price value={ order.amount } />
									</td>
									<td>
										<span
											className={ `storeengine-dashboard-orders__status storeengine-dropdown-option--${ order.status }` }
										>
											{ orderStatuses.hasOwnProperty(
												order.status
											)
												? orderStatuses[ order.status ]
												: ucwords(
														order.status.replace(
															/-_/g,
															' '
														)
												  ) }
										</span>
									</td>
									<td>{ order.since }</td>
								</tr>
							) )
						) : (
							<tr>
								<td colSpan="5" className="text-center">
									{ __(
										'No recent orders available.',
										'storeengine'
									) }
								</td>
							</tr>
						) }
					</tbody>
				</table>
			</div>
		</div>
	);
};

export default React.memo( RecentOrders );
