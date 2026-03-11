import React, { useState } from 'react';
import { __ } from '@wordpress/i18n';
import { createNewCustomer } from '@Redux/Slices/customersSlice/customersSLice';
import { useDispatch } from 'react-redux';
import { showNotification } from '@Redux/Slices/notificationSlice/notificationSlice';
import ReactModalFormik from '@Components/Modal/ReactModalFormik';
import CreateCusModalFormInner from '../CreateCusModalFormInner';

import '../styles.scss';

const CreateCustomerModal = () => {
	const [ openCustomerModal, setOpenCustomerModal ] = useState( false );
	const dispatch = useDispatch();

	const onSubmitHandler = ( values, actions ) => {
		actions.setSubmitting( true );
		const errors = [];
		if ( values.first_name === '' ) {
			errors.push( {
				code: 'first_name',
				message: __( 'First name is required', 'storeengine' ),
			} );
		}
		if ( values.last_name === '' ) {
			errors.push( {
				code: 'last_name',
				message: __( 'Last name is required', 'storeengine' ),
			} );
		}
		if ( values.email === '' ) {
			errors.push( {
				code: 'email',
				message: __( 'Email is required', 'storeengine' ),
			} );
		}
		if ( values.password === '' ) {
			errors.push( {
				code: 'password',
				message: __( 'Password is required', 'storeengine' ),
			} );
			//setShowError({ error: true, message: __('Password field is required', 'storeengine'), field_type: 'password' })
		}
		if ( errors.length > 0 ) {
			actions.setSubmitting( false );
			dispatch(
				showNotification( {
					message: errors,
					isShow: true,
					type: 'error',
				} )
			);
			return;
		}
		dispatch( createNewCustomer( values ) ).then( () => {
			onRequestClose();
			actions.setSubmitting( false );
		} );
	};

	const onRequestClose = () => {
		setOpenCustomerModal( false );
	};

	return (
		<>
			<ReactModalFormik
				title={ __( 'Add Customer', 'storeengine' ) }
				isOpen={ openCustomerModal }
				onRequestClose={ onRequestClose }
				suffix="create-customer"
				submitButtonLabel={ __( 'Add Customer', 'storeengine' ) }
				size="small"
				formik={ {
					enableReinitialize: true,
					initialValues: {
						first_name: '',
						last_name: '',
						password: '',
						email: '',
					},
					onSubmit: onSubmitHandler,
				} }
			>
				<CreateCusModalFormInner />
			</ReactModalFormik>
		</>
	);
};

export default CreateCustomerModal;
