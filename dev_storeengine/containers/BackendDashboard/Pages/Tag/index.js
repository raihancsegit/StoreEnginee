/* eslint-disable import/no-unresolved  */
import React, { useState } from 'react';
import {
	createNewTags,
	deleteTag,
	updateTag,
} from '@Redux/Slices/tagsSlice/tagsSlice';
import { showNotification } from '@Redux/Slices/notificationSlice/notificationSlice';
import Button from '@Components/Button';
import CreateTag from './CreateTag';
import ReactModalFormik from '@Components/Modal/ReactModalFormik';
import TagTable from './TagTable';
import TopBar from '@Components/TopBar';
import SubTopBar from '@Components/SubTopBar';
import { __ } from '@wordpress/i18n';
import { useDispatch } from 'react-redux';

import './styles.scss';

const Tag = () => {
	const dispatch = useDispatch();
	const [ editSavedValue, setEditSavedValue ] = useState( {} );
	const [ selectedTermLists, setSelectedTermLists ] = useState( [] );
	const [ isOpen, setIsOpen ] = useState( false );

	const onFormSubmitHandler = ( values, actions ) => {
		actions.setSubmitting( true );
		if ( values.id > 0 ) {
			dispatch( updateTag( values ) ).then( () => {
				dispatch(
					showNotification( {
						message: __( `Tag Updated`, 'storeengine' ),
						isShow: true,
						type: 'success',
					} )
				);
				actions.setSubmitting( false );
				setTimeout( () => {
					setEditSavedValue( {} );
					setIsOpen( false );
				}, 500 );
			} );
		} else {
			dispatch( createNewTags( values ) ).then( ( res ) => {
				setIsOpen( ! isOpen );
				if ( res.success || res.status === 201 ) {
					dispatch(
						showNotification( {
							message: __( `Tag Created`, 'storeengine' ),
							isShow: true,
							type: 'success',
						} )
					);
					actions.setSubmitting( false );
					setTimeout( () => {
						setEditSavedValue( {} );
						setIsOpen( false );
					}, 500 );
				} else {
					actions.setSubmitting( false );
				}
			} );
		}
	};

	const resetFormDataHandler = () => {
		setEditSavedValue( {} );
		setIsOpen( false );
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

	const onClickEditHandler = ( item ) => {
		setEditSavedValue( { ...item } );
		setIsOpen( true );
	};

	const deleteHandler = async ( ID ) => {
		await dispatch( deleteTag( ID ) );
	};

	return (
		<React.Fragment>
			<TopBar title={ __( 'All Products Tag', 'storeengine' ) } />
			<SubTopBar heading={ __( 'Product Tags', 'storeengine' ) }>
				<Button
					type="button"
					onClick={ () => setIsOpen( true ) }
					label={ __( 'Add New Tag', 'storeengine' ) }
				/>
			</SubTopBar>

			<div className="storeengine-page-content storeengine-page-content--tags">
				<TagTable
					values={ selectedTermLists }
					editItemHandler={ onClickEditHandler }
					selectHandler={ onCheckTermItemHandler }
					deleteHandler={ deleteHandler }
				/>
				<ReactModalFormik
					title={
						editSavedValue.id > 0
							? __( 'Update Tag', 'storeengine' )
							: __( 'Add New Tag', 'storeengine' )
					}
					onRequestClose={ resetFormDataHandler }
					suffix="product-tag"
					isOpen={ isOpen }
					size="small"
					submitButtonLabel={
						editSavedValue.id > 0
							? __( 'Update Tag', 'storeengine' )
							: __( 'Add Tag', 'storeengine' )
					}
					contentLabel={ 'tag' }
					formik={ {
						enableReinitialize: true,
						initialValues: {
							id: 0,
							name: '',
							slug: '',
							description: '',
							...editSavedValue,
						},
						onSubmit: onFormSubmitHandler,
					} }
				>
					<CreateTag />
				</ReactModalFormik>
			</div>
		</React.Fragment>
	);
};

export default Tag;
