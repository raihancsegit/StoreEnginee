import React, { useEffect, useMemo, useState } from 'react';
import ListTable from '@Components/ListTable';
import SnackbarAction from '@Components/SnackbarAction';
import Search from '@Components/Search';
import { useDispatch, useSelector } from 'react-redux';
import Preloader from '@Components/Loader/Preloader';
import {
	fetchAllOrderBums,
	trashOrderBumps,
	restoreOrderBumps,
	deleteOrderBumps,
} from '@Redux/Slices/orderBumsSlice/orderBumsSlice';
import { __ } from '@wordpress/i18n';
import OptionMenu from '@Components/OptionMenu';
import { Link, useNavigate } from 'react-router-dom';
import { get_route_path, prepare_admin_route_path } from '@Utils/helper';
import moment from 'moment';
import { useLocationQuery } from '@Hooks';
import Price from '@Components/Currency';

const statusArray = [
	{
		label: __( 'All', 'storeengine' ),
		value: 'all',
	},
	{
		label: __( 'Publish', 'storeengine' ),
		value: 'publish',
	},
	{
		label: __( 'Trash', 'storeengine' ),
		value: 'trash',
	},
];

const OrderBumpsTable = () => {
	const orderBumps = useSelector( ( state ) => state.orderBumps );
	const [ dataFetchingStatus, setDataFetchingStatus ] = useState(
		! orderBumps?.data?.length ||
			( orderBumps?.data?.length && orderBumps?.data?.length === 1 )
	);
	const [ snackbarOption, setSnackbarOption ] = useState( {} );
	const [ confirm, setConfirm ] = useState( false );
	const [ resetSelectedItems, setResetSelectedItems ] = useState( false );
	const [ selectedItems, setSelectedItems ] = useState( [] );
	const dispatch = useDispatch();
	const navigate = useNavigate();
	const location = useLocationQuery();
	const orderBumpsStatus = location.getValue(
		'status',
		'all',
		statusArray.map( ( status ) => status.value )
	);
	const searchText = location.getValue( 'search', '' );
	const perPage = location.getValue( 'perPage', 10 );
	const urlPage = Math.max( 1, location.getValue( 'page_no', 1 ) );

	const handleNavigate = (
		status = 'all',
		page = 1,
		per_page = 10,
		search = ''
	) => {
		navigate(
			prepare_admin_route_path( 'order-bumps', {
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
			fetchAllOrderBums( {
				status,
				page,
				per_page,
				search,
			} )
		);
	};

	const handleItemsPage = async ( itemsPerPage = 10, page = 1 ) => {
		handleNavigate( orderBumpsStatus, page, itemsPerPage, searchText );
	};

	const handlePageChange = ( page = 1, itemPerPage = 10 ) => {
		handleNavigate( orderBumpsStatus, page, itemPerPage, searchText );
	};

	useEffect( () => {
		( async () => {
			setDataFetchingStatus( true );
			if (
				! orderBumps?.data.length ||
				( orderBumps?.data.length && orderBumps?.data.length === 1 ) ||
				orderBumpsStatus !== orderBumps.status ||
				perPage !== orderBumps.rowsPerPage ||
				urlPage !== orderBumps.page ||
				searchText !== orderBumps.search
			) {
				// Call for new data
				await handleTableDataFetch(
					orderBumpsStatus,
					urlPage ?? 1,
					perPage,
					searchText
				);
			}
			setDataFetchingStatus( false );
		} )();
	}, [ orderBumpsStatus, urlPage, perPage, searchText ] );

	const publishAction =
		orderBumpsStatus !== 'trash'
			? [
					{
						suffix: 'trash',
						label: __( 'Trash', 'storeengine' ),
						onClick: () =>
							setSnackbarOption( {
								value: 'trash',
								message: __(
									'Are you sure, you want to move these item to Trash!',
									'storeengine'
								),
							} ),
					},
			  ]
			: [];

	const cancelAction =
		orderBumpsStatus === 'cancelled'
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
						label: __( 'Archive', 'storeengine' ),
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
		orderBumpsStatus === 'trash'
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
									'Are you sure, you want to delete these items?',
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
			if ( orderBumpsStatus !== 'trash' && option === 'trash' ) {
				await dispatch( trashOrderBumps( { ID: item.id } ) );
			} else if ( option === 'restore' ) {
				await dispatch(
					restoreOrderBumps( { ...item, status: 'draft' } )
				);
			} else if ( option === 'trash' ) {
				await dispatch( trashOrderBums( item ) );
			} else {
				await dispatch( deleteOrderBumps( { ID: item.id } ) );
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

	const subHeaderComponentMemo = React.useMemo( () => {
		const searchHandler = ( value ) => {
			handleNavigate( orderBumpsStatus, urlPage, perPage, value );
		};

		const dataFetchHandler = ( itemStatus ) => {
			setDataFetchingStatus( true );
			handleNavigate( itemStatus );
		};

		return (
			<React.Fragment>
				<div className="kzui-table__sub-header-actions-left">
					<div className="kzui-table-sub-header-tabs">
						{ statusArray.map( ( item, index ) => (
							<span
								role="presentation"
								className={ `tab ${
									item?.value === orderBumpsStatus
										? 'is-active'
										: ''
								} ` }
								key={ index }
								onClick={ () => {
									dataFetchHandler( item.value );
								} }
							>
								{ item.label }
							</span>
						) ) }
					</div>
				</div>
				<div className="kzui-list-table-sub-header-actions-right">
					<Search
						placeholder={ __( 'Search Product', 'storeengine' ) }
						onSearchHandler={ searchHandler }
						defaultValue={ searchText }
					/>
				</div>
			</React.Fragment>
		);
	}, [ searchText, orderBumpsStatus ] );

	const columns = [
		{
			name: __( 'Name', 'storeengine' ),
			suffix: 'title',
			cell: ( row ) => {
				return <div>{ row?.title?.raw }</div>;
			},
		},
		{
			name: __( 'Price', 'storeengine' ),
			cell: ( row ) => (
				<div className="price-cell">
					{ row.price ? (
						<>
							{ row?.price?.title }
							<br />
							<Price value={ row?.price?.price } />
						</>
					) : (
						<span className="storeengine-sub-title-light">
							&hellip;
						</span>
					) }
				</div>
			),
		},
		{
			name: __( 'Date', 'storeengine' ),
			cell: ( row ) => {
				return (
					<>
						{ row?.date ? (
							<div
								className="order-place-date"
								dangerouslySetInnerHTML={ {
									__html: moment
										.utc( row?.date )
										.local()
										.format( 'hh:mm A <br> D MMMM, YYYY' ),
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
			name: __( 'Action', 'storeengine' ),
			cell: ( row ) => {
				const editAction =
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
											restoreOrderBumps( {
												...row,
												status: 'publish',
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
											deleteOrderBumps( { ID: row?.id } )
										),
								},
						  ]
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
												page: 'storeengine-order-bumps',
												id: row.id,
												action: 'edit',
											} )
										),
								},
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
											trashOrderBumps( {
												ID: row.id,
											} )
										),
								},
						  ];
				return (
					<div className="action-cell">
						<OptionMenu options={ [ ...editAction ] } />
					</div>
				);
			},
		},
	];

	const noDataText =
		orderBumps?.data?.length === 0 && ! searchText
			? __(
					'Please, create Order bumps to see the available list here.',
					'storeengine'
			  )
			: __(
					'No matching results found. Please try a different search.',
					'storeengine'
			  );
	return (
		<>
			<ListTable
				key={ 'order-bums-table-' + orderBumps?.data.length }
				columns={ columns }
				data={ orderBumps?.data ?? false }
				showSubHeader={ true }
				subHeaderComponent={ subHeaderComponentMemo }
				isRowSelectable={ true }
				showColumnFilter={ true }
				getSelectRowValue={ ( selectedRow ) => {
					setSelectedItems( selectedRow );
					setResetSelectedItems( false );
				} }
				noDataText={ noDataText }
				showPagination={ orderBumps?.totalItems >= 10 }
				onChangePage={ handlePageChange }
				onChangeItemsPerPage={ handleItemsPage }
				totalItems={ orderBumps?.totalItems }
				totalRows={ orderBumps?.data?.length }
				dataFetchingStatus={ dataFetchingStatus }
				resetSelected={ resetSelectedItems }
				currentPageNumber={ orderBumps?.page ?? urlPage }
				rowsPerPage={
					orderBumps?.rowsPerPage ? orderBumps?.rowsPerPage : 10
				}
				suffix="order-bums"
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

export default OrderBumpsTable;
