import { __ } from '@wordpress/i18n';
import ListTable from '@Components/ListTable';
import { useFormikContext } from 'formik';
import { get_route_path } from '@Utils/helper';
import { Link } from 'react-router-dom';
import Currency from '@Components/Currency';
import moment from 'moment';
import Status from '@Components/Status';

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
						style={ { textDecoration: 'none' } }
					>
						#{ row.id }
					</Link>
				);
			},
		},
		{
			name: __( 'Relationship', 'storeengine' ),
			cell: ( row ) => {
				return (
					<div className="storeenging-table-title-wrap">
						{ row.payment_label }
					</div>
				);
			},
		},
		{
			name: __( 'Due By', 'storeengine' ),
			cell: ( row ) => {
				const is_due =
					'unpaid' === row.paid_status &&
					! [ 'complete', 'processing' ].includes( row.status );
				return (
					<div className="storeenging-table-title-wrap">
						{ is_due ? (
							<time
								dateTime={ moment
									.utc( row.payment_date )
									.local()
									.toISOString() }
								title={ moment
									.utc( row.payment_date )
									.local()
									.format( 'YYYY-MM-DD HH:mm:ss' ) }
							>
								{ moment
									.utc( row.payment_date )
									.local()
									.startOf( 'hour' )
									.fromNow() }
							</time>
						) : (
							<Status status={ row.paid_status } />
						) }
					</div>
				);
			},
		},
		{
			name: __( 'Status', 'storeengine' ),
			cell: ( row ) => {
				return (
					<div className="status-cell">
						<Status status={ row.status } />
					</div>
				);
			},
		},
		{
			name: __( 'Amount', 'storeengine' ),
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
				{ __( 'Payments', 'storeengine' ) }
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
