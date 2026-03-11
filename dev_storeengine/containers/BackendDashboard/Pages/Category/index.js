import React, { useState } from 'react';
import {
	createNewCategory,
	deleteCategory,
	updateCategory,
} from '@Redux/Slices/categorySlice/categorySlice';
import Button from '@Components/Button';
import CategoryTable from './CategoryTable';
import CreateCategory from './CreateCategory';
import ReactModalFormik from '@Components/Modal/ReactModalFormik';
import TopBar from '@Components/TopBar';
import SubTopBar from '@Components/SubTopBar';
import { __ } from '@wordpress/i18n';
import { useDispatch } from 'react-redux';
import { showNotification } from '@Redux/Slices/notificationSlice/notificationSlice';

import './styles.scss';

const Category = () => {
	const dispatch = useDispatch();
	const [ editSavedValue, setEditSavedValue ] = useState( {} );
	const [ selectedTermLists, setSelectedTermLists ] = useState( [] );
	const [ isOpen, setIsOpen ] = useState( false );

	const resetFormDataHandler = () => {
		setEditSavedValue( {} );
		setIsOpen( false );
	};

	const onFormSubmitHandler = ( values, actions ) => {
		actions.setSubmitting( true );
		if ( values.id > 0 ) {
			dispatch( updateCategory( values ) ).then( () => {
				dispatch(
					showNotification( {
						message: __( 'Category Updated', 'storeengine' ),
						isShow: true,
						type: 'success',
					} )
				);

				actions.setSubmitting( false );
				setTimeout( () => {
					resetFormDataHandler();
				}, 500 );
			} );
		} else {
			dispatch( createNewCategory( values ) ).then( ( res ) => {
				if ( res.payload.id ) {
					dispatch(
						showNotification( {
							message: __( 'Category Created', 'storeengine' ),
							isShow: true,
							type: 'success',
						} )
					);
					actions.setSubmitting( false );
					setTimeout( () => {
						resetFormDataHandler();
					}, 500 );
				} else {
					actions.setSubmitting( false );
				}
			} );
		}
	};

	const onCheckTermItemHandler = ( status, item ) => {
		if ( status ) {
			setSelectedTermLists( ( prevState ) => [ ...prevState, item.id ] );
		} else {
			setSelectedTermLists( ( prevState ) =>
				prevState.filter(
					( oldICatId ) =>
						parseInt( oldICatId ) !== parseInt( item.id )
				)
			);
		}
	};

	const onClickEditHandler = ( params = null ) => {
		if ( params ) {
			setEditSavedValue( params );
			setIsOpen( true );
		}
		setIsOpen( true );
	};

	const deleteHandler = async ( ID ) => {
		await dispatch( deleteCategory( ID ) );
	};

	return (
		<React.Fragment>
			<TopBar
				title={ __( 'All Products Category', 'storeengine' ) }
				render={ () => <></> }
			/>
			<SubTopBar heading={ __( 'Product Category', 'storeengine' ) }>
				<Button
					type="button"
					onClick={ () => onClickEditHandler() }
					label={ __( 'Add New Category', 'storeengine' ) }
				/>
			</SubTopBar>

			<div className="storeengine-page-content storeengine-page-content--category">
				<CategoryTable
					values={ selectedTermLists }
					editItemHandler={ onClickEditHandler }
					deleteHandler={ deleteHandler }
					//selectHandler={onCheckTermItemHandler}
				/>
				<ReactModalFormik
					title={
						editSavedValue.id > 0
							? __( 'Update Category', 'storeengine' )
							: __( 'Add New Category', 'storeengine' )
					}
					onRequestClose={ resetFormDataHandler }
					suffix="category"
					isOpen={ isOpen }
					contentLabel={ 'Category' }
					size="small"
					submitButtonLabel={
						editSavedValue.id > 0
							? __( 'Update Category', 'storeengine' )
							: __( 'Add Category', 'storeengine' )
					}
					formik={ {
						enableReinitialize: true,
						initialValues: {
							id: 0,
							name: '',
							slug: '',
							parent: 0,
							description: '',
							...editSavedValue,
						},
						onSubmit: onFormSubmitHandler,
					} }
				>
					<CreateCategory />
				</ReactModalFormik>
			</div>
		</React.Fragment>
	);
};

export default Category;
