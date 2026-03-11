import React from 'react';
import { __ } from '@wordpress/i18n';
import ListTable from '@Components/ListTable';
import Preloader from '@Components/Loader/Preloader';
import { capitalizeFirstLetter } from '@Utils/helper';
import { useDispatch } from 'react-redux';
import { updateOrderShippingStatus } from '@Redux/Slices/ordersSlice/ordersSlice';
import DropDownStatus from '@Components/DropDownStatus';

const PhysicalProductTable = ( { row, dataFetchingStatus } ) => {
	const purchaseItems = row?.purchase_items || [];
	const dispatch = useDispatch();

	// const shippingStatusOptions = [
	//     options={{
	//         items: [
	//             { label: __('Ready For Ship', 'storeengine'), value: 'ready_for_ship' },
	//             { label: __('Awaiting Shipment', 'storeengine'), value: 'awaiting_shipment' },
	//             { label: __('Shipped', 'storeengine'), value: 'shipped' },
	//             { label: __('On The Way', 'storeengine'), value: 'on_the_way' },
	//             { label: __('Out For Delivery', 'storeengine'), value: 'out_for_delivery' },
	//             { label: __('Delivered', 'storeengine'), value: 'delivered' },
	//             { label: __('Returned', 'storeengine'), value: 'returned' },
	//         ],
	//     }}
	// ];

	const columns = [
		{
			name: __( 'Product name', 'storeengine' ),
			cell: ( item ) => (
				<div className="storeengine-table-title">
					{ item?.product_name }
				</div>
			),
		},
		{
			name: __( 'Product ID', 'storeengine' ),
			cell: ( item ) => (
				<div className="storeengine-table-title">
					{ item?.product_id }
				</div>
			),
		},
		{
			name: __( 'Quantity', 'storeengine' ),
			cell: ( item ) => (
				<div className="storeengine-quantity">
					{ item?.product_qty }
				</div>
			),
		},
		{
			name: __( 'Shipping Status', 'storeengine' ),
			cell: ( item ) => {
				const shippingStatusHandler = ( selectedStatus ) => {
					dispatch(
						updateOrderShippingStatus( {
							shipping_status: selectedStatus,
							item,
							order_id: item.order_id,
						} )
					);
				};

				return (
					<div className="storeengine-shipping-status">
						<DropDownStatus
							options={ {
								items: [
									{
										label: __(
											'Ready For Ship',
											'storeengine'
										),
										value: 'ready_for_ship',
									},
									{
										label: __(
											'Awaiting Shipment',
											'storeengine'
										),
										value: 'awaiting_shipment',
									},
									{
										label: __( 'Shipped', 'storeengine' ),
										value: 'shipped',
									},
									{
										label: __(
											'On The Way',
											'storeengine'
										),
										value: 'on_the_way',
									},
									{
										label: __(
											'Out For Delivery',
											'storeengine'
										),
										value: 'out_for_delivery',
									},
									{
										label: __( 'Delivered', 'storeengine' ),
										value: 'delivered',
									},
									{
										label: __( 'Returned', 'storeengine' ),
										value: 'returned',
									},
								],
							} }
							value={ item?.shipping_status }
							onChangeHandler={ ( newStatus ) =>
								shippingStatusHandler( newStatus, item )
							}
							suffix="order-physical-shipping-status"
						/>
					</div>
				);
			},
		},
	];

	return (
		<>
			{ dataFetchingStatus ? (
				<Preloader />
			) : (
				<ListTable
					title={ __( 'Order Details', 'storeengine' ) }
					columns={ columns }
					data={ purchaseItems }
					showColumnFilter={ false }
					showSubHeader={ false }
					isRowSelectable={ false }
					dataFetchingStatus={ dataFetchingStatus }
					suffix="order-physical-product-modal"
				/>
			) }
		</>
	);
};

export default PhysicalProductTable;
