/* eslint-disable import/no-unresolved  */

import React from 'react';
import ReactModalFormik from '@Components/Modal/ReactModalFormik';
import { __ } from '@wordpress/i18n';
import AttributeTermModalFormInner from './AttributeTermModalFormInner';
import { makeRequest } from '@Utils/helper';
import './styles.scss';
import { useDispatch } from 'react-redux';
import { showNotification } from '@Redux/Slices/notificationSlice/notificationSlice';
import {
	createNewAttributeTerm,
	fetchAllAttributes,
	updateAttributeTerm,
} from '@Redux/Slices/attributesSlice/term';

const AttributeTermModal = ( {
	formData,
	attributeId,
	modalOpen,
	openHandler,
	termFetchHandler,
} ) => {
	const dispatch = useDispatch();
	const resetFormDataHandler = () => {
		openHandler( false );
	};

	const onFormSubmitHandler = async ( values, actions ) => {
		if ( formData?.term_id ) {
			dispatch( updateAttributeTerm( values ) ).then(
				( { payload: data } ) => {
					// termFetchHandler(attributeId);
					// dispatch(fetchAllAttributes({}));
					dispatch(
						showNotification( {
							message: __( 'Term Updated' ),
							isShow: true,
							type: 'success',
						} )
					);
					actions.setSubmitting( false );
					resetFormDataHandler();
				}
			);
		} else {
			await dispatch(
				createNewAttributeTerm( { values, attributeId } )
			).then( () => {
				actions.setSubmitting( false );
				// termFetchHandler(attributeId);
				// dispatch(fetchAllAttributes({}));
				resetFormDataHandler();
			} );
		}
	};

	return (
		<>
			<ReactModalFormik
				title={
					formData?.term_id > 0
						? __( 'Update Term', 'storeengine' )
						: __( 'Create Term', 'storeengine' )
				}
				onRequestClose={ resetFormDataHandler }
				suffix={ 'attribute-terms' }
				isOpen={ modalOpen }
				size="small"
				submitButtonLabel={
					formData?.term_id > 0
						? __( 'Update Term', 'storeengine' )
						: __( 'Add Term', 'storeengine' )
				}
				contentLabel={ 'Term' }
				formik={ {
					enableReinitialize: true,
					initialValues: {
						attribute_id: attributeId,
						name: '',
						slug: '',
						description: '',
						...formData,
					},
					onSubmit: onFormSubmitHandler,
				} }
			>
				<AttributeTermModalFormInner />
			</ReactModalFormik>
		</>
	);
};

export default AttributeTermModal;
