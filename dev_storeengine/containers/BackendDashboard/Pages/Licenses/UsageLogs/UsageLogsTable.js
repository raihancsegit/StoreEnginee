import React, { useEffect, useState } from 'react';
import ListTable from '@Components/ListTable';
import { useDispatch, useSelector } from 'react-redux';
import Search from '@Components/Search';
import { __, _n, sprintf } from '@wordpress/i18n';
import {
	get_route_path,
	isPrivateIP,
	prepare_admin_route_path,
} from '@Utils/helper';
import { useNavigate, Link } from 'react-router-dom';
import Preloader from '@Components/Loader/Preloader';
import { useLocationQuery } from '@Hooks';
import {
	fetchAllUsageLogs,
	getUsageLog,
} from '@Redux/Slices/usageLogsSlice/usageLogsSlice';
import moment from 'moment';
import ReactModal from '@Components/Modal/ReactModal';
import UsageLogsDetailsTable from './DetailsTable';
import Button from '@Components/Button';

const UsageLogsTableSubHeader = React.memo(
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
								'Usage Log',
								'Usage Logs',
								totalItems,
								'storeengine'
							) }
						</p>
					</div>
				</div>
				<div className="kzui-list-table-sub-header-actions-right">
					<Search
						placeholder={ __( 'Search Logs', 'storeengine' ) }
						onSearchHandler={ onSearch }
						defaultValue={ currentSearch }
					/>
				</div>
			</>
		);
	}
);

const UsageLogsTable = () => {
	const usageLogs = useSelector( ( state ) => state.usageLogs ) || [];
	const [ dataFetchingStatus, setDataFetchingStatus ] = useState(
		! usageLogs?.data?.length
	);
	const [ usageLog, setUsageLog ] = useState( null );

	const dispatch = useDispatch();
	const navigate = useNavigate();

	const location = useLocationQuery();
	const logId = location.getValue( 'log', 0 );
	const searchText = location.getValue( 'search', '' );
	const perPage = location.getValue( 'perPage', 10 );
	const urlPage = Math.max( 1, location.getValue( 'page_no', 1 ) );

	const handleNavigate = (
		page = 1,
		per_page = 10,
		search = '',
		log = 0
	) => {
		const pageOptions = {
			sub_path: 'usage-logs',
			page,
			per_page,
			search,
		};

		if ( log ) {
			pageOptions.log = log;
		}

		navigate(
			prepare_admin_route_path(
				'storeengine-manage-licenses',
				pageOptions
			)
		);
	};

	const handleTableDataFetch = async (
		page = 1,
		itemPerPage = 10,
		searchText = ''
	) => {
		await dispatch(
			fetchAllUsageLogs( {
				page,
				per_page: itemPerPage,
				search: searchText,
			} )
		);
	};

	const previewLog = ( row ) => {
		setUsageLog( row );
		handleNavigate( urlPage, perPage, searchText, row?.id || 0 );
	};

	useEffect( () => {
		( async () => {
			setDataFetchingStatus( true );
			if (
				usageLogs?.data.length <= 1 ||
				perPage !== usageLogs.rowsPerPage ||
				urlPage !== usageLogs.page ||
				searchText !== usageLogs.search
			) {
				await handleTableDataFetch( urlPage ?? 1, perPage, searchText );
			}

			if ( logId ) {
				let singleLog = usageLogs?.data.length
					? usageLogs?.data.find( ( log ) => log.id === logId )
					: null;

				if ( ! singleLog ) {
					singleLog = await dispatch( getUsageLog( logId ) ).then(
						( { payload } ) => payload
					);
				}

				setUsageLog( singleLog );
			} else {
				setUsageLog( null );
			}

			setDataFetchingStatus( false );
		} )();
	}, [ usageLogs?.data, urlPage, logId, perPage, searchText ] );

	const handleItemsPage = async ( itemsPerPage = 10, page = 1 ) => {
		handleNavigate( usageLogs, page, itemsPerPage, searchText );
	};

	const handlePageChange = async ( page = 1, itemPerPage = 10 ) => {
		handleNavigate( usageLogs, page, itemPerPage, searchText );
	};

	/** @member {[{name:string,cell:( row:ProductUsageLog )=>JSX.Element|string}]} columns */
	const columns = [
		// {
		//   name: __( 'ID', 'storeengine' ),
		//   cell: ( row ) => (
		//     <div className="storeengine-table-title" onClick={() => previewLog( row )}>#{row.id}</div>
		//   ),
		// },
		{
			name: __( 'Log Time', 'storeengine' ),
			cell: ( row ) => (
				<time
					className="storeengine-table-title"
					onClick={ () => previewLog( row ) }
					dateTime={ moment
						.utc( row.log_time )
						.local()
						.format( 'YYYY-MM-DD HH:mm:ss' ) }
					dangerouslySetInnerHTML={ {
						__html: moment
							.utc( row.log_time )
							.local()
							.format( 'YYYY-MM-DD[<br/>]HH:mm:ss' ),
					} }
				/>
			),
		},
		// {
		//   name: __( 'Product ID', 'storeengine' ),
		//   cell: ( row ) => (
		//     <div>{row.product_id}</div>
		//   ),
		// },
		// {
		//   name: __( 'Installation ID', 'storeengine' ),
		//   cell: ( row ) => (
		//     <div>{row.install_id}</div>
		//   ),
		// },
		{
			name: __( 'Product', 'storeengine' ),
			cell: ( row ) => (
				<Link
					to={ get_route_path( {
						page: 'storeengine-products',
						id: row.product_id,
						action: 'edit',
					} ) }
					target="_blank"
				>
					{ row.item_slug } – { row.item_version }{ ' ' }
					{ row.sdk_version && (
						<>
							(
							{
								// translators: %s. SDK version.
								sprintf(
									__( 'SDK: %s', 'storeengine' ),
									row.sdk_version
								)
							}
							)
						</>
					) }
				</Link>
			),
		},
		{
			name: __( 'Core', 'storeengine' ),
			cell: ( row ) => (
				<div>
					{ row.core_name } ({ row.core_version })
				</div>
			),
		},
		{
			name: __( 'Server/Runtime', 'storeengine' ),
			cell: ( row ) => (
				<div className="storeengine-flex-column storeengine-flex-gap-2 text-center">
					{ row.server_name ? (
						<div>
							{ row.server_name } ({ row.server_version })
						</div>
					) : null }
					<div>
						{ row.runtime } ({ row.runtime_version })
					</div>
				</div>
			),
		},
		{
			name: __( 'OS', 'storeengine' ),
			cell: ( row ) => (
				<div className="text-center">
					{ ' ' }
					{ row.os_name }
					<br />
					{
						// translators: %s. OS Version
						sprintf( __( 'v%s', 'storeengine' ), row.os_version )
					}{ ' ' }
					({ row.os_arch })
				</div>
			),
		},
		{
			name: __( 'IP Address', 'storeengine' ),
			cell: ( row ) => {
				if ( isPrivateIP( row.ip_address ) ) {
					return row.ip_address;
				}
				return (
					<a
						href={ `https://ipinfo.io/${ row.ip_address }` }
						target="_blank"
						rel="noopener noreferrer"
					>
						{ row.ip_address }
					</a>
				);
			},
		},
		{
			name: __( 'Action', 'storeengine' ),
			cell: ( row ) => (
				<div className="action-cell">
					<Button
						ariaLabel={ __( 'View Details', 'storeengine' ) }
						icon={
							<span
								className="storeengine-icon storeengine-icon--eye"
								aria-hidden={ true }
							/>
						}
						preset="transparent"
						border="gray"
						size="sm"
						suffix="usages-logs-details"
						onClick={ () => previewLog( row ) }
					/>
				</div>
			),
		},
	];

	const searchHandler = ( value ) =>
		handleNavigate( usageLogs, urlPage, perPage, value );

	const noDataText =
		usageLogs?.data?.length === 0 && ! searchText
			? __( 'No log data.', 'storeengine' )
			: __(
					'No matching results found. Please try a different search.',
					'storeengine'
			  );

	return (
		<>
			<ListTable
				key={ 'usage-logs-table-' + usageLogs?.data.length }
				columns={ columns }
				data={ usageLogs?.data ? usageLogs?.data : [] }
				showSubHeader={ true }
				subHeaderComponent={
					<UsageLogsTableSubHeader
						totalItems={
							usageLogs?.totalItems > 0
								? usageLogs?.totalItems
								: 0
						}
						currentSearch={ searchText }
						onSearch={ searchHandler }
					/>
				}
				isRowSelectable={ false }
				showColumnFilter={ true }
				showPagination={ usageLogs?.totalItems >= 10 }
				onChangePage={ handlePageChange }
				onChangeItemsPerPage={ handleItemsPage }
				totalItems={ usageLogs?.totalItems }
				totalRows={ usageLogs?.data?.length }
				dataFetchingStatus={ dataFetchingStatus }
				currentPageNumber={ usageLogs?.page ?? urlPage }
				rowsPerPage={
					usageLogs?.rowsPerPage ? usageLogs?.rowsPerPage : 10
				}
				noDataText={ noDataText }
				suffix="usage-logs"
			/>
			{ usageLog && (
				<ReactModal
					title={ sprintf(
						// translators: %s: Usage log created time.
						__( 'Usages Logs: %s', 'storeengine' ),
						moment
							.utc( usageLog.log_time )
							.local()
							.format( 'YYYY-MM-DD HH:mm:ss' )
					) }
					isOpen={ true }
					onRequestClose={ () => previewLog( null ) }
					size="small"
				>
					<UsageLogsDetailsTable log={ { ...usageLog } } />
				</ReactModal>
			) }
		</>
	);
};

export default UsageLogsTable;
