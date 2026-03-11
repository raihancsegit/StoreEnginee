import React, { useState } from 'react';
import Button from '@Components/Button';
import TopBar from '@Components/TopBar';
import { __ } from '@wordpress/i18n';
import CustomersTable from './CustomersTable';
import SubTopBar from '@Components/SubTopBar';
import GetHelp from '@Components/GetHelp';
import { createNewCustomer } from '@Redux/Slices/customersSlice/customersSLice';
import { useDispatch, useSelector } from 'react-redux';
import { showNotification } from '@Redux/Slices/notificationSlice/notificationSlice';
import ReactModalFormik from '@Components/Modal/ReactModalFormik';
import AddCustomerModalFormInner from './AddCustomerModalFormInner';
import { route_path } from '@Utils/helper';
import { useNavigate } from 'react-router-dom';

import './styles.scss';

const Customers = () => {
	const [ openCustomerModal, setOpenCustomerModal ] = useState( false );
	const [ showError, setShowError ] = React.useState( {
		first_name: null,
		last_name: null,
		email: null,
		password: null,
	} );
	const customers = useSelector( ( state ) => state.customers );
	const navigate = useNavigate();
	const dispatch = useDispatch();

	const validateEmail = ( email ) => {
		// Test for the minimum length the email can be.
		if ( email.length < 6 ) {
			return __( 'Email address is too short.', 'storeengine' );
		}

		const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

		if ( ! emailRegex.test( email ) ) {
			return __( 'Enter a valid email.', 'storeengine' );
		}

		if (
			customers?.data.find( ( customer ) => customer?.email === email )
		) {
			return __(
				'This email is already exists! Please enter a different email.',
				'storeengine'
			);
		}

		return null;
	};

	const onSubmitHandler = async ( values, actions ) => {
		actions.setSubmitting( true );

		const errors = {
			first_name: null,
			last_name: null,
			email: null,
			password: null,
		};

		if ( ! values.email ) {
			errors.email = __( 'Email field is required', 'storeengine' );
		} else {
			const emailError = validateEmail( values.email );
			if ( emailError ) {
				errors.email = emailError;
			}
		}

		if ( values.first_name === '' ) {
			errors.first_name = __( 'First name is required', 'storeengine' );
		}

		if ( values.last_name === '' ) {
			errors.last_name = __( 'Last name is required', 'storeengine' );
		}

		if ( values.password === '' ) {
			errors.password = __( 'Password is required', 'storeengine' );
		}

		const errorCount = Object.values( errors ).filter( ( e ) => e ).length;
		if ( errorCount ) {
			actions.setSubmitting( false );
			setShowError( errors );
			dispatch(
				showNotification( {
					message:
						errorCount === 1
							? __( 'Missing required field.' )
							: __( 'Missing required fields.' ),
					isSHow: true,
					type: 'error',
				} )
			);
			return;
		}

		try {
			const {
				payload: { id },
			} = await dispatch( createNewCustomer( values ) );

			onRequestClose();
			dispatch(
				showNotification( {
					message: __( 'Customer created.', 'storeengine' ),
					isShow: true,
					type: 'success',
				} )
			);
			navigate(
				`${ route_path }/admin.php?page=storeengine-customers&id=${ id }&action=edit`
			);
		} catch ( e ) {
			dispatch(
				showNotification( { message: e, isShow: true, type: 'error' } )
			);
		}

		setShowError( {
			first_name: null,
			last_name: null,
			email: null,
			password: null,
		} );
		actions.setSubmitting( false );
	};

	const onRequestClose = () => {
		setOpenCustomerModal( false );
	};

	return (
		<>
			<TopBar
				title={ __( 'All Customers', 'storeengine' ) }
				render={ () => <GetHelp filterText={ [ 'customers' ] } /> }
			/>

			<SubTopBar heading={ __( 'Customers List', 'storeengine' ) }>
				<Button
					label={ __( 'Add Customer', 'storeengine' ) }
					onClick={ () => setOpenCustomerModal( true ) }
					suffix="add-customer"
				/>

				<ReactModalFormik
					title={ __( 'Add Customer', 'storeengine' ) }
					isOpen={ openCustomerModal }
					onRequestClose={ onRequestClose }
					suffix="create-customer"
					submitButtonLabel={ __( 'Add Customer', 'storeengine' ) }
					size="small"
					isLargeAvailable={ false }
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
					<AddCustomerModalFormInner
						showError={ showError }
						setShowError={ setShowError }
					/>
				</ReactModalFormik>
			</SubTopBar>

			<div className="storeengine-page-content">
				<CustomersTable />
			</div>
		</>
	);
};

export default Customers;
