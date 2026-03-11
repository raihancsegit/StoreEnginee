import React, { memo, useEffect, useMemo, useState } from 'react';
import ListTable from '@Components/ListTable';
import Button from '@Components/Button';
import SnackbarAction from '@Components/SnackbarAction';
import { useDispatch, useSelector } from 'react-redux';
import Search from '@Components/Search';
import { __ } from '@wordpress/i18n';
import StatusOptions from '@Components/StatusOptions';
import { useNavigate } from 'react-router-dom';
import ReactModal from '@Components/Modal/ReactModal';
import { showNotification } from '@Redux/Slices/notificationSlice/notificationSlice';
import {
	copyToClipboard,
	sliceString,
	prepare_admin_route_path,
} from '@Utils/helper';
import Preloader from '@Components/Loader/Preloader';
import Currency from '@Components/Currency';
import Label from '@Components/Formik/Label';
import { useLocationQuery } from '@Hooks';
import {
	fetchAllAffiliates,
	updateAffiliate,
} from '@Redux/Slices/affiliatesSlice/affiliatesSlice';

import './styles.scss';

const AffiliateStatuses = [
	{
		label: __( 'All', 'storeengine' ),
		value: 'all',
	},
	{
		label: __( 'Active', 'storeengine' ),
		value: 'active',
	},
	{
		label: __( 'Inactive', 'storeengine' ),
		value: 'inactive',
	},
	{
		label: __( 'Pending', 'storeengine' ),
		value: 'pending',
	},
];

const AffiliatesTableSubHeader = memo(
	( { onTabChange, onSearch, currentTab, currentSearch } ) => {
		return (
			<>
				<div className="kzui-table__sub-header-actions-left">
					<div className="kzui-table-sub-header-tabs">
						{ AffiliateStatuses.map( ( item, index ) => (
							<a
								role="presentation"
								className={ `tab${
									item.value === currentTab
										? ' is-active'
										: ''
								}` }
								key={ index }
								onClick={ ( e ) => {
									e.preventDefault();
									onTabChange( item.value );
								} }
							>
								{ item.label }
							</a>
						) ) }
					</div>
				</div>
				<div className="kzui-list-table-sub-header-actions-right">
					<Search
						placeholder={ __( 'Search Affiliate', 'storeengine' ) }
						onSearchHandler={ onSearch }
						defaultValue={ currentSearch }
					/>
				</div>
			</>
		);
	}
);

const AffiliatesTable = () => {
	const affiliates = useSelector( ( state ) => state.affiliates );
	const [ snackbarOption, setSnackbarOption ] = useState( {} );
	const [ showDataModal, isShowDataModal ] = useState( {
		isShow: false,
		data: null,
	} );
	const [ confirm, setConfirm ] = useState( false );
	const [ dataFetchingStatus, setDataFetchingStatus ] = useState(
		! affiliates?.data?.length
	);
	const [ resetSelectedItems, setResetSelectedItems ] = useState( false );
	const [ selectedItems, setSelectedItems ] = useState( [] );

	const dispatch = useDispatch();
	const navigate = useNavigate();
	const location = useLocationQuery();

	const statuses = [ 'all', 'active', 'inactive', 'pending' ];
	const affiliatesStatus = location.getValue( 'status', 'all', statuses );
	const perPage = location.getValue( 'perPage', 10 );
	const searchText = location.getValue( 'search', '' );
	const urlPage = Math.max( 1, location.getValue( 'page_no', 1 ) );

	const handleNavigate = (
		status = '',
		page = 1,
		per_page = 10,
		search = ''
	) => {
		navigate(
			prepare_admin_route_path( 'affiliates', {
				status,
				page,
				per_page,
				search,
			} )
		);
	};

	const handleTableDataFetch = async (
		affiliatesStatus = 'all',
		currentPage = 1,
		per_page = 10,
		searchText = ''
	) => {
		await dispatch(
			fetchAllAffiliates( {
				status: affiliatesStatus,
				page: currentPage,
				per_page,
				search: searchText,
			} )
		);
	};

	useEffect( () => {
		( async () => {
			setDataFetchingStatus( true );
			if (
				affiliates?.data.length <= 1 ||
				affiliatesStatus !== affiliates.status ||
				perPage !== affiliates.rowsPerPage ||
				urlPage !== affiliates.page ||
				searchText !== affiliates.search
			) {
				await handleTableDataFetch(
					affiliatesStatus,
					urlPage ?? 1,
					perPage,
					searchText
				);
			}
			setDataFetchingStatus( false );
		} )();
	}, [ affiliatesStatus, urlPage, perPage, searchText ] );

	const handleItemsPerPage = ( itemsPerPage = 10, page = 1 ) => {
		handleNavigate( affiliatesStatus, page, itemsPerPage, searchText );
	};

	const handlePageChange = ( page = 1, itemPerPage = 10 ) => {
		handleNavigate( affiliatesStatus, page, itemPerPage, searchText );
	};

	const handleCopy =
		( data, name = '' ) =>
		() => {
			copyToClipboard( data );
			dispatch(
				showNotification( {
					message: __(
						`${ name } Copied To Clipboard`,
						'storeengine'
					),
					isShow: true,
					type: 'success',
				} )
			);
		};

	const columns = [
		{
			name: __( 'ID', 'storeengine' ),
			suffix: 'title',
			cell: ( row ) => {
				return (
					<div className="storeenging-table-title-wrap">
						<div className="storeengine-table-title">
							<span
								className="storeengine-flex storeengine-flex-align-center storeengine-flex-gap-4"
								role="presentation"
								onClick={ () =>
									isShowDataModal( {
										isShow: true,
										data: row,
									} )
								}
							>
								{ `#${ row?.affiliate_id }` }
								<a
									href={ row.link }
									target="_blank"
									rel="noreferrer"
									className="storeengine-table-title__link"
								>
									<span className="storeengine-icon storeengine-icon--eye"></span>
								</a>
							</span>
						</div>
					</div>
				);
			},
		},
		{
			name: __( 'Referrals', 'storeengine' ),
			suffix: 'title',
			cell: ( row ) => {
				return (
					<div className='storeengine-flex storeengine-flex-gap-8'>
						<span>
							{ sliceString( row?.referral_url ?? '...' ) }
						</span>
						{ row?.referral_url && (
							<Button
								icon={
									<span
										className="storeengine-icon storeengine-icon--duplicate"
										aria-hidden={ true }
									/>
								}
								onClick={ handleCopy(
									row?.referral_url,
									'Referral URL'
								) }
								suffix="referralUrl"
								preset="transparent"
							/>
						) }
					</div>
				);
			},
		},
		{
			name: __( 'Total Clicks', 'storeengine' ),
			cell: ( row ) => {
				return (
					<div className="action-cell">
						<p>{ row?.total_clicks }</p>
					</div>
				);
			},
		},
		{
			name: __( 'Com. Rate', 'storeengine' ),
			cell: ( row ) => {
				return <p>{ row?.commission_rate }%</p>;
			},
		},
		{
			name: __( 'Earnings', 'storeengine' ),
			cell: ( row ) => {
				return <Currency value={ row?.total_commissions || 0 } />;
			},
		},
		{
			name: __( 'Balance', 'storeengine' ),
			cell: ( row ) => {
				return <Currency value={ row?.current_balance || 0 } />;
			},
		},
		{
			name: __( 'Status', 'storeengine' ),
			cell: ( row ) => {
				const statusHandler = ( itemStatus ) => {
					dispatch(
						updateAffiliate( {
							id: row?.affiliate_id,
							status: itemStatus,
						} )
					);
				};
				return (
					<div className="status-cell">
						<StatusOptions
							value={ row?.status }
							options={ {
								items: [
									{
										label: __( 'Active', 'storeengine' ),
										value: 'active',
									},
									{
										label: __( 'Inactive', 'storeengine' ),
										value: 'inactive',
									},
									{
										label: __( 'Pending', 'storeengine' ),
										value: 'pending',
									},
								],
							} }
							onChangeHandler={ statusHandler }
						/>
					</div>
				);
			},
		},
	];

	const publishAction =
		affiliatesStatus !== 'inactive'
			? [
					{
						suffix: 'inactive',
						label: __( 'Inactive', 'storeengine' ),
						onClick: () =>
							setSnackbarOption( {
								value: 'inactive',
								message: __(
									'Are you sure, you want to move these affiliate to inactive!',
									'storeengine'
								),
							} ),
					},
			  ]
			: [];

	const trashAction =
		affiliatesStatus === 'inactive'
			? [
					{
						suffix: 'active',
						label: __( 'Active', 'storeengine' ),
						onClick: () =>
							setSnackbarOption( {
								value: 'active',
								message: __(
									'Are you sure, you want to activate these affiliates?',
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
			if ( affiliatesStatus !== 'inactive' && option === 'inactive' ) {
				await dispatch(
					updateAffiliate( {
						id: item?.affiliate_id,
						status: 'inactive',
					} )
				);
			} else if ( option === 'active' ) {
				await dispatch(
					updateAffiliate( {
						id: item?.affiliate_id,
						status: 'active',
					} )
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

	const noDataText =
		affiliates?.data?.length === 0 && ! searchText
			? __(
					'Please, create Affiliates to see the available list here.',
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
					data={ affiliates?.data ?? [] }
					showSubHeader={ true }
					subHeaderComponent={
						<AffiliatesTableSubHeader
							onSearch={ ( keywords ) => {
								handleNavigate(
									affiliatesStatus,
									urlPage,
									perPage,
									keywords
								);
							} }
							onTabChange={ ( status ) => {
								handleNavigate( status );
							} }
							currentTab={ affiliatesStatus }
							currentSearch={ searchText }
						/>
					}
					isRowSelectable={ true }
					showColumnFilter={ true }
					getSelectRowValue={ ( selectedRow ) => {
						setSelectedItems( selectedRow );
						setResetSelectedItems( false );
					} }
					showPagination={ affiliates?.totalItems >= 10 }
					onChangePage={ handlePageChange }
					onChangeItemsPerPage={ handleItemsPerPage }
					totalItems={ affiliates?.totalItems }
					totalRows={ affiliates?.data?.length }
					dataFetchingStatus={ dataFetchingStatus }
					resetSelected={ resetSelectedItems }
					currentPageNumber={ affiliates?.page }
					rowsPerPage={
						affiliates?.rowsPerPage ? affiliates?.rowsPerPage : 10
					}
					noDataText={ noDataText }
					suffix="affiliate"
				/>
			) }

			{ selectedItems.length > 0 && (
				<SnackbarAction
					actionButtons={ snackbarOptions }
					itemsLength={ selectedItems?.length }
					confirmHandler={ setConfirm }
					isActionSelected={ snackbarOption }
					resetHandler={ handleReset }
				/>
			) }

			{ showDataModal.isShow && (
				<ReactModal
					isOpen={ showDataModal.isShow }
					onRequestClose={ () =>
						isShowDataModal( {
							isShow: false,
							data: null,
						} )
					}
					title={ __( 'Affiliate', 'storeengine' ) }
					suffix="affiliate-user-data"
					size="small"
				>
					<div className="storeengine-affiliate-user storeengine-mb-6">
						<div className="storeengine-affiliate-user__data">
							<Label
								title={ __( 'Display Name', 'storeengine' ) }
							/>
							<div className="storeengine-flex storeengine-flex-gap-8 storeengine-mb-4">
								<input
									className="storeengine-input"
									value={ showDataModal.data?.display_name }
									disabled
								/>
								<Button
									icon={
										<span
											className="storeengine-icon storeengine-icon--duplicate"
											aria-hidden={ true }
										/>
									}
									onClick={ handleCopy(
										showDataModal.data?.display_name ??
											'...',
										' Display Name'
									) }
									suffix="affiliate-modal"
									preset="transparent"
								/>
							</div>
							<Label
								title={ __( 'User Email', 'storeengine' ) }
							/>
							<div className="storeengine-flex storeengine-flex-gap-8 storeengine-mb-4">
								<input
									className="storeengine-input"
									value={ showDataModal.data?.user_email }
									disabled
								/>
								<Button
									icon={
										<span
											className="storeengine-icon storeengine-icon--duplicate"
											aria-hidden={ true }
										/>
									}
									onClick={ handleCopy(
										showDataModal.data?.user_email,
										'User Email'
									) }
									suffix="affiliate-modal"
									preset="transparent"
								/>
							</div>

							<Label
								title={ __( 'Referral Code', 'storeengine' ) }
							/>
							<div className="storeengine-flex storeengine-flex-gap-8">
								<input
									className="storeengine-input"
									value={ showDataModal.data?.referral_code }
									disabled
								/>

								{ showDataModal.data?.referral_code && (
									<Button
										icon={
											<span
												className="storeengine-icon storeengine-icon--duplicate"
												aria-hidden={ true }
											/>
										}
										onClick={ handleCopy(
											showDataModal.data?.referral_code,
											'Referral Code'
										) }
										suffix="affiliate-modal"
										preset="transparent"
									/>
								) }
							</div>
						</div>
					</div>
				</ReactModal>
			) }
		</>
	);
};

export default AffiliatesTable;
