import React, { useEffect, useState } from 'react';
import ListTable from '@Components/ListTable';
import SnackbarAction from '@Components/SnackbarAction';
import { showNotification } from '@Redux/Slices/notificationSlice/notificationSlice';
import Search from '@Components/Search';
import { useDispatch, useSelector } from 'react-redux';
import Button from '@Components/Button';
import { __ } from '@wordpress/i18n';
import OptionMenu from '@Components/OptionMenu';
import { makeRequest } from '@Utils/helper';
import AttributeTermModal from './AttributeTermModal';
import {
	deleteAttributesTerm,
	getAttributeTerm,
} from '@Redux/Slices/attributesSlice/term';

const TermTable = ( { attributeId } ) => {
	const [ dataFetchingStatus, setDataFetchingStatus ] = useState( false );
	const [ snackbarOption, setSnackbarOption ] = useState( {} );
	const [ confirm, setConfirm ] = useState( false );
	const [ resetSelectedItems, setResetSelectedItems ] = useState( false );
	const [ selectedItems, setSelectedItems ] = useState( [] );
	const dispatch = useDispatch();
	const { terms: data } = useSelector( ( state ) => state.attributes );

	const [ modalOpen, isModalOpen ] = useState( false );
	const [ editSavedValue, setEditSavedValue ] = useState( null );
	const modalOpenHandler = ( params = null ) => {
		if ( params ) {
			setEditSavedValue( params );
			isModalOpen( true );
		}
	};

	useEffect( () => {
		if ( ! attributeId ) {
			return;
		}

		const terms = data?.[ attributeId ];

		if ( ! Array.isArray( terms ) || terms.length <= 1 ) {
			termFetchHandler( attributeId );
		}
	}, [ attributeId, data ] );

	const termFetchHandler = ( id ) => {
		setDataFetchingStatus( true );
		dispatch( getAttributeTerm( id ) ).then( ( { payload: { data } } ) => {
			setDataFetchingStatus( false );
		} );
	};

	const trashAction =
		status === 'trash'
			? [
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
			  ]
			: [];

	const snackbarOptions = [ ...trashAction ];

	const handleReset = () => {
		setSelectedItems( [] );
		setSnackbarOption( {} );
		setResetSelectedItems( true );
		setConfirm( false );
	};

	const snackbarActionHandler = ( option ) => {
		if ( status !== 'trash' && option === 'trash' ) {
			selectedItems.forEach( () => {
				// const ID = item.id ? item.id : item.ID;
				// dispatch(
				// 	updateAttributes( ID, {
				// 		...item,
				// 		status: 'trash',
				// 		order_status: item?.order_status?.raw ?? '',
				// 	} )
				// );
			} );
			handleReset();
		} else if ( option === 'restore' ) {
			selectedItems.forEach( () => {
				// dispatch( restoreAttributes( { ...item, status: 'draft' } ) );
			} );
			handleReset();
		} else {
			selectedItems.forEach( () => {
				dispatch(
					deleteAttributesTerm( {
						attribute_id,
						term_id: item.id ? item.id : item.ID,
					} )
				);
				handleReset();
			} );
		}
	};

	React.useMemo( () => {
		if ( confirm ) {
			snackbarActionHandler( snackbarOption.value );
		} else {
			handleReset();
		}
	}, [ confirm ] );

	const deleteHandler = ( attribute_id, term_id ) => {
		dispatch( deleteAttributesTerm( { attribute_id, term_id } ) );
	};

	const subHeaderComponentMemo = React.useMemo( () => {
		const searchHandler = ( value ) => {
			// setDataFetchingStatus( true );
			// dispatch( fetchAllAttributes( 1, 10, value ) ).then( () => {
			// 	setDataFetchingStatus( false );
			// } );
		};

		return (
			<>
				<div className="kzui-table__sub-header-actions-left">
					<div className="kzui-table-sub-header-tabs">
						<Button
							type="button"
							label={ __( 'Add New Term', 'storeengine' ) }
							preset="blue"
							onClick={ () => {
								isModalOpen( true );
								setEditSavedValue( null );
							} }
							suffix="attribute-add-here"
						/>
					</div>
				</div>
				<div className="kzui-table__sub-header-actions-right">
					{ /* <Search
						placeholder={__('Search Terms', 'storeengine')}
						onSearchHandler={searchHandler}
					/> */ }
				</div>
			</>
		);
	}, [] );

	const columns = [
		{
			name: __( 'Name', 'storeengine' ),
			cell: ( row ) => {
				return (
					<span
						onClick={ () => modalOpenHandler( row ) }
						className="name-cell"
					>
						{ row.name }
					</span>
				);
			},
		},
		{
			name: __( 'Slug', 'storeengine' ),
			cell: ( row ) => {
				return <span>{ row.slug }</span>;
			},
		},
		{
			name: __( 'Description', 'storeengine' ),
			cell: ( row ) => <span>{ row.description }</span>,
		},
		{
			name: __( 'Action', 'storeengine' ),
			cell: ( row ) => (
				<div className="action-cell">
					<OptionMenu
						options={ [
							{
								type: 'button',
								label: __( 'Edit', 'storeengine' ),
								onClick: () => {
									modalOpenHandler( row );
								},
							},
							{
								type: 'button',
								label: __( 'Delete', 'storeengine' ),
								onClick: () => {
									deleteHandler( attributeId, row?.term_id );
								},
							},
						] }
					/>
				</div>
			),
		},
	];

	return (
		<>
			<ListTable
				columns={ columns }
				data={ data[ attributeId ] ?? [] }
				showSubHeader={ true }
				subHeaderComponent={ subHeaderComponentMemo }
				isRowSelectable={ true }
				showColumnFilter={ true }
				getSelectRowValue={ ( selectedRow ) => {
					setSelectedItems( selectedRow );
					setResetSelectedItems( false );
				} }
				showPagination={ false }
				totalItems={ data[ attributeId ]?.length }
				dataFetchingStatus={ dataFetchingStatus }
				resetSelected={ resetSelectedItems }
				suffix="attribute-terms"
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
			{ modalOpen && (
				<AttributeTermModal
					formData={ editSavedValue }
					attributeId={ attributeId }
					modalOpen={ modalOpen }
					openHandler={ isModalOpen }
					termFetchHandler={ termFetchHandler }
				/>
			) }
		</>
	);
};

export default TermTable;
