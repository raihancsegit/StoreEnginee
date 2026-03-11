import React, { useEffect, useState } from 'react';
import ListTable from '@Components/ListTable';
import { useDispatch, useSelector } from 'react-redux';
import Search from '@Components/Search';
import { __, _x, _n, sprintf } from '@wordpress/i18n';
import OptionMenu from '@Components/OptionMenu';
import {
	get_route_path,
	prepare_admin_route_path,
	ucfirst,
} from '@Utils/helper';
import { useNavigate, Link } from 'react-router-dom';
import Preloader from '@Components/Loader/Preloader';
import { useLocationQuery } from '@Hooks';
import {
	deleteInstallationEvent,
	fetchAllInstallationEvents,
	updateInstallationEvent,
} from '@Redux/Slices/installationEventsSlice/installationEventsSlice';
import Tooltip from '@Components/Tooltip';
import  Gravatar  from '@Components/Gravatar';

const InstallationEventTableSubHeader = React.memo(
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
								'Events',
								totalItems,
								'storeengine'
							) }
						</p>
					</div>
				</div>
				<div className="kzui-list-table-sub-header-actions-right">
					<Search
						placeholder={ __( 'Search Events', 'storeengine' ) }
						onSearchHandler={ onSearch }
						defaultValue={ currentSearch }
					/>
				</div>
			</>
		);
	}
);

const InstallationEventsTable = () => {
	/** @type {ProductLicenseStore} */
	const installationEvents = useSelector(
		( state ) => state.installationEvents
	);
	const [ dataFetchingStatus, setDataFetchingStatus ] = useState(
		! installationEvents?.data?.length
	);

	const dispatch = useDispatch();
	const navigate = useNavigate();
	const location = useLocationQuery();

	const installationEventStatus = location.getValue( 'status', 'all' );
	const searchText = location.getValue( 'search', '' );
	const perPage = location.getValue( 'perPage', 10 );
	const urlPage = Math.max( 1, location.getValue( 'page_no', 1 ) );

	const commonReasons = {
		'how-to-use': __(
			"I couldn't understand how to make it work.",
			'storeengine'
		),
		'found-better': __( 'I found a better product.', 'storeengine' ),
		'feature-needed': __(
			"The plugin is great, but I need specific feature that you don't support.",
			'storeengine'
		),
		'not-working': __( 'The plugin is not working.', 'storeengine' ),
		'looking-for-other': __(
			"It's not what I was looking for.",
			'storeengine'
		),
		debugging: __( 'Temporary deactivation for debugging.', 'storeengine' ),
		other: __( 'Other', 'storeengine' ),
	};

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
			fetchAllInstallationEvents( {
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
				installationEvents?.data.length <= 1 ||
				installationEventStatus !== installationEvents.status ||
				perPage !== installationEvents.rowsPerPage ||
				urlPage !== installationEvents.page ||
				searchText !== installationEvents.search
			) {
				await handleTableDataFetch(
					installationEventStatus,
					urlPage ?? 1,
					perPage,
					searchText
				);
			}
			setDataFetchingStatus( false );
		} )();
	}, [ installationEventStatus, urlPage, perPage, searchText ] );

	const handleItemsPage = async ( itemsPerPage = 10, page = 1 ) => {
		handleNavigate(
			installationEventStatus,
			page,
			itemsPerPage,
			searchText
		);
	};

	const handlePageChange = async ( page = 1, itemPerPage = 10 ) => {
		handleNavigate(
			installationEventStatus,
			page,
			itemPerPage,
			searchText
		);
	};

	const statusHandler = ( row ) => async ( itemStatus ) => {
		if ( 'trash' === itemStatus ) {
			// await dispatch( moveProductToTrash( row ) );
		} else {
			await dispatch(
				updateInstallationEvent( {
					id: row?.id,
					formData: { ...row, status: itemStatus },
				} )
			);
		}
	};

	/** @member {[{name:string,cell:( row:InstallationEvent )=>JSX.Element|string}]} columns */
	const columns = [
		{
			name: __( 'License ID', 'storeengine' ),
			cell: ( row ) => (
				<>
					{ row?.license_id ? (
						<div
							className="storeengine-table-title"
							onClick={ () => editLicense( row ) }
						>
							#{ row?.license_id }
						</div>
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
					{ row?.product_id && row?.product_name ? (
						<Link
							to={ get_route_path( {
								page: 'storeengine-products',
								id: row?.product_id,
								action: 'edit',
							} ) }
						>
							{ row?.product_name }
						</Link>
					) : (
						__( 'N/A', 'storeengine' )
					) }
				</>
			),
		},
		{
			name: __( 'Customer', 'storeengine' ),
			cell: ( row ) => (
				<>
					{ row?.customer_id && row?.customer_name ? (
						<Link
							to={ get_route_path( {
								page: 'storeengine-customers',
								id: row?.customer_id,
								action: 'edit',
							} ) }
						>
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
								})}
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
						</Link>
					) : (
						__( 'N/A', 'storeengine' )
					) }
				</>
			),
		},
		{
			name: __( 'OptIn', 'storeengine' ),
			cell: ( row ) => {
				if ( row?.opt_in ) {
					return (
						<span
							className="storeengine-dropdown-option--completed"
							style={ { background: 'transparent' } }
						>
							{ __( 'Yes', 'storeengine' ) }
						</span>
					);
				}
				return (
					<span
						className="storeengine-dropdown-option--cancel"
						style={ { background: 'transparent' } }
					>
						{ __( 'No', 'storeengine' ) }
					</span>
				);
			},
		},
		{
			name: __( 'Instance ID', 'storeengine' ),
			cell: ( row ) => (
				<abbr
					style={ { textDecoration: 'none', cursor: 'help' } }
					title={ row?.device_id }
				>
					{ row?.device_id?.slice( 0, 7 ) }&hellip;
				</abbr>
			),
		},
		{
			name: __( 'Site Url', 'storeengine' ),
			cell: ( row ) => {
				if ( ! row?.site_url ) {
					return __( 'N/A', 'storeengine' );
				}
				const siteUrl = new URL( row?.site_url );

				return (
					<a
						href={ row?.site_url }
						title={ row?.site_url }
						target="_blank"
						rel="noreferrer noopener"
					>
						{ siteUrl.host }
					</a>
				);
			},
		},
		{
			name: __( 'Status', 'storeengine' ),
			cell: ( row ) => (
				<div
					className={ `status-cell text-center status-${ row?.status } storeengine-dropdown-option--${ row?.status }` }
					style={ { background: 'transparent' } }
				>
					{ 'active' === row?.status
						? __( 'Active', 'storeengine' )
						: __( 'Deactivated', 'storeengine' ) }
				</div>
			),
		},
		{
			name: __( 'Activated At', 'storeengine' ),
			cell: ( row ) => (
				<time
					dateTime={ moment
						.utc( row?.activated_at )
						.local()
						.format( 'YYYY-MM-DD HH:mm:ss' ) }
					dangerouslySetInnerHTML={ {
						__html: moment
							.utc( row?.activated_at )
							.local()
							.format( 'hh:mm A [<br>] D MMM, YYYY' ),
					} }
				/>
			),
		},
		{
			name: __( 'Deactivated At', 'storeengine' ),
			cell: ( row ) => (
				<>
					{ row?.deactivated_at ? (
						<>
							<time
								dateTime={ moment
									.utc( row?.deactivated_at )
									.local()
									.format( 'YYYY-MM-DD HH:mm:ss' ) }
								dangerouslySetInnerHTML={ {
									__html: moment
										.utc( row?.deactivated_at )
										.local()
										.format( 'hh:mm A [<br>] D MMM, YYYY' ),
								} }
							/>
							{ row?.reason && (
								<Tooltip>
									<h4 className="storeengine-title">
										{ sprintf(
											// translators: %s. Uninstallation reason.
											_x(
												'Reason: %s',
												'Uninstallation reason.',
												'storeengine'
											),
											commonReasons[ row?.reason ]
												? commonReasons[ row?.reason ]
												: ucfirst(
														row?.reason
															.replaceAll(
																'-',
																' '
															)
															.replaceAll(
																'_',
																' '
															)
												  )
										) }
									</h4>
									{ row?.message && (
										<p className="storeengine-text">
											{ sprintf(
												// translators: %s. Uninstallation reason details/message.
												__(
													'Message: %s',
													'storeengine'
												),
												row?.message
											) }
										</p>
									) }
								</Tooltip>
							) }
						</>
					) : (
						__( 'N/A', 'storeengine' )
					) }
				</>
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
								label: __( 'Delete', 'storeengine' ),
								icon: (
									<span
										className="storeengine-icon storeengine-icon--trash"
										aria-hidden={ true }
									/>
								),
								onClick: async () =>
									await dispatch(
										deleteInstallationEvent( {
											ID: row?.id,
										} )
									),
							},
						] }
					/>
				</div>
			),
		},
	];

	const searchHandler = ( value ) =>
		handleNavigate( installationEventStatus, urlPage, perPage, value );

	const noDataText =
		installationEvents?.data?.length === 0 && ! searchText
			? __(
					'Please, create events to see the available list here.',
					'storeengine'
			  )
			: __(
					'No matching results found. Please try a different search.',
					'storeengine'
			  );

	return (
		<>
			<ListTable
				key={
					'installationEvents-table-' +
					installationEvents?.data.length
				}
				columns={ columns }
				data={
					installationEvents?.data ? installationEvents?.data : []
				}
				showSubHeader={ true }
				subHeaderComponent={
					<InstallationEventTableSubHeader
						totalItems={
							installationEvents?.totalItems > 0
								? installationEvents?.totalItems
								: 0
						}
						currentSearch={ searchText }
						onSearch={ searchHandler }
					/>
				}
				isRowSelectable={ false }
				showColumnFilter={ true }
				showPagination={ installationEvents?.totalItems >= 10 }
				onChangePage={ handlePageChange }
				onChangeItemsPerPage={ handleItemsPage }
				totalItems={ installationEvents?.totalItems }
				totalRows={ installationEvents?.data?.length }
				dataFetchingStatus={ dataFetchingStatus }
				currentPageNumber={ installationEvents?.page ?? urlPage }
				rowsPerPage={
					installationEvents?.rowsPerPage
						? installationEvents?.rowsPerPage
						: 10
				}
				noDataText={ noDataText }
				suffix="installationEvents"
			/>
		</>
	);
};

export default InstallationEventsTable;
