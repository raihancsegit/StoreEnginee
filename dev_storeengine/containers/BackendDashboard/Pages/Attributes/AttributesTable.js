import React, { useEffect, useState } from 'react';
import ListTable from '@Components/ListTable';
import SnackbarAction from '@Components/SnackbarAction';
import Search from '@Components/Search';
import { useDispatch, useSelector } from 'react-redux';
import {
	fetchAllAttributes,
	updateCurrentPage,
	updateAttributesItemPerPage,
	deleteAttribute,
} from '@Redux/Slices/attributesSlice/attributesSlice';
import { __ } from '@wordpress/i18n';
import OptionMenu from '@Components/OptionMenu';
import AttributeTerm from './AttributeTerms';
import { useNavigate } from 'react-router-dom';
import { prepare_admin_route_path } from '@Utils/helper';
import Preloader from '@Components/Loader/Preloader';
import { useLocationQuery } from '@Hooks';
import Button from '@Components/Button';

const attributesOrderByOptions = [
	{ value: 'name', label: __( 'Name', 'storeengine' ) },
	{ value: 'custom-ordering', label: __( 'Custom Ordering', 'storeengine' ) },
	{ value: 'numeric-name', label: __( 'Name ( Numeric )', 'storeengine' ) },
	{ value: 'term_id', label: __( 'Term Id', 'storeengine' ) },
];

const AttributesTable = ( { handleAttributesModalEdit } ) => {
	const attributes = useSelector( ( state ) => state.attributes );
	const [ dataFetchingStatus, setDataFetchingStatus ] = useState( false );
	const [ snackbarOption, setSnackbarOption ] = useState( {} );
	const [ confirm, setConfirm ] = useState( false );
	const [ resetSelectedItems, setResetSelectedItems ] = useState( false );
	const [ selectedItems, setSelectedItems ] = useState( [] );
	const dispatch = useDispatch();
	const navigate = useNavigate();
	const location = useLocationQuery();
	const perPage = location.getValue( 'perPage', 10 );
	const searchText = location.getValue( 'search', '' );
	const currentPage = Math.max( 1, location.getValue( 'page_no', 1 ) );
	const [ modalOpen, isModalOpen ] = useState( false );
	const [ data, setData ] = useState( {} );

	const handleAttributeTermModalEdit = ( params = null ) => {
		isModalOpen( true );
		setData( params );
	};

	const handleNavigate = ( page = 1, per_page = 10, search = '' ) => {
		navigate(
			prepare_admin_route_path( 'products', {
				sub_path: 'attributes',
				page,
				per_page,
				search,
			} )
		);
	};

	useEffect( () => {
		handleNavigate( currentPage, perPage, searchText );
	}, [ perPage, currentPage, searchText ] );

	const onRequestClose = () => {
		isModalOpen( false );
	};

	useEffect( () => {
		( async () => {
			if (
				attributes?.data.length <= 1 ||
				perPage !== attributes.rowsPerPage ||
				currentPage !== attributes.page ||
				searchText !== attributes.search
			) {
				await handleTableDataFetch(
					currentPage ?? 1,
					perPage,
					searchText
				);
			}
		} )();
	}, [ currentPage, perPage, searchText ] );

	const handleTableDataFetch = async ( page = 1, perPage = 10, search ) => {
		setDataFetchingStatus( true );
		await dispatch(
			fetchAllAttributes( { search, page, per_page: perPage } )
		);
		setDataFetchingStatus( false );
	};

	const handlePageChange = ( page = 1, perPage = 10 ) => {
		handleNavigate( page, perPage, searchText );
	};

	const handleItemsPage = ( itemsPerPage, page = 1 ) => {
		handleNavigate( page, itemsPerPage, searchText );
	};

	const handleReset = () => {
		setSelectedItems( [] );
		setSnackbarOption( {} );
		setResetSelectedItems( true );
		setConfirm( false );
	};

	const snackbarActionHandler = async () => {
		for ( const item of selectedItems ) {
			await dispatch( deleteAttribute( { ID: item.attribute_id } ) );
		}

		handleReset();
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

	React.useMemo( () => {
		( async () => {
			if ( confirm ) {
				await snackbarActionHandler();
			} else {
				handleReset();
			}
		} )();
	}, [ confirm ] );

	const subHeaderComponentMemo = React.useMemo( () => {
		const searchHandler = async ( value ) => {
			handleNavigate( currentPage, perPage, value );
		};

		return (
			<>
				<div className="kzui-table__sub-header-actions-left"></div>
				<div className="kzui-table__sub-header-actions-right">
					<Search
						placeholder={ __( 'Search Attributes', 'storeengine' ) }
						onSearchHandler={ searchHandler }
						defaultValue={ searchText ?? '' }
					/>
				</div>
			</>
		);
	}, [ searchText ] );

	const columns = [
		{
			name: __( 'Name', 'storeengine' ),
			cell: ( row ) => {
				return (
					<span
						onClick={ () => handleAttributesModalEdit( row ) }
						className="name-cell"
					>
						{ row.attribute_label }
					</span>
				);
			},
		},
		{
			name: __( 'Slug', 'storeengine' ),
			cell: ( row ) => {
				return <span>{ row.attribute_name }</span>;
			},
		},
		{
			name: __( 'OrderBy', 'storeengine' ),
			cell: ( row ) => {
				const currentOrder = attributesOrderByOptions.find(
					( order ) => order.value === row.attribute_orderby
				)?.label;
				return <span>{ currentOrder }</span>;
			},
		},
		{
			name: __( 'Terms', 'storeengine' ),
			cell: ( row ) => {
				return (
					<div className="storeengine-text-center">
						{ row?.attribute_terms
							? row?.attribute_terms
							: __( '_', 'storeengine' ) }
					</div>
				);
			},
		},
		{
			name: __( 'Action', 'storeengine' ),
			cell: ( row ) => (
				<div className="action-cell">
					<Button
						label={ __( 'Set Terms', 'storeengine' ) }
						onClick={ () => {
							handleAttributeTermModalEdit( row );
						} }
						size="sm"
						suffix="manage-term"
						preset="gray"
						border={ 'gray' }
					></Button>
					<OptionMenu
						options={ [
							{
								type: 'button',
								label: __( 'Edit', 'storeengine' ),
								onClick: () => {
									handleAttributesModalEdit( row );
								},
							},
							// {
							// 	type: 'button',
							// 	label: __('Manage Terms', 'storeengine'),
							// 	onClick: () => {
							// 		handleAttributeTermModalEdit(row);
							// 	},
							// },
							{
								type: 'button',
								label: __( 'Delete', 'storeengine' ),
								onClick: () => {
									dispatch(
										deleteAttribute( {
											ID: row.attribute_id,
										} )
									);
								},
							},
						] }
					/>
				</div>
			),
		},
	];

	const noDataText =
		attributes?.data?.length === 0 && ! searchText
			? __(
					'Please, create Attributes to see the available list here.',
					'storeengine'
			  )
			: __(
					'No matching results found. Please try a different search.',
					'storeengine'
			  );

	return (
		<React.Fragment>
			<ListTable
				key={ 'attributes-table-' + attributes?.data.length }
				columns={ columns }
				data={ attributes?.data ?? [] }
				showSubHeader={ true }
				subHeaderComponent={ subHeaderComponentMemo }
				isRowSelectable={ true }
				showColumnFilter={ true }
				getSelectRowValue={ ( selectedRow ) => {
					setSelectedItems( selectedRow );
					setResetSelectedItems( false );
				} }
				showPagination={ attributes?.totalItems >= 10 }
				onChangePage={ handlePageChange }
				noDataText={ noDataText }
				onChangeItemsPerPage={ handleItemsPage }
				totalItems={ attributes?.totalItems }
				dataFetchingStatus={ dataFetchingStatus }
				resetSelected={ resetSelectedItems }
				currentPageNumber={ attributes?.page ?? currentPage }
				rowsPerPage={
					attributes?.rowsPerPage ? attributes?.rowsPerPage : perPage
				}
				suffix="attributes"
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

			<AttributeTerm
				modalOpen={ modalOpen }
				onRequestClose={ onRequestClose }
				data={ data }
			/>
		</React.Fragment>
	);
};

export default AttributesTable;
