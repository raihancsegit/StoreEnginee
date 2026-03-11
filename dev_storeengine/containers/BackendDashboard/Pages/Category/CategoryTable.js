import React, { useEffect, useState } from 'react';

import SnackbarAction from '@Components/BulkAction/SnackbarAction';
import ListTable from '@Components/ListTable';
import Preloader from '@Components/Loader/Preloader';
import PropTypes from 'prop-types';
import Search from '@Components/Search';
import { __, sprintf } from '@wordpress/i18n';
import { sliceString, prepare_admin_route_path } from '@Utils/helper';
import OptionMenu from '@Components/OptionMenu';
import { useDispatch, useSelector } from 'react-redux';
import {
	fetchAllCategories,
	updateItemPerPage,
	updateCurrentPage,
} from '@Redux/Slices/categorySlice/categorySlice';
import { useNavigate } from 'react-router-dom';
import { useLocationQuery } from '@Hooks';

const propTypes = {
	editItemHandler: PropTypes.func,
	deleteHandler: PropTypes.func,
};

export default function CategoryTable( { editItemHandler, deleteHandler } ) {
	const [ dataFetchingStatus, setDataFetchingStatus ] = useState( false );
	const categories = useSelector( ( state ) => state.categories );
	const [ selectedItems, setSelectedItems ] = useState( [] );
	const [ snackbarOption, setSnackbarOption ] = useState( {} );
	const [ confirm, setConfirm ] = useState( false );
	const [ resetSelectedItems, setResetSelectedItems ] = useState( false );

	const dispatch = useDispatch();
	const navigate = useNavigate();
	const location = useLocationQuery();
	const categoryStatus = location.getValue( 'status', 'all' );
	const perPage = location.getValue(
		'perPage',
		categories?.itemPerPage || 10
	);
	const searchText = location.getValue( 'search', '' );
	const currentPage = Math.max( 1, location.getValue( 'page_no', 1 ) );

	const [ status, setStatus ] = useState( categoryStatus );

	const handleNavigate = ( page = 1, per_page = 10, search = '' ) => {
		navigate(
			prepare_admin_route_path( 'products', {
				sub_path: 'category',
				page,
				per_page,
				search,
			} )
		);
	};

	const handleTableDataFetch = async ( page = 1, perPage = 10 ) => {
		setDataFetchingStatus( true );
		await dispatch(
			fetchAllCategories( { page, perPage, search: searchText } )
		);
		setDataFetchingStatus( false );
	};

	const publishAction = [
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
	];

	const snackbarOptions = [ ...publishAction ];

	useEffect( () => {
		( async () => {
			if (
				! categories?.data ||
				( categories?.data && categories?.data?.length <= 1 )
			) {
				await handleTableDataFetch();
			}
		} )();
	}, [] );

	useEffect( () => {
		handleNavigate( currentPage, perPage, searchText );
	}, [ currentPage, perPage, searchText ] );

	const handleReset = () => {
		setSelectedItems( [] );
		setSnackbarOption( {} );
		setResetSelectedItems( true );
		setConfirm( false );
	};

	const snackbarActionHandler = async () => {
		for ( const item of selectedItems ) {
			await deleteHandler( item?.id );
		}

		handleReset();
	};

	const handlePageChange = async ( page = 1, perPage = 10 ) => {
		dispatch( updateCurrentPage( page ) );
		await handleTableDataFetch( page, perPage );
	};

	const handleItemsPage = async ( itemsPerPage, page = 1 ) => {
		dispatch( updateItemPerPage( itemsPerPage ) );
		await handleTableDataFetch( page, itemsPerPage );
		handleNavigate( page, itemsPerPage, searchText );
	};

	React.useMemo( () => {
		if ( confirm ) {
			snackbarActionHandler( snackbarOption.value );
		} else {
			handleReset();
		}
	}, [ confirm ] );

	const categoryDeleteHandler = ( item ) => {
		// eslint-disable-next-line
		if (
			window.confirm(
				__(
					'Are you sure you want to permanently delete selected course categories?',
					'storeengine'
				)
			)
		) {
			deleteHandler( item.id );
		}
	};

	const columns = [
		{
			name: __( 'Name', 'storeengine' ),
			suffix: 'title',
			cell: ( row ) => (
				<div>
					<div className="storeengine-table-title">
						<div
							onClick={ () => editItemHandler( row ) }
							role="presentation"
						>
							<p>{ sliceString( row.name ) }</p>
						</div>
						<a
							href={ row.link }
							target="_blank"
							rel="noreferrer"
							className="storeengine-table-title__link"
						>
							<span className="storeengine-icon storeengine-icon--eye"></span>
						</a>
					</div>
					<div className="storeengine-table-sub-title">
						<div className="storeengine-table-sub-title__item">
							{
								// translators: %d. Object ID.
								sprintf( __( 'ID: %d', 'storeengine' ), row.id )
							}
						</div>
					</div>
				</div>
			),
		},
		{
			name: __( 'Slug', 'storeengine' ),
			cell: ( row ) => <span>{ row.slug }</span>,
		},
		{
			name: __( 'Description', 'storeengine' ),
			cell: ( row ) => (
				<span>
					{ row?.description !== ''
						? sliceString( row.description, 30 )
						: '-' }
				</span>
			),
		},
		{
			name: __( 'Count', 'storeengine' ),
			cell: ( row ) => <span>{ row.count }</span>,
		},
		{
			name: __( 'Parent', 'storeengine' ),
			cell: ( row ) => {
				const parentCat =
					categories.data &&
					categories.data?.filter(
						( item ) =>
							parseInt( item.id ) === parseInt( row.parent )
					);
				if ( parentCat?.length ) {
					return <span>{ parentCat[ 0 ]?.name }</span>;
				}
				return '-';
			},
		},
		{
			name: __( 'Action', 'storeengine' ),
			cell: ( row ) => (
				<div className="storeengine-table-item-control">
					<OptionMenu
						options={ [
							{
								type: 'button',
								label: __( 'Edit', 'storeengine' ),
								icon: (
									<span
										className="storeengine-icon storeengine-icon--edit"
										aria-hidden={ true }
									/>
								),
								onClick: () => editItemHandler( row ),
							},
							{
								type: 'link',
								label: __( 'View', 'storeengine' ),
								hasBorder: true,
								icon: (
									<span
										className="storeengine-icon storeengine-icon--eye"
										aria-hidden={ true }
									/>
								),
								link: row.link,
								target: '_blank',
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
								onClick: () => categoryDeleteHandler( row ),
							},
						] }
					/>
				</div>
			),
		},
	];

	const noDataText =
		categories?.data?.length === 0 && ! searchText
			? __(
					'Please, create Categories to see the available list here.',
					'storeengine'
			  )
			: __(
					'No matching results found. Please try a different search.',
					'storeengine'
			  );

	const subHeaderComponentMemo = React.useMemo( () => {
		const searchHandler = async ( value ) => {
			setDataFetchingStatus( true );
			await dispatch(
				fetchAllCategories( {
					status: 'all',
					page: 1,
					perPage,
					search: value,
				} )
			);
			setDataFetchingStatus( false );
			handleNavigate( 1, perPage, value );
		};

		return (
			<>
				<div className="kzui-table__sub-header-actions-left"></div>
				<div className="kzui-list-table-sub-header-actions-right">
					<Search
						placeholder={ __( 'Search Category' ) }
						onSearchHandler={ searchHandler }
						defaultValue={ searchText }
					/>
					<div className="kzui-list-table-sub-header-actions-right--border" />
				</div>
			</>
		);
	}, [ status, searchText ] );

	const data = categories?.data;

	return (
		<>
			{ dataFetchingStatus ? (
				<Preloader />
			) : (
				<ListTable
					columns={ columns }
					data={ data ?? false }
					showSubHeader={ true }
					subHeaderComponent={ subHeaderComponentMemo }
					isRowSelectable={ true }
					showColumnFilter={ true }
					getSelectRowValue={ ( selectedRow ) => {
						setSelectedItems( selectedRow );
						setResetSelectedItems( false );
					} }
					noDataText={ noDataText }
					showPagination={ categories?.totalItems >= 10 }
					onChangePage={ handlePageChange }
					onChangeItemsPerPage={ handleItemsPage }
					totalItems={ categories?.totalItems }
					totalRows={ categories?.data?.length }
					dataFetchingStatus={ dataFetchingStatus }
					resetSelected={ resetSelectedItems }
					currentPageNumber={ categories?.currentPage }
					rowsPerPage={
						categories?.rowsPerPage
							? categories?.rowsPerPage
							: perPage
					}
					suffix="product-category"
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
		</>
	);
}

CategoryTable.propTypes = propTypes;
