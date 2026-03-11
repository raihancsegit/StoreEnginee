import React, { useState, useEffect } from 'react';
import { sprintf, __ } from '@wordpress/i18n';
import TopBar from '@Components/TopBar';
import CustomerFormInner from './CustomerFormInner';
import { Formik } from 'formik';
import { getCustomerInitialValues } from '../helper';
import { showNotification } from '@Redux/Slices/notificationSlice/notificationSlice';
import {
	getCustomer,
	updateCustomer,
} from '@Redux/Slices/customersSlice/customersSLice';
import { useDispatch, useSelector } from 'react-redux';
import Button from '@Components/Button';
import Preloader from '@Components/Loader/Preloader';

const validateAddress = ( address, type = 'billing' ) => {
	const typeLabel =
		'billing' === type
			? __( 'Billing', 'storeengine' )
			: __( 'Shipping', 'storeengine' );
	if ( ! address.first_name ) {
		// translators: %s: Address type (Billing/Shipping).
		throw new Error(
			sprintf( __( '%s first name is required.' ), typeLabel )
		);
	}
	if ( ! address.last_name ) {
		// translators: %s: Address type (Billing/Shipping).
		throw new Error(
			sprintf( __( '%s last name is required.' ), typeLabel )
		);
	}
	if ( 'billing' === type ) {
		if ( ! address.email ) {
			throw new Error( __( 'Billing email is required.' ) );
		}
	}
	if ( ! address.country ) {
		// translators: %s: Address type (Billing/Shipping).
		throw new Error(
			sprintf( __( '%s region/country is required.' ), typeLabel )
		);
	}
	if ( ! address.address_1 ) {
		// translators: %s: Address type (Billing/Shipping).
		throw new Error(
			sprintf( __( '%s street address required.' ), typeLabel )
		);
	}
	if ( ! address.city ) {
		// translators: %s: Address type (Billing/Shipping).
		throw new Error(
			sprintf( __( '%s town/city is required.' ), typeLabel )
		);
	}
	if ( ! address.state ) {
		// translators: %s: Address type (Billing/Shipping).
		throw new Error(
			sprintf( __( '%s state/province is required.' ), typeLabel )
		);
	}
};

const EditCustomer = ( { ID } ) => {
	const customers = useSelector( ( state ) => state.customers );
	const dispatch = useDispatch();
	const [ loading, setLoading ] = useState( true );

	useEffect( () => {
		if (
			( ! customers?.data.length ||
				! customers.data.find( ( item ) => item.id === ID ) ) &&
			ID
		) {
			dispatch( getCustomer( ID ) ).then( () => {
				setLoading( false );
			} );
		} else {
			setLoading( false );
		}
	}, [ ID ] );

	const onSubmitHandler = async ( values, actions ) => {
		actions.setSubmitting( true );
		if ( values.first_name === '' ) {
			actions.setSubmitting( false );
			dispatch(
				showNotification( {
					message: __( 'Customer Name Missing', 'storeengine' ),
					isShow: true,
					type: 'error',
				} )
			);
			return;
		}
		try {
			validateAddress( values?.billing_address || {}, 'billing' );
			validateAddress( values?.shipping_address || {}, 'shipping' );
		} catch ( error ) {
			actions.setSubmitting( false );
			dispatch(
				showNotification( {
					message: error,
					isShow: true,
					type: 'error',
				} )
			);
			return;
		}
		if ( ID ) {
			await dispatch( updateCustomer( { ID, formData: values } ) );
			actions.setValues( { ...values } );
			actions.setSubmitting( false );
			dispatch(
				showNotification( {
					message: __(
						'Update Customer Details Successfully',
						'storeengine'
					),
					isShow: true,
					type: 'success',
				} )
			);
		}
	};

	const formLabel = ID
		? __( 'Update Customer', 'storeengine' )
		: __( 'Create Customer', 'storeengine' );

	return (
		<>
			{ loading ? (
				<Preloader />
			) : (
				<Formik
					enableReinitialize={ true }
					initialValues={ getCustomerInitialValues(
						ID,
						customers.data
					) }
					onSubmit={ onSubmitHandler }
				>
					{ ( { submitForm, isSubmitting, dirty } ) => {
						return (
							<>
								<TopBar
									title={ formLabel }
									render={ () => (
										<Button
											type="submit"
											label={ formLabel }
											preset="blue"
											onClick={ submitForm }
											isLoading={ isSubmitting }
											isDisabled={ ! dirty }
										/>
									) }
								/>
								<CustomerFormInner />
							</>
						);
					} }
				</Formik>
			) }
		</>
	);
};

export default EditCustomer;
