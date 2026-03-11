import React, { useEffect, useMemo, useState } from 'react';
import ListTable from '@Components/ListTable';
import { useDispatch, useSelector } from 'react-redux';
import Search from '@Components/Search';
import { __, _n, sprintf } from '@wordpress/i18n';
import OptionMenu from '@Components/OptionMenu';
import moment from 'moment';
import {
	copyToClipboard,
	get_route_path,
	prepare_admin_route_path,
} from '@Utils/helper';
import { useNavigate, Link } from 'react-router-dom';
import Preloader from '@Components/Loader/Preloader';
import { useLocationQuery } from '@Hooks';
import Button from '@Components/Button';
import {
	deleteLicense,
	fetchAllLicenses,
} from '@Redux/Slices/licensesSlice/licensesSlice';
import { showNotification } from '@Redux/Slices/notificationSlice/notificationSlice';
import Gravatar from '@Components/Gravatar';

import './styles.scss';

const LicensesTableSubHeader = React.memo(
	( { totalItems, onSearch, currentSearch } ) => {
		return (
			<>
				<div className="kzui-table__sub-header-actions-left">
					<div className="storeengine-flex">
						<p className="storeengine-customer-table-header-left">
							{ totalItems }
						</p>
						<p className="storeengine-customer-table-header-left">
							{ _n(
								'License Key',
								'License Keys',
								totalItems,
								'storeengine'
							) }
						</p>
					</div>
				</div>
				<div className="kzui-list-table-sub-header-actions-right">
					<Search
						placeholder={ __( 'Search License', 'storeengine' ) }
						onSearchHandler={ onSearch }
						defaultValue={ currentSearch }
					/>
				</div>
			</>
		);
	}
);

const licenseStatuses = [
	{ value: 'all', label: __( 'All', 'storeengine' ) },
	{ value: 'active', label: __( 'Active', 'storeengine' ) },
	{ value: 'inactive', label: __( 'Inactive', 'storeengine' ) },
	{ value: 'expired', label: __( 'Expired', 'storeengine' ) },
	{ value: 'revoked', label: __( 'Revoked', 'storeengine' ) },
];

const LicenseKey = ( { license_key = '' } ) => {
	const [ showLicense, setShowLicense ] = useState( false );
	const dispatch = useDispatch();
	const selectTarget = ( e ) => e.target.select();
	const copyLicenseKey = () => {
		copyToClipboard( license_key );
		dispatch(
			showNotification( {
				message: __( 'License key copied!', 'storeengine' ),
				isShow: true,
				type: 'success',
			} )
		);
	};

	return (
		<div className="storeengine-table-license-key">
			{ showLicense ? (
				<input
					type="text"
					className="preview storeengine-input"
					defaultValue={ license_key }
					onFocus={ selectTarget }
					onClick={ selectTarget }
				/>
			) : (
				<span
					className="preview"
					style={ { fontSize: '0.84em', fontWeight: 600 } }
				>
					{ license_key.slice( 0, 8 ) +
						'•'.repeat( 5 ) +
						license_key.slice( -2 ) }
				</span>
			) }
			<Button
				ariaLabel={
					showLicense
						? __( 'Hide License key', 'storeengine' )
						: __( 'Show License key', 'storeengine' )
				}
				icon={
					<span
						className={ `storeengine-icon storeengine-icon--${
							showLicense ? 'eye' : 'eye-alt'
						}` }
						aria-hidden={ true }
					/>
				}
				suffix='icon-btn'
				onClick={ () => setShowLicense( ! showLicense ) }
				preset="transparent"
			/>
			<Button
				ariaLabel={ __( 'Copy license key', 'storeengine' ) }
				icon={
					<span
						className="storeengine-icon storeengine-icon--duplicate"
						aria-hidden={ true }
					/>
				}
				suffix='icon-btn'
				onClick={ copyLicenseKey }
				preset="transparent"
			/>
		</div>
	);
};

const LicensesTable = ( { editLicense } ) => {
	/** @type {ProductLicenseStore} */
	const licenses = useSelector( ( state ) => state.licenses );
	const [ dataFetchingStatus, setDataFetchingStatus ] = useState(
		! licenses?.data?.length
	);

	const dispatch = useDispatch();
	const navigate = useNavigate();
	const location = useLocationQuery();

	const licenseStatus = location.getValue( 'status', 'all' );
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
			prepare_admin_route_path( 'storeengine-manage-licenses', {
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
			fetchAllLicenses( {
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
				licenses?.data.length <= 1 ||
				licenseStatus !== licenses.status ||
				perPage !== licenses.rowsPerPage ||
				urlPage !== licenses.page ||
				searchText !== licenses.search
			) {
				await handleTableDataFetch(
					licenseStatus,
					urlPage ?? 1,
					perPage,
					searchText
				);
			}
			setDataFetchingStatus( false );
		} )();
	}, [ licenseStatus, urlPage, perPage, searchText ] );

	const handleItemsPage = async ( itemsPerPage = 10, page = 1 ) => {
		handleNavigate( licenseStatus, page, itemsPerPage, searchText );
	};

	const handlePageChange = async ( page = 1, itemPerPage = 10 ) => {
		handleNavigate( licenseStatus, page, itemPerPage, searchText );
	};

	/** @type {{ name: string, cell: (row: ProductLicense) => JSX.Element | string }[]} */
	const columns = [
		{
			name: __( 'ID', 'storeengine' ),
			suffix: 'title',
			cell: ( row ) => (
				<div
					className="storeengine-table-title"
					onClick={ () => editLicense( row ) }
				>
					#{ row.id }
				</div>
			),
		},
		{
			name: __( 'License key', 'storeengine' ),
			suffix: 'title',
			width: '15%',
			cell: ( row ) => <LicenseKey license_key={ row.license_key } />,
		},
		{
			name: __( 'Customer', 'storeengine' ),
			suffix: 'title',
			width: '15%',
			cell: ( row ) => (
				<>
					{row.customer_id ? (
						<>
						<div className="storeengine-flex storeengine-flex-align-center storeengine-flex-gap-4">
						<Gravatar
							hash={row?.email_hash}
							size={30}
							alt={row?.customer_name}
							style={{ borderRadius: '50%' }}
						/>	
						<div>
							<Link
							to={get_route_path({
								page: 'storeengine-customers',
								id: row.customer_id,
								action: 'edit',
							} ) }
						>
							<p className='storeengine-title'>
								{sprintf(
								// translators: %s. Customer Name.
								__('%s', 'storeengine'),
								row?.customer_name || __('N/A', 'storeengine')
							)}
							</p>
						</Link>	
							<p className="storeengine-sub-title-light">
								{sprintf(
									// translators: %s. Customer Email.
									__('%s', 'storeengine'),
									row?.customer_email || __('N/A', 'storeengine')
								)}
							</p>
						</div>
					</div>
					</>
					) : (
						__( 'N/A', 'storeengine' )
					) }
				</>
			),
		},
		{
			name: __( 'Product', 'storeengine' ),
			cell: ( row ) => (
				<>
					{ row.product_id && row.product_name ? (
						<Link
							to={ get_route_path( {
								page: 'storeengine-products',
								id: row.product_id,
								action: 'edit',
							} ) }
						>
							{ row.product_name }{ ' ' }
							{ row.price_name ? `(${ row.price_name })` : '' }
						</Link>
					) : (
						__( 'N/A', 'storeengine' )
					) }
				</>
			),
		},
		{
			name: __( 'Order', 'storeengine' ),
			cell: ( row ) => (
				<>
					{ row.order_id ? (
						<Link
							to={ get_route_path( {
								page: 'storeengine-orders',
								id: row.order_id,
								action: 'edit',
							} ) }
						>
							#{ row.order_id }
						</Link>
					) : (
						__( 'N/A', 'storeengine' )
					) }
				</>
			),
		},
		{
			name: __( 'Activations', 'storeengine' ),
			cell: ( row ) => (
				<div className="">
					{ row.activation_count ? (
						<Link
							to={ get_route_path( {
								page: 'storeengine-manage-licenses',
								path: 'installation-events',
								license: row.id,
							} ) }
						>
							{ row.activation_count }
						</Link>
					) : (
						__( 'N/A', 'storeengine' )
					) }
				</div>
			),
		},
		{
			name: __( 'Quota', 'storeengine' ),
			cell: ( row ) => (
				<>
					{ row.activation_limit ? (
						row.activation_limit
					) : (
						<span
							className="storeengine-icon storeengine-icon--infinity"
							style={ { fontSize: '1.3em' } }
							aria-hidden={ true }
						/>
					) }
				</>
			),
		},
		{
			name: __( 'Whitelisted', 'storeengine' ),
			cell: ( row ) => (
				<div className="storeengine-flex storeengine-flex-gap-2 storeengine-flex-align-center">
					{ row.enable_whitelist ? (
						<>
							<span
								className="storeengine-icon storeengine-icon--globe storeengine-flex"
								aria-hidden={ true }
							/>
							{ sprintf(
								// translators: %d is the number of whitelisted domains
								_n(
									'%d Domain',
									'%d Domains',
									row.domain_whitelist?.length,
									'storeengine'
								),
								row.domain_whitelist?.length || 0
							) }
						</>
					) : (
						__( 'N/A', 'storeengine' )
					) }
				</div>
			),
		},
		{
			name: __( 'Created date', 'storeengine' ),
			width: '120px',
			cell: ( row ) => (
				<time
					dateTime={ moment
						.utc( row.created_at )
						.local()
						.format( 'YYYY-MM-DD HH:mm:ss' ) }
					dangerouslySetInnerHTML={ {
						__html: moment
							.utc( row.created_at )
							.local()
							.format( 'MMMM DD, YYYY [<br>] hh:mm A' ),
					} }
				/>
			),
		},
		{
			name: __( 'Expire', 'storeengine' ),
			width: '120px',
			cell: ( row ) => (
				<>
					{ row.expires_at ? (
						<time
							dateTime={ moment
								.utc( row.expires_at )
								.local()
								.format( 'YYYY-MM-DD HH:mm:ss' ) }
							dangerouslySetInnerHTML={ {
								__html: moment
									.utc( row.expires_at )
									.local()
									.format( 'MMMM DD, YYYY [<br>] hh:mm A' ),
							} }
						/>
					) : (
						__( 'Never', 'storeengine' )
					) }
				</>
			),
		},
		{
			name: __( 'Revoked', 'storeengine' ),
			cell: ( row ) => (
				<>
					{ row.revoked_at ? (
						<time
							dateTime={ moment
								.utc( row.revoked_at )
								.local()
								.format( 'YYYY-MM-DD HH:mm:ss' ) }
							dangerouslySetInnerHTML={ {
								__html: moment
									.utc( row.revoked_at )
									.local()
									.format( 'MMMM DD, YYYY [<br>] hh:mm A' ),
							} }
						/>
					) : (
						__( 'N/A', 'storeengine' )
					) }
				</>
			),
		},
		{
			name: __( 'Status', 'storeengine' ),
			cell: ( row ) => (
				<div
					className={ `storeengine-status storeengine-status--${ row.status }` }
				>
					{
						licenseStatuses.find(
							( status ) => status.value === row.status
						)?.label
					}
				</div>
			),
		},
		{
			name: __( 'Action', 'storeengine' ),
			cell: ( row ) => (
				<div className="action-cell">
					<OptionMenu
						options={ [
							{
								type: 'button',
								label: (
									<span>{ __( 'Edit', 'storeengine' ) }</span>
								),
								icon: (
									<span
										className="storeengine-icon storeengine-icon--edit"
										aria-hidden={ true }
									/>
								),
								onClick: () => editLicense( row ),
							},
							{
								type: 'button',
								label: (
									<span>
										{ __( 'Delete', 'storeengine' ) }
									</span>
								),
								icon: (
									<span
										className="storeengine-icon storeengine-icon--trash"
										aria-hidden={ true }
									/>
								),
								onClick: async () =>
									await dispatch(
										deleteLicense( { ID: row.id } )
									),
							},
						] }
					/>
				</div>
			),
		},
	];

	const searchHandler = ( value ) =>
		handleNavigate( licenseStatus, urlPage, perPage, value );

	const noDataText =
		licenses?.data?.length === 0 && ! searchText
			? __(
					'Please, create licenses to see the available list here.',
					'storeengine'
			  )
			: __(
					'No matching results found. Please try a different search.',
					'storeengine'
			  );

	return (
		<>
			<ListTable
				key={ 'licenses-table-' + licenses?.data.length }
				columns={ columns }
				data={ licenses?.data ? licenses?.data : [] }
				showSubHeader={ true }
				subHeaderComponent={
					<LicensesTableSubHeader
						totalItems={
							licenses?.totalItems > 0 ? licenses?.totalItems : 0
						}
						currentSearch={ searchText }
						onSearch={ searchHandler }
					/>
				}
				isRowSelectable={ false }
				showColumnFilter={ true }
				showPagination={ licenses?.totalItems >= 10 }
				onChangePage={ handlePageChange }
				onChangeItemsPerPage={ handleItemsPage }
				totalItems={ licenses?.totalItems }
				totalRows={ licenses?.data?.length }
				dataFetchingStatus={ dataFetchingStatus }
				currentPageNumber={ licenses?.page ?? urlPage }
				rowsPerPage={
					licenses?.rowsPerPage ? licenses?.rowsPerPage : 10
				}
				noDataText={ noDataText }
				suffix="licenses"
			/>
		</>
	);
};

export default LicensesTable;
