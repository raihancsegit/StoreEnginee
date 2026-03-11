import React, { useEffect, useState } from 'react';
import ListTable from '@Components/ListTable';
import { useDispatch, useSelector } from 'react-redux';
import Search from '@Components/Search';
import { fetchAllCustomers } from '@Redux/Slices/customersSlice/customersSLice';
import { __, sprintf } from '@wordpress/i18n';
import moment from 'moment';
import { get_route_path, prepare_admin_route_path } from '@Utils/helper';
import { useNavigate, Link } from 'react-router-dom';
import Preloader from '@Components/Loader/Preloader';
import { useLocationQuery } from '@Hooks';
import  Gravatar  from '@Components/Gravatar';

const CustomersTableSubHeader = React.memo( ( { onSearch, currentSearch } ) => {
	return (
		<React.Fragment>
			<div className="kzui-list-table-sub-header-actions-right">
				<Search
					placeholder={ __( 'Search Customers', 'storeengine' ) }
					onSearchHandler={ onSearch }
					defaultValue={ currentSearch }
				/>
			</div>
		</React.Fragment>
	);
} );

const CustomersTable = () => {
	const customers = useSelector( ( state ) => state.customers );
	const [ dataFetchingStatus, setDataFetchingStatus ] = useState(
		! customers?.data?.length
	);

	const dispatch = useDispatch();
	const navigate = useNavigate();
	const location = useLocationQuery();

	const customerStatus = location.getValue( 'status', 'all' );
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
			prepare_admin_route_path( 'storeengine-customers', {
				status,
				page,
				per_page,
				search,
			} )
		);
	};

	const handleTableDataFetch = async (
		status = '',
		page = 1,
		itemPerPage = 10,
		searchText = ''
	) => {
		await dispatch(
			fetchAllCustomers( {
				status,
				page,
				per_page: itemPerPage,
				search: searchText,
			} )
		);
	};

	useEffect( () => {
		( async () => {
			setDataFetchingStatus( true );
			if (
				customers?.data.length <= 1 ||
				customerStatus !== customers.status ||
				perPage !== customers.rowsPerPage ||
				urlPage !== customers.page ||
				searchText !== customers.search
			) {
				await handleTableDataFetch(
					customerStatus,
					urlPage ?? 1,
					perPage,
					searchText
				);
			}
			setDataFetchingStatus( false );
		} )();
	}, [ customerStatus, urlPage, perPage, searchText ] );

	const handleItemsPage = async ( itemsPerPage = 10, page = 1 ) => {
		handleNavigate( customerStatus, page, itemsPerPage, searchText );
	};

	const handlePageChange = async ( page = 1, itemPerPage = 10 ) => {
		handleNavigate( customerStatus, page, itemPerPage, searchText );
	};

	const columns = [
		{
			name: __('Customer', 'storeengine'),
			suffix: 'title',
			width: '30%',
			cell: (row) => (				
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
								// translators: %s. name.
								__('%s', 'storeengine'),
								row?.name || __('N/A', 'storeengine')
							)}
							</p>
							<p className="storeengine-sub-title-light">
								{sprintf(
									// translators: %s. Email.
									__('%s', 'storeengine'),
									row?.email  || __('N/A', 'storeengine')
								)}
							</p>
						</div>
					</div>
			),
		},
		{
			name: __( 'Address', 'storeengine' ),
			width: '30%',
			cell: ( row ) => {
				const hasCity = !! row.city;
				const hasCountry = !! row.country;

				if ( ! hasCity && ! hasCountry ) {
					return <p className="storeengine-m-0">-</p>;
				}

				return (
					<p className="storeengine-m-0">
						{ row.city ? row.city : '' }
						{ row.city && row.country ? ' ' : '' }
						{ row.country ? row.country : '' }
					</p>
				);
			},
		},
		{
			name: __( 'Create date', 'storeengine' ),
			width: '30%',
			cell: ( row ) => (
				<div
					className="order-place-date"
					dangerouslySetInnerHTML={ {
						__html: moment
							.utc( row?.user_registered )
							.local()
							.format( ' D MMMM, YYYY <br> hh:mm A' ),
					} }
				/>
			),
		},
		{
			name: __( 'Action', 'storeengine' ),
			suffix: 'actions',
			width: '10%',
			cell: ( row ) => (
				<div className="action-cell">
					<Link
						className="storeengine-customer-edit"
						to={ get_route_path( {
							page: 'storeengine-customers',
							id: row.id,
							action: 'edit',
						} ) }
					>
						<span
							className="storeengine-icon storeengine-icon--edit-pen"
							aria-hidden={ true }
						/>
						<span className="screen-reader-text">
							{ __( 'Edit', 'storeengine' ) }
						</span>
					</Link>
				</div>
			),
		},
	];

	const searchHandler = ( value ) => {
		handleNavigate( customerStatus, urlPage, perPage, value );
	};

	const noDataText =
		customers?.data?.length === 0 && ! searchText
			? __(
					'Please, create Customers to see the available list here.',
					'storeengine'
			  )
			: __(
					'No matching results found. Please try a different search.',
					'storeengine'
			  );

	return (
		<React.Fragment>
			<ListTable
				key={ 'customers-table-' + customers?.data.length }
				columns={ columns }
				data={ customers?.data ? customers?.data : [] }
				showSubHeader={ true }
				subHeaderComponent={
					<CustomersTableSubHeader
						currentSearch={ searchText }
						onSearch={ searchHandler }
					/>
				}
				isRowSelectable={ false }
				showColumnFilter={ true }
				showPagination={ customers?.totalItems >= 10 }
				onChangePage={ handlePageChange }
				onChangeItemsPerPage={ handleItemsPage }
				totalItems={ customers?.totalItems }
				totalRows={ customers?.data?.length }
				dataFetchingStatus={ dataFetchingStatus }
				currentPageNumber={ customers?.page ?? urlPage }
				rowsPerPage={
					customers?.rowsPerPage ? customers?.rowsPerPage : 10
				}
				noDataText={ noDataText }
				suffix="customers"
			/>
		</React.Fragment>
	);
};

export default CustomersTable;
