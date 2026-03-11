import React, { useEffect, useMemo, useState } from 'react';
import { __, _x, sprintf } from '@wordpress/i18n';
import ListTable from '@Components/ListTable';
import SnackbarAction from '@Components/SnackbarAction';
import Search from '@Components/Search';
import StatusOptions from '@Components/StatusOptions';
import { useDispatch, useSelector } from 'react-redux';
import Preloader from '@Components/Loader/Preloader';
import {
	selectAllInstallmentPlans,
	selectPagination,
	fetchAllInstallmentPlans,
	deleteInstallmentPlan,
	restoreInstallmentPlan,
	trashInstallmentPlan,
	updateInstallmentPlan,
} from '@Redux/Slices/installmentPlansSlice/installmentPlansSlice';
import OptionMenu from '@Components/OptionMenu';
import { Link, useNavigate } from 'react-router-dom';
import {
	format_price,
	get_route_path,
	prepare_admin_route_path,
} from '@Utils/helper';
import moment from 'moment';
import Currency from '@Components/Currency';
import { getFilteredOptions, orderStatusItem } from './UpdatePlan/helper';
import { useLocationQuery } from '@Hooks';
import Tooltip from '@Components/Tooltip';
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
		label: __( 'Active', 'storeengine' ),
		value: 'active',
	},
	{
		label: __( 'Processing', 'storeengine' ),
		value: 'processing',
	},
	{
		label: __( 'Cancelled', 'storeengine' ),
		value: 'cancelled',
	},
	{
		label: __( 'On hold', 'storeengine' ),
		value: 'on_hold',
	},
	{
		label: __( 'Refunded', 'storeengine' ),
		value: 'refunded',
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

const PlansTable = () => {
	const installmentPlans = useSelector( selectAllInstallmentPlans );
	const {
		currentPage,
		rowsPerPage,
		currentStatus,
		currentSearch,
		total,
		rows,
	} = useSelector( selectPagination );
	const [ dataFetchingStatus, setDataFetchingStatus ] = useState(
		! currentPage &&
			( ! installmentPlans?.length || installmentPlans?.length === 1 )
	);
	const [ snackbarOption, setSnackbarOption ] = useState( {} );
	const [ confirm, setConfirm ] = useState( false );
	const [ resetSelectedItems, setResetSelectedItems ] = useState( false );
	const [ selectedItems, setSelectedItems ] = useState( [] );
	const dispatch = useDispatch();
	const navigate = useNavigate();
	const location = useLocationQuery();
	const installmentPlanStatus = location.getValue(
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
		installmentPlanStatus
			? statusArray.find( ( i ) => i.value === installmentPlanStatus )
					?.label
			: statusArray[ 5 ].label
	);
	const [ remainingItems, setRemainingItems ] = useState( [] );
	const [ firstFiveItems, setFirstFiveItems ] = useState( [] );

	useEffect( () => {
		let _firstFiveItems;
		let _restItems;

		if ( window.innerWidth <= 1024 ) {
			_firstFiveItems = statusArray.slice( 0, 2 );
			_restItems = statusArray.slice( 3, statusArray?.length );
		} else if ( window.innerWidth <= 1280 ) {
			_firstFiveItems = statusArray.slice( 0, 4 );
			_restItems = statusArray.slice( 5, statusArray?.length );
		} else {
			_firstFiveItems = statusArray.slice( 0, 5 );
			_restItems = statusArray.slice( 5, statusArray?.length );
		}

		setFirstFiveItems( _firstFiveItems );
		setRemainingItems( _restItems );

		if (
			! _restItems.find(
				( item ) => item.value === installmentPlanStatus
			)
		) {
			setSelectedLabel( _restItems[ 0 ].label );
		}
	}, [ installmentPlanStatus ] );

	const handleNavigate = (
		status = 'all',
		page = 1,
		per_page = 10,
		search = ''
	) => {
		navigate(
			prepare_admin_route_path( 'installment-plans', {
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
			fetchAllInstallmentPlans( { status, page, per_page, search } )
		);
	};

	const handleItemsPage = async ( itemsPerPage = 10, page = 1 ) => {
		handleNavigate( installmentPlanStatus, page, itemsPerPage, searchText );
	};

	const handlePageChange = ( page = 1, itemPerPage = 10 ) => {
		handleNavigate( installmentPlanStatus, page, itemPerPage, searchText );
	};

	useEffect( () => {
		( async () => {
			//setDataFetchingStatus(true);
			if (
				! currentPage ||
				installmentPlanStatus !== currentStatus ||
				perPage !== rowsPerPage ||
				urlPage !== currentPage ||
				searchText !== currentSearch
			) {
				// Call for new data
				try {
					await handleTableDataFetch(
						installmentPlanStatus,
						urlPage ?? 1,
						perPage,
						searchText
					);
				} catch ( err ) {}
			}
			setDataFetchingStatus( false );
		} )();
	}, [
		currentPage,
		currentStatus,
		rowsPerPage,
		currentPage,
		currentSearch,
		installmentPlanStatus,
		urlPage,
		perPage,
		searchText,
	] );

	const publishAction =
		installmentPlanStatus !== 'cancelled' &&
		installmentPlanStatus !== 'trash'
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
		installmentPlanStatus === 'cancelled'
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
		installmentPlanStatus === 'trash'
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
			if (
				installmentPlanStatus !== 'cancelled' &&
				option === 'cancelled'
			) {
				await dispatch(
					updateInstallmentPlan( {
						ID: item.id ? item.id : item.ID,
						formData: {
							...item,
							status: 'cancelled',
							order_status: item?.order_status?.raw ?? '',
						},
					} )
				);
			} else if ( option === 'restore' ) {
				await dispatch( restoreInstallmentPlan( { id: item.id } ) );
			} else if ( option === 'trash' ) {
				await dispatch(
					trashInstallmentPlan( { ID: item.id ? item.id : item.ID } )
				);
			} else {
				await dispatch(
					deleteInstallmentPlan( { ID: item.id ? item.id : item.ID } )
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
			handleNavigate( installmentPlanStatus, urlPage, perPage, value );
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
									item?.value === installmentPlanStatus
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
										( item ) =>
											item.value === installmentPlanStatus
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
											item?.value ===
											installmentPlanStatus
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
						placeholder={ __(
							'Search Installments',
							'storeengine'
						) }
						onSearchHandler={ searchHandler }
						defaultValue={ searchText }
					/>
				</div>
			</React.Fragment>
		);
	}, [ searchText, installmentPlanStatus, firstFiveItems ] );

	const columns = [
		{
			name: __( 'Plan ID', 'storeengine' ),
			cell: ( row ) =>
				row?.status === 'trash' ? (
					<span>#{ row?.id }</span>
				) : (
					<Link
						to={ get_route_path( {
							page: 'storeengine-installment-plans',
							id: row?.id,
							action: 'edit',
						} ) }
						className="order-details"
					>
						#{ row?.id }
					</Link>
				),
		},
		{
			name: __( 'Customer details', 'storeengine' ),
			cell: ( row ) => {
				return (
					<div className="customer-details">
						{ row?.customer_name || __( 'N/A', 'storeengine' ) }
						<br />
						<div className="storeengine-table-sub-title__item">
							{ sprintf(
								// translators: %s. Customer Email.
								__( 'Email: %s', 'storeengine' ),
								row?.customer_email ||
									__( 'N/A', 'storeengine' )
							) }
						</div>
					</div>
				);
			},
		},
		{
			name: __( 'Payments', 'storeengine' ),
			cell: ( row ) => {
				return (
					<>
						<span className="screen-reader-text">
							{ sprintf(
								// translators: %1$d. Number of installment including deposit, %2$d. Paid installment including deposit.
								__(
									'Total installment plan including deposit %1$d, paid %2$d',
									'storeengine'
								),
								row?.related_orders?.length,
								row?.payment_count
							) }
						</span>
						<span>
							{ row?.related_orders?.length }/{ row?.payment_count }
						</span>
					</>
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
					{ row?.refunds_total > 0 ? (
						<>
							<del aria-hidden={ true }>
								<Currency
									value={ row?.total_amount }
									args={ { currency: row?.currency } }
								/>
							</del>
							<span className="screen-reader-text">
								{ sprintf(
									// translators: %s. Installment total amount.
									_x(
										'Original payment was: %s',
										'Subscription total.',
										'storeengine'
									),
									format_price(
										row?.total_amount,
										row?.currency
									)
								) }
							</span>
							<ins aria-hidden={ true }>
								<Currency
									value={
										row?.total_amount - row?.refunds_total
									}
									args={ { currency: row?.currency } }
								/>
							</ins>
							<span className="screen-reader-text">
								{ sprintf(
									// translators: %s. Total refunded.
									_x(
										'Total refunded: %s',
										'Subscription refund total.',
										'storeengine'
									),
									format_price(
										row?.refunds_total,
										row?.currency
									)
								) }
							</span>
						</>
					) : (
						<Currency
							value={ row?.total_amount }
							args={ { currency: row?.currency } }
						/>
					) }
				</div>
			),
		},
		{
			name: __( 'Plan Placed Date', 'storeengine' ),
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
				<div className="payment-method">
					<div
						className={ `storeengine-status storeengine-status--${ row?.paid_status }` }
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
			name: __( 'Status', 'storeengine' ),
			cell: ( row ) => {
				const filteredOptions = getFilteredOptions(
					orderStatusItem,
					row?.status
				).map( ( status ) => ( {
					...status,
					isDisabled:
						row?.paid_status === 'paid' &&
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
										trashInstallmentPlan( { ID: row?.id } )
									);
									return;
								}
								const data = { ...row, status: itemStatus };
								await dispatch(
									updateInstallmentPlan( {
										ID: row?.id,
										formData: data,
									} )
								);
							} }
						/>
					</div>
				);
			},
		},
		{
			name: __( 'Action', 'storeengine' ),
			cell: ( row ) => {
				const editAction =
					row?.status === 'trash'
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
												page: 'storeengine-installment-plans',
												id: row?.id,
												action: 'edit',
											} )
										),
								},
						  ];
				const publishedActions =
					row?.status !== 'trash'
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
											trashInstallmentPlan( {
												ID: row?.id ? row?.id : row?.ID,
											} )
										),
								},
						  ]
						: [];
				const trashActions =
					row?.status === 'trash'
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
											restoreInstallmentPlan( {
												id: row?.id,
											} )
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
											deleteInstallmentPlan( {
												ID: row?.id,
											} )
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
		total === 0 && ! searchText
			? //Please, create Installment to see the available list here.
			  __( 'No Installment Plans Found!', 'storeengine' )
			: __(
					'No matching results found. Please try a different search.',
					'storeengine'
			  );

	return (
		<>
			<ListTable
				key={ 'installmentPlans-table-' + installmentPlans?.length }
				columns={ columns }
				data={ installmentPlans }
				showSubHeader={ true }
				subHeaderComponent={ OrdersTableSubHeader }
				isRowSelectable={ true }
				showColumnFilter={ true }
				getSelectRowValue={ ( selectedRow ) => {
					setSelectedItems( selectedRow );
					setResetSelectedItems( false );
				} }
				noDataText={ noDataText }
				showPagination={ total >= rowsPerPage }
				onChangePage={ handlePageChange }
				onChangeItemsPerPage={ handleItemsPage }
				totalItems={ total }
				totalRows={ rows }
				dataFetchingStatus={ dataFetchingStatus }
				resetSelected={ resetSelectedItems }
				currentPageNumber={ currentPage ? currentPage : urlPage }
				rowsPerPage={ rowsPerPage }
				suffix="installmentPlans"
			/>

			{ selectedItems?.length > 0 && (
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

export default PlansTable;
