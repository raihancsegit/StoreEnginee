import React from 'react';
import { __ } from '@wordpress/i18n';
import ListTable from '@Components/ListTable';
import { useFormikContext } from 'formik';
import moment from 'moment';
import Currency from '@Components/Currency';
import { getTranslatedStatus } from '@Utils/helper';
import './styles.scss';

const CustomerOrders = () => {
	const { values } = useFormikContext();
	const { orders } = values;
	const columns = [
		{
			name: __( 'Order Id', 'storeengine' ),
			cell: ( row ) => (
				<div className="storeengine-table-title">{ row.order_id }</div>
			),
		},
		{
			name: __( 'Total Items', 'storeengine' ),
			cell: ( row ) => (
				<div className="price-cell">{ row.total_items }</div>
			),
		},
		{
			name: __( 'Total', 'storeengine' ),
			cell: ( row ) => {
				return (
					<div className="price-cell">
						{ row?.refunds_total > 0 ? (
							<>
								<del>
									{ ' ' }
									<Currency value={ row?.total } />
								</del>{ ' ' }
								<Currency
									value={ row?.total - row?.refunds_total }
								/>
							</>
						) : (
							<Currency value={ row?.total } />
						) }
					</div>
				);
			},
		},
		{
			name: __( 'Status', 'storeengine' ),
			cell: ( row ) => (
				<div
					className={ `storeengine-dropdown-option--${ row?.status } storeengine-dropdown-option` }
				>
					{ row?.status_title }
				</div>
			),
		},
		{
			name: __( 'Method', 'storeengine' ),
			cell: ( row ) => <div className="">{ row.payment_method }</div>,
		},
		{
			name: __( 'Date', 'storeengine' ),
			cell: ( row ) => {
				return (
					<div>
						<p
							dangerouslySetInnerHTML={ {
								__html: moment( row.date ).format(
									'hh:mm A <br> D MMMM, YYYY'
								),
							} }
						></p>
					</div>
				);
			},
		},
	];

	return (
		<div className="storeengine-content-section">
			<p className="storeengine-heading">
				{ ' ' }
				{ __( 'Orders', 'storeengine' ) }
			</p>
			<ListTable
				columns={ columns }
				data={ orders ? orders : [] }
				showColumnFilter={ false }
				showSubHeader={ false }
				isRowSelectable={ false }
				dataFetchingStatus={ false }
				noDataText={ __( 'No data Avaialable!', 'storeengine' ) }
				suffix="customer-orders"
			/>
		</div>
	);
};

export default CustomerOrders;
