import React, { useEffect, useMemo, useState } from 'react';
import ListTable from '@Components/ListTable';
import SnackbarAction from '@Components/SnackbarAction';
import Search from '@Components/Search';
import StatusOptions from '@Components/StatusOptions';
import { useDispatch, useSelector } from 'react-redux';
import Preloader from '@Components/Loader/Preloader';
import {
	deleteOrder,
	fetchAllOrders,
	restoreOrder,
	trashOrder,
	updateOrderStatus,
} from '@Redux/Slices/ordersSlice/ordersSlice';
import { __, _x, sprintf } from '@wordpress/i18n';
import OptionMenu from '@Components/OptionMenu';
import { Link, useNavigate } from 'react-router-dom';
import {
	format_price,
	get_route_path,
	prepare_admin_route_path,
} from '@Utils/helper';
import moment from 'moment';
import Currency from '@Components/Currency';
import { getFilteredOptions, orderStatusItem } from './OrderEditor/helper';
import { useLocationQuery } from '@Hooks';
import Tooltip from '@Components/Tooltip';
import Gravatar  from '@Components/Gravatar';
import { getPaymentStatus } from '@Utils/statuses';

const statusArray = [
	{
		label: __( 'All', 'storeengine' ),
		value: 'all',
	},
	{
		label: __( 'Completed', 'storeengine' ),
		value: 'completed',
	},
	{
		label: __( 'Pending Payment', 'storeengine' ),
		value: 'pending_payment',
	},
	{
		label: __( 'Payment Confirmed', 'storeengine' ),
		value: 'payment_confirmed',
	},
	{
		label: __( 'Processing', 'storeengine' ),
		value: 'processing',
	},
	{
		label: __( 'On hold', 'storeengine' ),
		value: 'on_hold',
	},
	{
		label: __( 'Shipping', 'storeengine' ),
		value: 'shipping',
	},
	{
		label: __( 'Refunded', 'storeengine' ),
		value: 'refunded',
	},
	{
		label: __( 'Cancelled', 'storeengine' ),
		value: 'cancelled',
	},
	{
		label: __( 'Draft', 'storeengine' ),
		value: 'auto-draft',
	},
	{
		label: __( 'Trash', 'storeengine' ),
		value: 'trash',
	},
];

const OrdersTable = () => {
	const orders = useSelector( ( state ) => state.orders );
	const [ dataFetchingStatus, setDataFetchingStatus ] = useState(
		! orders?.data?.length ||
			( orders?.data?.length && orders?.data?.length === 1 )
	);
	const [ snackbarOption, setSnackbarOption ] = useState( {} );
	const [ confirm, setConfirm ] = useState( false );
	const [ resetSelectedItems, setResetSelectedItems ] = useState( false );
	const [ selectedItems, setSelectedItems ] = useState( [] );
	const dispatch = useDispatch();
	const navigate = useNavigate();
	const location = useLocationQuery();
	const orderStatus = location.getValue(
		'status',
		'all',
		statusArray.map( ( status ) => status.value )
	);
	const searchText = location.getValue( 'search', '' );
	const perPage = location.getValue( 'perPage', 10 );
	const urlPage = Math.max( 1, location.getValue( 'page_no', 1 ) );
	// For more options in the subheader
	const [ isExpanded, setIsExpanded ] = useState( false );
	const [ selectedLabel, setSelectedLabel ] = useState(
		orderStatus
			? statusArray.find( ( item ) => item.value === orderStatus )?.label
			: statusArray[ 5 ].label
	);
	const [ remainingItems, setRemainingItems ] = useState( [] );
	const [ firstFiveItems, setFirstFiveItems ] = useState( [] );

	useEffect( () => {
		let _firstFiveItems;
		let _restItems;

		if ( window.innerWidth <= 1024 ) {
			_firstFiveItems = statusArray.slice( 0, 2 );
			_restItems = statusArray.slice( 3, statusArray.length );
		} else if ( window.innerWidth <= 1280 ) {
			_firstFiveItems = statusArray.slice( 0, 4 );
			_restItems = statusArray.slice( 5, statusArray.length );
		} else {
			_firstFiveItems = statusArray.slice( 0, 5 );
			_restItems = statusArray.slice( 5, statusArray.length );
		}

		setFirstFiveItems( _firstFiveItems );
		setRemainingItems( _restItems );

		if ( ! _restItems.find( ( item ) => item.value === orderStatus ) ) {
			setSelectedLabel( _restItems[ 0 ].label );
		}
	}, [ orderStatus ] );

	const handleNavigate = (
		status = 'all',
		page = 1,
		per_page = 10,
		search = ''
	) => {
		navigate(
			prepare_admin_route_path( 'orders', {
				status,
				page,
				per_page,
				search,
			} )
		);
	};

	const handleTableDataFetch = async (
		status = 'all',
		page = 1,
		per_page = 10,
		search = ''
	) => {
		await dispatch(
			fetchAllOrders( {
				status,
				page,
				per_page,
				search,
			} )
		);
	};

	const handleItemsPage = async ( itemsPerPage = 10, page = 1 ) => {
		handleNavigate( orderStatus, page, itemsPerPage, searchText );
	};

	const handlePageChange = ( page = 1, itemPerPage = 10 ) => {
		handleNavigate( orderStatus, page, itemPerPage, searchText );
	};

	useEffect( () => {
		( async () => {
			setDataFetchingStatus( true );
			if (
				! orders?.data.length ||
				( orders?.data.length && orders?.data.length === 1 ) ||
				orderStatus !== orders.status ||
				perPage !== orders.rowsPerPage ||
				urlPage !== orders.page ||
				searchText !== orders.search
			) {
				// Call for new data
				await handleTableDataFetch(
					orderStatus,
					urlPage ?? 1,
					perPage,
					searchText
				);
			}
			setDataFetchingStatus( false );
		} )();
	}, [ orderStatus, urlPage, perPage, searchText ] );

	const publishAction =
		orderStatus !== 'cancelled' && orderStatus !== 'trash'
			? [
					{
						suffix: 'trash',
						label: __( 'Cancelled', 'storeengine' ),
						onClick: () =>
							setSnackbarOption( {
								value: 'cancelled',
								message: __(
									'Are you sure, you want to move these item to Cancelled!',
									'storeengine'
								),
							} ),
					},
					{
						suffix: 'trash',
						label: __( 'Trash', 'storeengine' ),
						onClick: () =>
							setSnackbarOption( {
								value: 'trash',
								message: __(
									'Are you sure, you want to move these item to Cancelled!',
									'storeengine'
								),
							} ),
					},
			  ]
			: [];

	const cancelAction =
		orderStatus === 'cancelled'
			? [
					{
						suffix: 'restore',
						label: __( 'Restore', 'storeengine' ),
						onClick: () =>
							setSnackbarOption( {
								value: 'restore',
								message: __(
									'Are you sure, you want to restore these items?',
									'storeengine'
								),
							} ),
					},
					{
						suffix: 'trash',
						label: __( 'Trash', 'storeengine' ),
						onClick: () =>
							setSnackbarOption( {
								value: 'trash',
								message: __(
									'Are you sure, you want to move these item to Cancelled!',
									'storeengine'
								),
							} ),
					},
			  ]
			: [];

	const trashAction =
		orderStatus === 'trash'
			? [
					{
						suffix: 'restore',
						label: __( 'Restore', 'storeengine' ),
						onClick: () =>
							setSnackbarOption( {
								value: 'restore',
								message: __(
									'Are you sure, you want to restore these items?',
									'storeengine'
								),
							} ),
					},
					{
						suffix: 'trash',
						label: __( 'Delete', 'storeengine' ),
						onClick: () =>
							setSnackbarOption( {
								value: 'delete',
								message: __(
									'Are you sure, you want to restore these items?',
									'storeengine'
								),
							} ),
					},
			  ]
			: [];

	const snackbarOptions = [
		...publishAction,
		...trashAction,
		...cancelAction,
	];

	const handleReset = () => {
		setSelectedItems( [] );
		setSnackbarOption( {} );
		setResetSelectedItems( true );
		setConfirm( false );
	};

	const snackbarActionHandler = async ( option ) => {
		for ( const item of selectedItems ) {
			if ( orderStatus !== 'cancelled' && option === 'cancelled' ) {
				await dispatch(
					updateOrderStatus( {
						id: item.id ? item.id : item.ID,
						formData: {
							...item,
							status: 'cancelled',
							order_status: item?.order_status?.raw ?? '',
						},
					} )
				);
			} else if ( option === 'restore' ) {
				await dispatch( restoreOrder( { id: item.id } ) );
			} else if ( option === 'trash' ) {
				await dispatch(
					trashOrder( { ID: item.id ? item.id : item.ID } )
				);
			} else {
				await dispatch(
					deleteOrder( { ID: item.id ? item.id : item.ID } )
				);
			}
		}
		handleReset();
	};

	React.useMemo( () => {
		( async () => {
			if ( confirm ) {
				await snackbarActionHandler( snackbarOption.value );
				return;
			}
			handleReset();
		} )();
	}, [ confirm ] );

	const OrdersTableSubHeader = useMemo( () => {
		const searchHandler = async ( value ) => {
			handleNavigate( orderStatus, urlPage, perPage, value );
		};

		const dataFetchHandler = async ( itemStatus, itemLabel = null ) => {
			handleNavigate( itemStatus );
			if ( itemLabel ) {
				setSelectedLabel(
					statusArray.find(
						( item ) =>
							item.label.toLowerCase() === itemLabel.toLowerCase()
					)?.label
				);
			}
		};

		return (
			<React.Fragment>
				<div className="kzui-table__sub-header-actions-left">
					<div className="kzui-table-sub-header-tabs">
						{ firstFiveItems.map( ( item, index ) => (
							<span
								role="presentation"
								className={ `tab ${
									item?.value === orderStatus
										? 'is-active'
										: ''
								}` }
								key={ index }
								onClick={ async () => {
									await dataFetchHandler( item.value );
								} }
							>
								{ item.label }
							</span>
						) ) }

						<div className="kzui-subheader-more-btn">
							<span
								role="presentation"
								className={ `tab ${
									remainingItems.some(
										( item ) => item.value === orderStatus
									)
										? 'is-active'
										: ''
								}` }
							>
								{ selectedLabel } { '   ' } ▼
							</span>

							<div className="kzui-subheader-more">
								{ remainingItems.map( ( item, index ) => (
									<span
										role="presentation"
										className={ `tab ${
											item?.value === orderStatus
												? 'is-active is-active-sub-item'
												: ''
										}` }
										key={ index }
										onClick={ () => {
											dataFetchHandler(
												item.value,
												item.label
											);
											setIsExpanded( false );
										} }
									>
										{ item.label }
									</span>
								) ) }
							</div>
						</div>
					</div>
				</div>

				<div className="kzui-table__sub-header-actions-right">
					<Search
						placeholder={ __( 'Search Orders', 'storeengine' ) }
						onSearchHandler={ searchHandler }
						defaultValue={ searchText }
					/>
				</div>
			</React.Fragment>
		);
	}, [ searchText, orderStatus, firstFiveItems ] );

	const columns = [
		{
			name: __( 'Order id', 'storeengine' ),
			cell: ( row ) =>
				row.status === 'trash' ? (
					<span>#{ row.id }</span>
				) : (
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
				),
		},
		{
			name: __( 'Customer details', 'storeengine' ),
			suffix: 'title',
			className: 'nobr',
			cell: ( row ) => {
				return (
					<div className="storeengine-flex storeengine-flex-align-center storeengine-flex-gap-4">
						<Gravatar
							hash={row?.email_hash}
							size={30}
							alt={row?.name}
							style={{ borderRadius: '50%' }}
						/>
						<div>
							<p className='storeengine-title'>
								{sprintf(
								// translators: %s. Customer Name.
								__('%s', 'storeengine'),
								row?.customer_name || __('N/A', 'storeengine')
							)}
							</p>
							<p className="storeengine-sub-title-light">
								{sprintf(
									// translators: %s. Customer Email.
									__('%s', 'storeengine'),
									row?.customer_email || __('N/A', 'storeengine')
								)}
							</p>
						</div>
					</div>
				);
			},
		},
		{
			name: __( 'Total', 'storeengine' ),
			cell: ( row ) => (
				<div
					className="price-cell"
					style={ {
						display: 'flex',
						flexDirection: 'column',
						alignItems: 'flex-start',
					} }
				>
					{ row.refunds_total > 0 ? (
						<>
							<del aria-hidden={ true }>
								<Currency
									value={ row.total_amount }
									args={ { currency: row.currency } }
								/>
							</del>
							<span className="screen-reader-text">
								{ sprintf(
									// translators: %s. Order total amount.
									_x(
										'Original payment was: %s',
										'Order total.',
										'storeengine'
									),
									format_price(
										row.total_amount,
										row.currency
									)
								) }
							</span>
							<ins aria-hidden={ true }>
								<Currency
									value={
										row.total_amount - row.refunds_total
									}
									args={ { currency: row.currency } }
								/>
							</ins>
							<span className="screen-reader-text">
								{ sprintf(
									// translators: %s. Total refunded.
									_x(
										'Total refunded: %s',
										'Order refund total',
										'storeengine'
									),
									format_price(
										row.refunds_total,
										row.currency
									)
								) }
							</span>
						</>
					) : (
						<Currency
							value={ row.total_amount }
							args={ { currency: row.currency } }
						/>
					) }
				</div>
			),
		},
		{
			name: __( 'Order Placed Date', 'storeengine' ),
			cell: ( row ) => {
				return (
					<>
						{ row?.order_placed_date_gmt ? (
							<time
								className="order-place-date"
								dateTime={ moment
									.utc( row?.order_placed_date_gmt )
									.local()
									.toISOString() }
								dangerouslySetInnerHTML={ {
									__html: moment
										.utc( row?.order_placed_date_gmt )
										.local()
										.format( 'hh:mm A[<br>]Do MMMM, YYYY' ),
								} }
							/>
						) : (
							<div className="order-place-date">
								{ __( 'N/A', 'storeengine' ) }
							</div>
						) }
					</>
				);
			},
		},
		{
			name: __( 'Payment Info', 'storeengine' ),
			cell: ( row ) => (
				<div className='storeengine-flex storeengine-flex-column storeengine-flex-gap-8'>
					<div
						className={ `storeengine-status storeengine-status--${ row?.paid_status } ${ row?.paid_status === 'paid' && "storeengine-flex storeengine-flex-align-center" }` }
					>
						{ getPaymentStatus( row?.paid_status ) }
						{ 'paid' === row?.paid_status && row?.date_paid_gmt ? (
							<Tooltip>
								<time
									dateTime={ moment
										.utc( row?.date_paid_gmt )
										.local()
										.toISOString() }
									dangerouslySetInnerHTML={ {
										__html: moment
											.utc( row?.date_paid_gmt )
											.local()
											.format(
												'Do MMM, YYYY[<br>]hh:mm A'
											),
									} }
								/>
							</Tooltip>
						) : null }
					</div>
					{ row?.payment_method && row?.payment_method_title }	
				</div>
			),
		},
		{
			name: __( 'Order status', 'storeengine' ),
			cell: ( row ) => {
				const filteredOptions = getFilteredOptions(
					orderStatusItem,
					row?.status
				).map( ( status ) => ( {
					...status,
					isDisabled:
						row.paid_status === 'paid' &&
						status.value === 'cancelled'
							? true
							: status.isDisabled,
				} ) );
				return (
					<div className="status-cell">
						<StatusOptions
							value={ row?.status }
							isDisabled={ 'trash' === row?.status }
							options={ { items: filteredOptions } }
							onChangeHandler={ async ( itemStatus ) => {
								if ( 'trash' === itemStatus ) {
									await dispatch(
										trashOrder( { ID: row.id } )
									);
									return;
								}
								const data = { ...row, status: itemStatus };
								await dispatch(
									updateOrderStatus( {
										id: data.id,
										formData: data,
									} )
								);
							} }
						/>
					</div>
				);
			},
		},
		// {
		// 	name: __('Shipping Status', 'storeengine'),
		// 	cell: (row) => {
		// 		const [isDigitalProductModal, setIsDigitalProductModal] =
		// 			useState(false);
		// 		const onRequestClose = () => setIsDigitalProductModal(false);

		// 		const physicalItems = row?.purchase_items?.filter(
		// 			(item) => item.product_type === 'physical'
		// 		);

		// 		const hasNonPhysicalItems = row?.purchase_items?.some(
		// 			(item) => item.product_type !== 'physical'
		// 		);

		// 		const shippingStatusHandler = (itemStatus, item) => {
		// 			dispatch(
		// 				updateOrderShippingStatus({
		// 					shipping_status: itemStatus,
		// 					item,
		// 					order_id: row.id,
		// 				})
		// 			);
		// 		};

		// 		if (physicalItems.length === 0 && hasNonPhysicalItems) {
		// 			return (
		// 				<div className="status-shipping-cell-row">
		// 					<div className="status-shipping-cell">
		// 						<div className="storeengine-nothing-to-ship">
		// 							{__('Nothing to ship', 'storeengine')}
		// 						</div>
		// 					</div>
		// 				</div>
		// 			);
		// 		}

		// 		const showSingleItem = physicalItems[0];
		// 		const remainingItems = physicalItems.slice(1);

		// 		const getFilteredShippingOptions = (currentStatus) => {
		// 			const shippingStatuses = [
		// 				{
		// 					label: __('Ready For Ship', 'storeengine'),
		// 					value: 'ready_for_ship',
		// 				},
		// 				{
		// 					label: __('Awaiting Shipment', 'storeengine'),
		// 					value: 'awaiting_shipment',
		// 				},
		// 				{
		// 					label: __('Shipped', 'storeengine'),
		// 					value: 'shipped',
		// 				},
		// 				{
		// 					label: __('On The Way', 'storeengine'),
		// 					value: 'on_the_way',
		// 				},
		// 				{
		// 					label: __('Out For Delivery', 'storeengine'),
		// 					value: 'out_for_delivery',
		// 				},
		// 				{
		// 					label: __('Delivered', 'storeengine'),
		// 					value: 'delivered',
		// 				},
		// 				{
		// 					label: __('Returned', 'storeengine'),
		// 					value: 'returned',
		// 				},
		// 			];

		// 			const currentIndex = shippingStatuses.findIndex(
		// 				(item) => item.value === currentStatus
		// 			);

		// 			return shippingStatuses.map((status, index) => {
		// 				const isNext = index === currentIndex + 1;
		// 				const isPrevious = index === currentIndex - 1;

		// 				return {
		// 					...status,
		// 					isDisabled: !(isNext || isPrevious),
		// 				};
		// 			});
		// 		};

		// 		return (
		// 			<div className="status-shipping-cell-row">
		// 				{showSingleItem && (
		// 					<div className="status-shipping-cell">
		// 						<ul className="status-title">
		// 							<li>
		// 								{`${sliceString(
		// 									showSingleItem?.product_name
		// 								)}`}
		// 							</li>
		// 						</ul>

		// 						<div className="storeengine-flex">
		// 							{!isDigitalProductModal && (
		// 								<DropDownStatus
		// 									value={
		// 										showSingleItem?.shipping_status
		// 									}
		// 									options={{
		// 										items: getFilteredShippingOptions(
		// 											showSingleItem?.shipping_status
		// 										),
		// 									}}
		// 									onChangeHandler={(
		// 										statusHandler
		// 									) =>
		// 										shippingStatusHandler(
		// 											statusHandler,
		// 											showSingleItem
		// 										)
		// 									}
		// 								/>
		// 							)}
		// 							{remainingItems.length > 0 && (
		// 								<Button
		// 									onClick={() =>
		// 										setIsDigitalProductModal(true)
		// 									}
		// 									preset="transparent"
		// 									size="sm"
		// 									icon={
		// 										<span className="storeengine-icon storeengine-icon--arrow-right"></span>
		// 									}
		// 									border="gray"
		// 									suffix="show-status"
		// 								/>
		// 							)}
		// 						</div>
		// 					</div>
		// 				)}

		// 				{isDigitalProductModal && (
		// 					<ReactModal
		// 						title={__(
		// 							'All products under this order',
		// 							'storeengine'
		// 						)}
		// 						isOpen={isDigitalProductModal}
		// 						isEnabledHeader={true}
		// 						onRequestClose={onRequestClose}
		// 						size="medium"
		// 						suffix="order-physical-product"
		// 						isLargeAvailable={false}
		// 					>
		// 						<PhysicalProductTable row={row} />
		// 					</ReactModal>
		// 				)}
		// 			</div>
		// 		);
		// 	},
		// },
		{
			name: __( 'Action', 'storeengine' ),
			cell: ( row ) => {
				const editAction =
					row.status === 'trash'
						? []
						: [
								{
									type: 'button',
									label: __( 'Edit', 'storeengine' ),
									hasBorder: true,
									icon: (
										<span
											className="storeengine-icon storeengine-icon--edit"
											aria-hidden={ true }
										/>
									),
									onClick: () =>
										navigate(
											get_route_path( {
												page: 'storeengine-orders',
												id: row.id,
												action: 'edit',
											} )
										),
								},
						  ];
				const publishedActions =
					row.status !== 'trash'
						? [
								{
									type: 'button',
									suffix: 'trash',
									label: __( 'Trash', 'storeengine' ),
									icon: (
										<span
											className="storeengine-icon storeengine-icon--trash"
											aria-hidden={ true }
										/>
									),
									onClick: () =>
										dispatch(
											trashOrder( {
												ID: row.id ? row.id : row.ID,
											} )
										),
								},
						  ]
						: [];
				const trashActions =
					row.status === 'trash'
						? [
								{
									type: 'button',
									label: __( 'Restore', 'storeengine' ),
									icon: (
										<span
											className="storeengine-icon storeengine-icon--restore"
											aria-hidden={ true }
										/>
									),
									onClick: () =>
										dispatch(
											restoreOrder( { id: row.id } )
										),
								},
								{
									type: 'button',
									label: __( 'Delete', 'storeengine' ),
									suffix: 'trash',
									icon: (
										<span
											className="storeengine-icon storeengine-icon--trash"
											aria-hidden={ true }
										/>
									),
									onClick: () =>
										dispatch(
											deleteOrder( { ID: row.id } )
										),
								},
						  ]
						: [];
				return (
					<div className="action-cell">
						<OptionMenu
							options={ [
								...editAction,
								...publishedActions,
								...trashActions,
							] }
						/>
					</div>
				);
			},
		},
	];

	const noDataText =
		orders?.data?.length === 0 && ! searchText
			? __(
					'Please, create Orders to see the available list here.',
					'storeengine'
			  )
			: __(
					'No matching results found. Please try a different search.',
					'storeengine'
			  );

	return (
		<>
			<ListTable
				key={ 'orders-table-' + orders?.data.length }
				columns={ columns }
				data={ orders?.data ?? false }
				showSubHeader={ true }
				subHeaderComponent={ OrdersTableSubHeader }
				isRowSelectable={ true }
				showColumnFilter={ true }
				getSelectRowValue={ ( selectedRow ) => {
					setSelectedItems( selectedRow );
					setResetSelectedItems( false );
				} }
				noDataText={ noDataText }
				showPagination={ orders?.totalItems >= 10 }
				onChangePage={ handlePageChange }
				onChangeItemsPerPage={ handleItemsPage }
				totalItems={ orders?.totalItems }
				totalRows={ orders?.data?.length }
				dataFetchingStatus={ dataFetchingStatus }
				resetSelected={ resetSelectedItems }
				currentPageNumber={ orders?.page ?? urlPage }
				rowsPerPage={ orders?.rowsPerPage ? orders?.rowsPerPage : 10 }
				suffix="orders"
			/>

			{ selectedItems.length > 0 && (
				<SnackbarAction
					actionButtons={ snackbarOptions }
					itemsLength={ selectedItems?.length }
					confirmHandler={ setConfirm }
					isActionSelected={ snackbarOption }
					resetHandler={ handleReset }
				/>
			) }
		</>
	);
};

export default OrdersTable;
