/* eslint-disable import/no-unresolved  */
import React, { useState } from 'react';
import {
	createNewAttribute,
	updateAttribute,
} from '@Redux/Slices/attributesSlice/attributesSlice';
import Button from '@Components/Button';
import ReactModalFormik from '@Components/Modal/ReactModalFormik';
import { __ } from '@wordpress/i18n';
import { useDispatch } from 'react-redux';
import AttributesFormInner from './AttributesFormInner';
import { getAttributesInitialValues } from './helper';
import './styles.scss';

const AttributesModal = ( {
	formData,
	modalOpen,
	isModalOpen,
	setFormData,
} ) => {
	const [ isError, setIsError ] = useState( false );
	const dispatch = useDispatch();
	const resetFormDataHandler = () => {
		isModalOpen( false );
	};

	const onFormSubmitHandler = ( values, actions ) => {
		actions.setSubmitting( true );
		if ( values.attribute_name === '' ) {
			setIsError( true );
		} else if ( formData?.attribute_id ) {
			dispatch( updateAttribute( values ) ).then( () => {
				actions.setSubmitting( false );
				isModalOpen( false );
				setIsError( false );
			} );
		} else {
			dispatch( createNewAttribute( values ) ).then( () => {
				actions.setSubmitting( false );
				isModalOpen( false );
				setIsError( false );
			} );
		}
	};
	return (
		<>
			<ReactModalFormik
				title={
					formData?.attribute_id > 0
						? __( 'Update Attribute', 'storeengine' )
						: __( 'Create Attribute', 'storeengine' )
				}
				onRequestClose={ resetFormDataHandler }
				suffix={ 'term' }
				isOpen={ modalOpen }
				size="small"
				submitButtonLabel={
					formData?.attribute_id > 0
						? __( 'Update Attribute', 'storeengine' )
						: __( 'Add Attribute', 'storeengine' )
				}
				formik={ {
					enableReinitialize: true,
					initialValues: getAttributesInitialValues(
						formData?.attribute_id,
						formData
					),
					onSubmit: onFormSubmitHandler,
				} }
			>
				<AttributesFormInner isError={ isError } />
			</ReactModalFormik>
		</>
	);
};

export default AttributesModal;
