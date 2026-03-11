import React, { useEffect, useMemo, useState } from 'react';
import ListTable from '@Components/ListTable';
import SnackbarAction from '@Components/SnackbarAction';
import Search from '@Components/Search';
import { useDispatch, useSelector } from 'react-redux';
import Button from '@Components/Button';
import StatusOptions from '@Components/StatusOptions';
import moment from 'moment';
import {
	fetchAllCoupons,
	deleteCoupon,
	restoreCoupon,
	moveCouponToTrash,
	updateCoupon,
} from '@Redux/Slices/couponsSlice/couponsSlice';
import { __, _x, sprintf } from '@wordpress/i18n';
import OptionMenu from '@Components/OptionMenu';
import {
	copyToClipboard,
	prepare_admin_route_path,
	get_route_path,
	sliceString,
} from '@Utils/helper';
import { Link, useNavigate } from 'react-router-dom';
import { showNotification } from '@Redux/Slices/notificationSlice/notificationSlice';
import Preloader from '@Components/Loader/Preloader';
import Currency from '@Components/Currency';
import { useLocationQuery } from '@Hooks';

import './styles.scss';

const tabOptions = [
	{
		label: __( 'All', 'storeengine' ),
		value: 'all',
	},
	{
		label: __( 'Publish', 'storeengine' ),
		value: 'publish',
	},
	{
		label: __( 'Draft', 'storeengine' ),
		value: 'draft',
	},
	{
		label: __( 'Trash', 'storeengine' ),
		value: 'trash',
	},
];

const statusOptions = [
	{
		label: __( 'Published', 'storeengine' ),
		value: 'publish',
	},
	{
		label: __( 'Draft', 'storeengine' ),
		value: 'draft',
	},
	{
		label: __( 'Trash', 'storeengine' ),
		value: 'trash',
	},
];

const CouponsTable = () => {
	const coupons = useSelector( ( state ) => state.coupons );
	const [ dataFetchingStatus, setDataFetchingStatus ] = useState(
		! coupons?.data?.length
	);
	const [ snackbarOption, setSnackbarOption ] = useState( {} );
	const [ confirm, setConfirm ] = useState( false );
	const [ resetSelectedItems, setResetSelectedItems ] = useState( false );
	const [ selectedItems, setSelectedItems ] = useState( [] );

	const dispatch = useDispatch();
	const navigate = useNavigate();
	const location = useLocationQuery();
	const couponStatus = location.getValue(
		'status',
		'all',
		tabOptions.map( ( i ) => i.value )
	);
	const perPage = location.getValue( 'perPage', 10 );
	const searchText = location.getValue( 'search', '' );
	const urlPage = Math.max( 1, location.getValue( 'page_no', 1 ) );

	const handleNavigate = (
		status = 'all',
		page = 1,
		per_page = 10,
		search = ''
	) => {
		navigate(
			prepare_admin_route_path( 'coupons', {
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
		itemPerPage = 10,
		searchText = ''
	) => {
		await dispatch(
			fetchAllCoupons( {
				status,
				page,
				per_page: itemPerPage,
				search: searchText,
			} )
		);
	};

	const handleEditAction = ( row ) => {
		navigate(
			get_route_path( {
				page: 'storeengine-coupons',
				id: row.id,
				action: 'edit',
			} )
		);
	};

	const handleItemsPage = ( itemsPerPage = 10, page = 1 ) => {
		handleNavigate( couponStatus, page, itemsPerPage, searchText );
	};

	useEffect( () => {
		( async () => {
			setDataFetchingStatus( true );
			if (
				coupons?.data.length <= 1 ||
				couponStatus !== coupons.status ||
				perPage !== coupons.rowsPerPage ||
				urlPage !== coupons.page ||
				searchText !== coupons.search
			) {
				await handleTableDataFetch(
					couponStatus,
					urlPage ?? 1,
					perPage,
					searchText
				);
			}
			setDataFetchingStatus( false );
		} )();
	}, [ couponStatus, urlPage, perPage, searchText ] );

	const handlePageChange = async ( page = 1, itemPerPage = 10 ) => {
		handleNavigate( couponStatus, page, itemPerPage, searchText );
	};

	const publishAction =
		couponStatus !== 'trash'
			? [
					{
						suffix: 'trash',
						label: __( 'Trash', 'storeengine' ),
						onClick: () =>
							setSnackbarOption( {
								value: 'trash',
								message: __(
									'Are you sure, you want to move these item to trash!',
									'storeengine'
								),
							} ),
					},
			  ]
			: [];

	const trashAction =
		couponStatus === 'trash'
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
						suffix: 'delete',
						label: __( 'Delete Permanently', 'storeengine' ),
						onClick: () =>
							setSnackbarOption( {
								value: 'delete',
								message: __(
									'Are you sure, you want to delete these items?',
									'storeengine'
								),
							} ),
					},
			  ]
			: [];

	const snackbarOptions = [ ...publishAction, ...trashAction ];

	const handleReset = () => {
		setSelectedItems( [] );
		setSnackbarOption( {} );
		setResetSelectedItems( true );
		setConfirm( false );
	};

	const snackbarActionHandler = async ( option ) => {
		for ( const item of selectedItems ) {
			if ( couponStatus !== 'trash' && option === 'trash' ) {
				await dispatch( moveCouponToTrash( item ) );
			} else if ( option === 'restore' ) {
				await dispatch( restoreCoupon( { ...item, status: 'draft' } ) );
			} else {
				await dispatch(
					deleteCoupon( { ID: item.id ? item.id : item.ID } )
				);
			}
		}

		handleReset();
	};

	useMemo( () => {
		( async () => {
			if ( confirm ) {
				await snackbarActionHandler( snackbarOption.value );
			} else {
				handleReset();
			}
		} )();
	}, [ confirm ] );

	const deleteHandler = async ( item ) => {
		// eslint-disable-next-line
		if ( item.status !== 'trash' ) {
			await dispatch( restoreCoupon( { ...item, status: 'draft' } ) );
			// eslint-disable-next-line
		} else if (
			window.confirm(
				__(
					'Are you sure you want to permanently delete selected Coupon?',
					'storeengine'
				)
			)
		) {
			await dispatch(
				deleteCoupon( { ID: item.id ? item.id : item.ID } )
			);
		}
	};

	const statusHandler = ( row ) => async ( itemStatus ) => {
		if ( 'trash' === itemStatus ) {
			await dispatch( moveCouponToTrash( row ) );
		} else {
			await dispatch(
				updateCoupon( { id: row.id, formData: { status: itemStatus } } )
			);
		}
	};

	const columns = [
		{
			name: __( 'Coupon', 'storeengine' ),
			suffix: 'title',
			cell: ( row ) => {
				const couponCode = row?.meta?._storeengine_coupon_name;
				return (
					<div className="storeengine-coupon-item-label-wrapper">
						<Link
							to={ get_route_path( {
								page: 'storeengine-coupons',
								id: row.id,
								action: 'edit',
							} ) }
							className="storeengine-coupon-item-label"
						>
							<span
								dangerouslySetInnerHTML={ {
									__html: sliceString( row?.title?.raw, 30 ),
								} }
							/>
						</Link>
						{ couponCode && (
							<Button
								icon={
									<span
										className="storeengine-icon storeengine-icon--duplicate"
										aria-hidden={ true }
									/>
								}
								label={ sliceString( couponCode, 15 ) }
								onClick={ () => {
									copyToClipboard( couponCode );
									// translators: %s: Coupon code
									dispatch(
										showNotification( {
											message: sprintf(
												__(
													'Coupon code "%s" copied to clipboard',
													'storeengine'
												),
												couponCode
											),
											isShow: true,
											type: 'success',
										} )
									);
								} }
								suffix="coupon-copy"
								preset="gray"
							/>
						) }
					</div>
				);
			},
		},
		{
			name: __( 'Offer', 'storeengine' ),
			cell: ( row ) => (
				<div className="price-cell">
					<span className="price-cell--currency">
						{ row?.meta?._storeengine_coupon_type ===
						'percentage' ? (
							sprintf(
								// translators: %.2f Coupon discount percentage.
								_x(
									'%.2f%%',
									'Coupon percentage amount',
									'storeengine'
								),
								row?.meta?._storeengine_coupon_amount || 0
							)
						) : (
							<Currency
								value={
									row?.meta?._storeengine_coupon_amount || 0
								}
							/>
						) }
					</span>
				</div>
			),
		},
		{
			name: __( 'Usage limit', 'storeengine' ),
			cell: ( row ) =>
				sprintf(
					'%s / %s',
					row?.meta?._storeengine_coupon_usage_count ?? 0,
					! row?.meta?._storeengine_coupon_usage_limit
						? '∞'
						: row?.meta?._storeengine_coupon_usage_limit
				),
		},
		{
			name: __( 'Time duration', 'storeengine' ),
			cell: ( row ) => (
				<>
					{ ! row?.meta?._storeengine_coupon_end_date_time?.date ||
					! row?.meta?._storeengine_coupon_end_date_time?.time ? (
						<p className="storeengine-m-0">
							{ __( 'N/A', 'storeengine' ) }
						</p>
					) : (
						<div>
							<p className="storeengine-m-0">
								{ moment(
									row.meta._storeengine_coupon_end_date_time
										.date
								).format( 'MMMM DD, YYYY' ) }
							</p>
							<p className="storeengine-m-0">
								{ sprintf(
									// translators: %s: Coupon end time.
									__( 'Time: %s', 'storeengine' ),
									row.meta._storeengine_coupon_end_date_time
										.time
								) }
							</p>
						</div>
					) }
				</>
			),
		},
		{
			name: __( 'Status', 'storeengine' ),
			width: '15%',
			cell: ( row ) => {
				return (
					<div className="status-cell">
						<StatusOptions
							value={ row?.status }
							options={ { items: statusOptions } }
							onChangeHandler={ statusHandler( row ) }
						/>
					</div>
				);
			},
		},
		{
			name: __( 'Action', 'storeengine' ),
			cell: ( row ) => {
				const publishedActions =
					row.status !== 'trash'
						? [
								{
									type: 'button',
									label: __( 'Trash', 'storeengine' ),
									icon: (
										<span
											className="storeengine-icon storeengine-icon--trash"
											aria-hidden={ true }
										/>
									),
									onClick: () =>
										dispatch( moveCouponToTrash( row ) ),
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
											restoreCoupon( {
												...row,
												status: 'draft',
											} )
										),
								},
								{
									type: 'button',
									label: __( 'Delete', 'storeengine' ),
									icon: (
										<span
											className="storeengine-icon storeengine-icon--trash"
											aria-hidden={ true }
										/>
									),
									onClick: () => deleteHandler( row ),
								},
						  ]
						: [];

				return (
					<div className="storeengine-table-item-control">
						<OptionMenu
							options={ [
								{
									type: 'button',
									label: (
										<span>
											{ __( 'Edit', 'storeengine' ) }
										</span>
									),
									icon: (
										<span
											className="storeengine-icon storeengine-icon--edit"
											aria-hidden={ true }
										/>
									),
									onClick: () => handleEditAction( row ),
								},
								...publishedActions,
								...trashActions,
							] }
						/>
					</div>
				);
			},
		},
	];

	const subHeaderComponentMemo = React.useMemo( () => {
		const searchHandler = ( value ) => {
			handleNavigate( couponStatus, urlPage, perPage, value );
		};
		const dataFetchHandler = ( itemStatus ) => {
			handleNavigate( itemStatus );
		};

		return (
			<>
				<div className="kzui-table__sub-header-actions-left">
					<div className="kzui-table-sub-header-tabs">
						{ tabOptions.map( ( item, index ) => (
							<span
								role="presentation"
								className={ `tab ${
									item?.value === couponStatus
										? 'is-active'
										: ''
								} ` }
								key={ index }
								onClick={ () => dataFetchHandler( item.value ) }
							>
								{ item.label }
							</span>
						) ) }
					</div>
				</div>
				<div className="kzui-list-table-sub-header-actions-right">
					<Search
						placeholder={ __( 'Search Coupons', 'storeengine' ) }
						onSearchHandler={ searchHandler }
						defaultValue={ searchText }
					/>
				</div>
			</>
		);
	}, [ couponStatus, searchText ] );

	const noDataText =
		coupons?.data?.length === 0 && ! searchText
			? __(
					'Please, create Coupons to see the available list here.',
					'storeengine'
			  )
			: __(
					'No matching results found. Please try a different search.',
					'storeengine'
			  );

	return (
		<>
			<ListTable
				key={ 'coupons-table-' + coupons?.data.length }
				columns={ columns }
				data={ coupons?.data ?? false }
				showSubHeader={ true }
				subHeaderComponent={ subHeaderComponentMemo }
				isRowSelectable={ true }
				showColumnFilter={ true }
				getSelectRowValue={ ( selectedRow ) => {
					setSelectedItems( selectedRow );
					setResetSelectedItems( false );
				} }
				showPagination={ coupons?.totalItems >= 10 }
				onChangePage={ handlePageChange }
				onChangeItemsPerPage={ handleItemsPage }
				totalItems={ coupons?.totalItems }
				totalRows={ coupons?.data?.length }
				dataFetchingStatus={ dataFetchingStatus }
				resetSelected={ resetSelectedItems }
				currentPageNumber={ coupons?.page ?? urlPage }
				rowsPerPage={ coupons?.rowsPerPage ? coupons?.rowsPerPage : 10 }
				noDataText={ noDataText }
				suffix="coupons"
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

export default CouponsTable;
