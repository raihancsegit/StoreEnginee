import React from 'react';
import { __ } from '@wordpress/i18n';
import ListTable from '@Components/ListTable';
import { useFormikContext } from 'formik';
import moment from 'moment';

import './styles.scss';

const CustomerSubscriptions = () => {
	const { values } = useFormikContext();
	const { subscriptions } = values;

	const columns = [
		{
			name: __( 'ID', 'storeengine' ),
			cell: ( row ) => (
				<div className="storeengine-table-title">
					{ `#${ row?.subscription_id }` }
				</div>
			),
		},
		{
			name: __( 'Name', 'storeengine' ),
			cell: ( row ) => (
				<div className="storeengine-table-title">{ row?.product }</div>
			),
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
			cell: ( row ) => <div className="">{ row?.payment_method }</div>,
		},
		{
			name: __( 'Renewal Date', 'storeengine' ),
			cell: ( row ) => (
				<p
					dangerouslySetInnerHTML={ {
						__html: moment
							.utc( row?.next_payment_date )
							.local()
							.format( 'hh:mm a [<br>] YYYY-MM-DD' ),
					} }
				></p>
			),
		},
		{
			name: __( 'Start Date', 'storeengine' ),
			cell: ( row ) => {
				return (
					<div
						dangerouslySetInnerHTML={ {
							__html: moment
								.utc( row?.start_date )
								.local()
								.format( 'hh:mm a [<br>] YYYY-MM-DD' ),
						} }
					/>
				);
			},
		},
	];

	return (
		<div className="storeengine-content-section">
			<p className="storeengine-heading">
				{ __( 'Subscriptions', 'storeengine' ) }
			</p>
			<ListTable
				columns={ columns }
				data={ subscriptions ? subscriptions : [] }
				showColumnFilter={ false }
				showSubHeader={ false }
				isRowSelectable={ false }
				dataFetchingStatus={ false }
				noDataText={ __(
					'No subscription data is available to show here.',
					'storeengine'
				) }
				suffix="customer-subscriptions"
			/>
		</div>
	);
};

export default CustomerSubscriptions;
