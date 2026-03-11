import { __ } from '@wordpress/i18n';
import ListTable from '@Components/ListTable';
import { useFormikContext } from 'formik';
import { get_route_path } from '@Utils/helper';
import { Link } from 'react-router-dom';
import Currency from '@Components/Currency';

const RelatedOrders = () => {
	const { values } = useFormikContext();
	const columns = [
		{
			name: __( 'Order Number', 'storeengine' ),
			cell: ( row ) => {
				return (
					<Link
						to={ get_route_path( {
							page: 'storeengine-orders',
							id: row.id,
							action: 'edit',
						} ) }
						className="order-details"
					>
						#{ row.id }
					</Link>
				);
			},
		},
		// {
		// 	name: __( 'Relationship', 'storeengine' ),
		// 	cell: ( row ) => {
		// 		return (
		// 			<div className="storeenging-table-title-wrap">
		// 				{ 'parent_order' === row.order_type ? __( 'Parent Order', 'storeengine' ) : __( 'Renewal Order', 'storeengine' ) }
		// 			</div>
		// 		);
		// 	},
		// },
		{
			name: __( 'Date', 'storeengine' ),
			cell: ( row ) => {
				return (
					<div className="storeenging-table-title-wrap">
						<time
							dateTime={ moment
								.utc( row.order_placed_date )
								.local()
								.format( 'YYYY-MM-DD HH:mm:ss' ) }
							title={ moment
								.utc( row.order_placed_date )
								.local()
								.format( 'YYYY-MM-DD HH:mm:ss' ) }
						>
							{ moment
								.utc( row.order_placed_date )
								.local()
								.startOf( 'hour' )
								.fromNow() }
						</time>
					</div>
				);
			},
		},
		{
			name: __( 'Status', 'storeengine' ),
			cell: ( row ) => {
				return (
					<div className="status-cell">
						<div
							className={ `storeengine-status storeengine-status--${ row.status }` }
						>
							{ row.status }
						</div>
					</div>
				);
			},
		},
		{
			name: __( 'TOTAL', 'storeengine' ),
			cell: ( row ) => {
				return (
					<div className="storeenging-table-title-wrap">
						<Currency value={ row.total_amount } />
					</div>
				);
			},
		},
	];

	return (
		<div className="storeengine-content-section">
			<p className="storeengine-heading">
				{ ' ' }
				{ __( 'Related Orders', 'storeengine' ) }
			</p>
			<ListTable
				columns={ columns }
				data={ values.related_orders }
				showColumnFilter={ false }
				showSubHeader={ false }
				isRowSelectable={ false }
				suffix="subscription-purchase-items"
			/>
		</div>
	);
};
export default RelatedOrders;
