import React, { useEffect, useMemo, useState } from 'react';
import ListTable from '@Components/ListTable';
import { useDispatch, useSelector } from 'react-redux';
import Search from '@Components/Search';
import { __, sprintf } from '@wordpress/i18n';
import OptionMenu from '@Components/OptionMenu';
import { formatNumberShorthand, prepare_admin_route_path } from '@Utils/helper';
import { useNavigate } from 'react-router-dom';
import Preloader from '@Components/Loader/Preloader';
import { useLocationQuery } from '@Hooks';
import moment from 'moment';
import {
	fetchAllDeploymentVersions,
	updateDeploymentVersion,
	deleteDeploymentVersion,
} from '@Redux/Slices/deploymentVersionsSlice/deploymentVersionsSlice';
import StatusOptions from '@Components/StatusOptions';
import { showNotification } from '@Redux/Slices/notificationSlice/notificationSlice';

const DeploymentVersionTableSubHeader = React.memo(
	( { onSearch, currentSearch } ) => {
		return (
			<>
				<div className="kzui-table__sub-header-actions-left">
					<div className="storeengine-flex">
						<h2>{ __( 'Manage Versions', 'storeengine' ) }</h2>
					</div>
				</div>
				<div className="kzui-list-table-sub-header-actions-right">
					<Search
						placeholder={ __( 'Search Version', 'storeengine' ) }
						onSearchHandler={ onSearch }
						defaultValue={ currentSearch }
					/>
				</div>
			</>
		);
	}
);

const version_statuses = [
	{
		label: __( 'Unreleased', 'storeengine' ),
		value: 'unreleased',
	},
	{
		label: __( 'Released', 'storeengine' ),
		value: 'released',
	},
	{
		label: __( 'Beta Released', 'storeengine' ),
		value: 'beta-released',
	},
];

const VersionsTable = ( { deployment_id } ) => {
	/** @member {DeploymentVersionStore}*/
	const deploymentVersions = useSelector(
		( state ) => state.deploymentVersions
	);
	const [ dataFetchingStatus, setDataFetchingStatus ] = useState(
		! deploymentVersions?.data?.length
	);

	const dispatch = useDispatch();
	const navigate = useNavigate();
	const location = useLocationQuery();

	const deploymentVersionStatus = location.getValue( 'status', 'all' );
	const searchText = location.getValue( 'search', '' );
	const perPage = location.getValue( 'perPage', 10 );
	const urlPage = Math.max( 1, location.getValue( 'page_no', 1 ) );
	const currentDeploymentId = location.getValue( 'id' );

	const handleNavigate = (
		status = 'all',
		page = 1,
		per_page = 10,
		search = ''
	) => {
		navigate(
			prepare_admin_route_path( 'storeengine-deployments', {
				path: 'versions',
				id: deployment_id,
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
			fetchAllDeploymentVersions( {
				deployment: deployment_id,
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
				deployment_id !== currentDeploymentId ||
				deploymentVersions?.data.length <= 1 ||
				deploymentVersionStatus !== deploymentVersions.status ||
				perPage !== deploymentVersions.rowsPerPage ||
				urlPage !== deploymentVersions.page ||
				searchText !== deploymentVersions.search
			) {
				await handleTableDataFetch(
					deploymentVersionStatus,
					urlPage ?? 1,
					perPage,
					searchText
				);
			}
			setDataFetchingStatus( false );
		} )();
	}, [
		deploymentVersionStatus,
		urlPage,
		perPage,
		searchText,
		currentDeploymentId,
	] );

	const handleItemsPage = async ( itemsPerPage = 10, page = 1 ) => {
		handleNavigate(
			deploymentVersionStatus,
			page,
			itemsPerPage,
			searchText
		);
	};

	const handlePageChange = async ( page = 1, itemPerPage = 10 ) => {
		handleNavigate(
			deploymentVersionStatus,
			page,
			itemPerPage,
			searchText
		);
	};

	/** @type {{ name: string, cell: (row: DeploymentVersion) => JSX.Element | string }[]} */
	const columns = [
		{
			name: __( 'ID', 'storeengine' ),
			cell: ( row ) => (
				<div className="storeengine-table-title">{ row.id }</div>
			),
		},
		{
			name: __( 'Release Status', 'storeengine' ),
			cell: ( row ) => (
				<div className="status-cell">
					<StatusOptions
						value={ row?.status }
						isDisabled={ 'trash' === row?.status }
						options={ { items: version_statuses } }
						onChangeHandler={ async ( itemStatus ) => {
							await dispatch(
								updateDeploymentVersion( {
									ID: row.id,
									formData: { ...row, status: itemStatus },
								} )
							);

							const notice = {
								message: '',
								isShow: true,
								type: 'success',
							};

							if ( 'released' === itemStatus ) {
								notice.message = sprintf(
									// translators: %s: Version number (e.g. 1.2.5).
									__(
										'Version %s was successfully released.',
										'storeengine'
									),
									row.version
								);
							} else if ( 'unreleased' === itemStatus ) {
								notice.message = sprintf(
									// translators: %s: Version number (e.g. 1.2.5).
									__(
										'Version %s was successfully set as pending release.',
										'storeengine'
									),
									row.version
								);
							} else if ( 'beta-released' === itemStatus ) {
								notice.message = sprintf(
									// translators: %s: Version number (e.g. 1.2.5).
									__(
										'Version %s was successfully set as a beta release.',
										'storeengine'
									),
									row.version
								);
							} else {
								notice.message = sprintf(
									// translators: %1$s: Version number (e.g. 1.2.5), %2$s: status.
									__(
										'Version %1$s was successfully set as %2$s.',
										'storeengine'
									),
									row.version,
									itemStatus
								);
							}

							dispatch( showNotification( notice ) );
						} }
					/>
				</div>
			),
		},
		{
			name: __( 'Version', 'storeengine' ),
			cell: ( row ) => <div>{ row.version }</div>,
		},
		{
			name: __( 'SDK Version', 'storeengine' ),
			cell: ( row ) => (
				<div className="">
					{ row.sdk_version
						? row.sdk_version
						: __( 'N/A', 'storeengine' ) }
				</div>
			),
		},
		// {
		// 	name: __( 'Product', 'storeengine' ),
		// 	cell: ( row ) => (
		//     <>
		//       { row.deployment_id && row.product_name ? (
		//         <Link
		//           to={ get_route_path( {
		//             page: 'storeengine-products',
		//             id: row.deployment_id,
		//             action: 'edit',
		//           } ) }
		//         >
		//           { row.product_name }
		//         </Link>
		//       ) : __( 'N/A', 'storeengine' ) }
		//     </>
		//   ),
		// },
		{
			name: __( 'Free', 'storeengine' ),
			cell: ( row ) =>
				row.dl_free &&
				row.free_name && <a href={ row.dl_free }>{ row.free_name }</a>,
		},
		{
			name: __( 'Pro', 'storeengine' ),
			cell: ( row ) => {
				return (
					<>
						{ row?.info?.deployment_version ? (
							row.dl_pro &&
							row.pro_name && (
								<a href={ row.dl_pro }>{ row.pro_name }</a>
							)
						) : (
							<a href={ row.dl_link }>{ row.file_name }</a>
						) }
					</>
				);
			},
		},
		{
			name: __( 'Requires', 'storeengine' ),
			cell: ( row ) => row?.info?.package_info?.RequiresWP || '–',
		},
		{
			name: __( 'Tested Upto', 'storeengine' ),
			cell: ( row ) => row?.info?.package_info?.TestedUpTo || '–',
		},
		{
			name: __( 'Min PHP version', 'storeengine' ),
			cell: ( row ) => row?.info?.package_info?.RequiresPHP || '–',
		},
		{
			name: __( 'Downloaded', 'storeengine' ),
			cell: ( row ) => formatNumberShorthand( row.download_count ),
		},
		{
			name: __( 'Deployed at', 'storeengine' ),
			cell: ( row ) => (
				<div className="">
					{ row?.deployed_at ? (
						<time
							dateTime={ moment
								.utc( row.deployed_at )
								.local()
								.format( 'YYYY-MM-DD HH:mm:ss' ) }
						>
							{ moment
								.utc( row.deployed_at )
								.local()
								.format( 'MMM DD, YYYY' ) }
							<br />
							{ moment
								.utc( row.deployed_at )
								.local()
								.format( 'hh:mm A' ) }
						</time>
					) : (
						__( 'N/A', 'storeengine' )
					) }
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
										deleteDeploymentVersion( {
											ID: row.id,
											deployment_id: row.deployment_id,
										} )
									),
							},
						] }
					/>
				</div>
			),
		},
	];

	const searchHandler = ( value ) => {
		handleNavigate( deploymentVersionStatus, urlPage, perPage, value );
	};

	const noDataText =
		deploymentVersions?.data?.length === 0 && ! searchText
			? __(
					'Please, add versions to see the available list here.',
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
					data={
						deploymentVersions?.data ? deploymentVersions?.data : []
					}
					showSubHeader={ true }
					subHeaderComponent={
						<DeploymentVersionTableSubHeader
							currentSearch={ searchText }
							onSearch={ searchHandler }
						/>
					}
					isRowSelectable={ false }
					showColumnFilter={ true }
					showPagination={ deploymentVersions?.totalItems >= 10 }
					onChangePage={ handlePageChange }
					onChangeItemsPerPage={ handleItemsPage }
					totalItems={ deploymentVersions?.totalItems }
					totalRows={ deploymentVersions?.data?.length }
					dataFetchingStatus={ dataFetchingStatus }
					currentPageNumber={ deploymentVersions?.page ?? urlPage }
					rowsPerPage={
						deploymentVersions?.rowsPerPage
							? deploymentVersions?.rowsPerPage
							: 10
					}
					noDataText={ noDataText }
					suffix="deployment-versions"
				/>
			) }
		</>
	);
};

export default VersionsTable;
