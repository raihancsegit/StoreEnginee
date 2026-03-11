import React, { useEffect, useState } from 'react';
import ListTable from '@Components/ListTable';
import Search from '@Components/Search';
import { useDispatch, useSelector } from 'react-redux';
import Preloader from '@Components/Loader/Preloader';
import { fetchAllAbandonedCarts } from '@Redux/Slices/abandonedCartSlice/abandonedCartSlice';
import { __, sprintf } from '@wordpress/i18n';
import { Link, useNavigate } from 'react-router-dom';
import { prepare_admin_route_path, get_route_path } from '@Utils/helper';
import { useLocationQuery } from '@Hooks';
import moment from 'moment';
import Price from '@Components/Currency';
import Gravatar from '@Components/Gravatar';

import './styles.scss';

const abandonedCartStatus = [
	{
		label: __( 'All', 'storeengine' ),
		value: 'all',
	},
	{
		label: __( 'Active', 'storeengine' ),
		value: 'active',
	},
	{
		label: __( 'Abandoned', 'storeengine' ),
		value: 'abandoned',
	},
	{
		label: __( 'Recovered', 'storeengine' ),
		value: 'recovered',
	},
];

const emailStatus = [
	{
		label: __( 'Not Scheduled', 'storeengine' ),
		value: 'not-scheduled',
	},
	{
		label: __( 'Scheduled', 'storeengine' ),
		value: 'scheduled',
	},
	{
		label: __( 'Sent', 'storeengine' ),
		value: 'sent',
	},
];

const AbandonedCartsTable = () => {
	const abandonedCarts = useSelector( ( state ) => state.abandonedCarts );
	const [ dataFetchingStatus, setDataFetchingStatus ] = useState(
		! abandonedCarts?.data?.length ||
			( abandonedCarts?.data?.length &&
				abandonedCarts?.data?.length === 1 )
	);
	const dispatch = useDispatch();
	const navigate = useNavigate();
	const location = useLocationQuery();
	const currentStatus = location.getValue(
		'status',
		'all',
		abandonedCartStatus.map( ( s ) => s.value )
	);
	const searchText = location.getValue( 'search', '' );
	const perPage = location.getValue( 'perPage', 10 );
	const urlPage = Math.max( 1, location.getValue( 'page_no', 1 ) );

	useEffect( () => {
		( async () => {
			setDataFetchingStatus( true );
			if (
				! abandonedCarts?.data.length ||
				( abandonedCarts?.data.length &&
					abandonedCarts?.data.length === 1 ) ||
				currentStatus !== abandonedCarts.status ||
				perPage !== abandonedCarts.rowsPerPage ||
				urlPage !== abandonedCarts.page ||
				searchText !== abandonedCarts.search
			) {
				await handleTableDataFetch(
					currentStatus,
					urlPage ?? 1,
					perPage,
					searchText
				);
			}
			setDataFetchingStatus( false );
		} )();
	}, [ currentStatus, urlPage, perPage, searchText ] );

	const handleNavigate = (
		status = 'all',
		page = 1,
		per_page = 10,
		search = ''
	) => {
		navigate(
			prepare_admin_route_path( 'orders', {
				path: 'abandoned-cart',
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
			fetchAllAbandonedCarts( { status, page, per_page, search } )
		);
	};

	const handleItemsPage = async ( itemsPerPage = 10, page = 1 ) => {
		handleNavigate( currentStatus, page, itemsPerPage, searchText );
	};

	const handlePageChange = ( page = 1, itemPerPage = 10 ) => {
		handleNavigate( currentStatus, page, itemPerPage, searchText );
	};

	const subHeaderComponentMemo = React.useMemo( () => {
		const searchHandler = ( value ) => {
			handleNavigate( currentStatus, urlPage, perPage, value );
		};

		const dataFetchHandler = ( itemStatus ) => {
			setDataFetchingStatus( true );
			handleNavigate( itemStatus );
		};

		return (
			<React.Fragment>
				<div className="kzui-table__sub-header-actions-left">
					<div className="kzui-table-sub-header-tabs">
						{ abandonedCartStatus.map( ( item, index ) => (
							<span
								role="presentation"
								className={ `tab ${
									item?.value === currentStatus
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
						placeholder={ __(
							'Search abandoned carts',
							'storeengine'
						) }
						onSearchHandler={ searchHandler }
						defaultValue={ searchText }
					/>
				</div>
			</React.Fragment>
		);
	}, [ searchText, currentStatus ] );

	const columns = [
		{
			name: __( 'Placed By', 'storeengine' ),
			suffix: 'title',
			cell: ( row ) => {
				return (
					<div className="storeengine-flex storeengine-flex-align-center storeengine-flex-gap-8">
						{ row?.email_hash && (
							<Gravatar
								hash={ row?.email_hash }
								size={ 20 }
								alt={ row?.display_name }
								style={ { borderRadius: '50%' } }
							/>
						) }
						<div>
							{ row?.display_name }
							{ row?.display_name && row?.email && <br /> }
							{ row?.email }
						</div>
					</div>
				);
			},
		},
		{
			name: __( 'Date', 'storeengine' ),
			cell: ( row ) => {
				return (
					<div
						className="created-date"
						dangerouslySetInnerHTML={ {
							__html: moment
								.utc( row?.created_at )
								.local()
								.format( 'hh:mm A <br> D MMMM, YYYY' ),
						} }
					/>
				);
			},
		},
		{
			name: __( 'Email Status', 'storeengine' ),
			width: '15%',
			cell: ( row ) => (
				<div
					className={ `licenses-status-cell storeengine-flex storeengine-flex-gap-2 storeengine-dropdown-option--${ row.email_status }` }
				>
					<span>
						{
							emailStatus.find(
								( s ) => s.value === row?.email_status
							)?.label
						}
					</span>
					{ 'sent' === row.email_status && (
						<span
							className="count"
							aria-label={ sprintf(
								// translators: %d. Number of notification sent.
								__( 'Sent %d emails', 'storeengine' ),
								row.email_sent_count
							) }
						>
							({ row.email_sent_count })
						</span>
					) }
				</div>
			),
		},
		{
			name: __( 'Recovery Status', 'storeengine' ),
			cell: ( row ) => {
				return (
					<div
						className={ `storeengine-status storeengine-status--${ row?.status }` }
					>
						{
							abandonedCartStatus.find(
								( s ) => s.value === row?.status
							)?.label
						}
					</div>
				);
			},
		},
		{
			name: __( 'Total', 'storeengine' ),
			cell: ( row ) => {
				return <Price value={ row.cart_total } />;
			},
		},
		{
			name: __( 'Action', 'storeengine' ),
			cell: ( row ) => {
				return (
					<div className="action-cell">
						<Link
							className="storeengine-btn storeengine-btn--preset-transparent"
							to={ get_route_path( {
								page: 'storeengine-orders',
								path: 'abandoned-cart',
								id: row.id,
								action: 'edit',
							} ) }
						>
							<span
								className="storeengine-icon storeengine-icon--eye"
								aria-hidden={ true }
							/>
							<span className="screen-reader-text">
								{ __( 'View', 'storeengine' ) }
							</span>
						</Link>
					</div>
				);
			},
		},
	];

	const noDataText =
		abandonedCarts?.data?.length === 0 && ! searchText
			? __(
					'Please, create abandoned cart to see the available list here.',
					'storeengine'
			  )
			: __(
					'No matching results found. Please try a different search.',
					'storeengine'
			  );

	return (
		<>
			{ dataFetchingStatus ? (
				<Preloader />
			) : (
				<ListTable
					columns={ columns }
					data={ abandonedCarts?.data ?? false }
					showSubHeader={ true }
					subHeaderComponent={ subHeaderComponentMemo }
					isRowSelectable={ false }
					showColumnFilter={ true }
					noDataText={ noDataText }
					showPagination={ abandonedCarts?.totalItems >= 10 }
					onChangePage={ handlePageChange }
					onChangeItemsPerPage={ handleItemsPage }
					totalItems={ abandonedCarts?.totalItems }
					totalRows={ abandonedCarts?.data?.length }
					dataFetchingStatus={ dataFetchingStatus }
					currentPageNumber={ abandonedCarts?.page ?? urlPage }
					rowsPerPage={
						abandonedCarts?.rowsPerPage
							? abandonedCarts?.rowsPerPage
							: 10
					}
					suffix="abandoned-cart"
				/>
			) }
		</>
	);
};

export default AbandonedCartsTable;
