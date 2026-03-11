import { __ } from '@wordpress/i18n';
import React, { useState, useEffect, useCallback } from 'react';
import ReactModalFormik from '@Components/Modal/ReactModalFormik';
import Text from '@Components/Formik/Text';
import Button from '@Components/Button';
import { useFormikContext } from 'formik';
import {
	createNewCustomer,
	fetchAllCustomers,
} from '@Redux/Slices/customersSlice/customersSLice';
import { showNotification } from '@Redux/Slices/notificationSlice/notificationSlice';
import OptionMenu from '@Components/OptionMenu';
import { useSelector, useDispatch } from 'react-redux';
import Select from 'react-select';
import { route_path } from '@Utils/helper';
import { useNavigate } from 'react-router-dom';
import { handleRemoveBillingAddressAction } from '../helper';
import CustomersSelect from '@Components/CustomersSelect';
import  Gravatar from '@Components/Gravatar';
import debounce from 'just-debounce-it';

import './../../styles.scss';

const Customer = () => {
	const [ openCustomerModal, setOpenCustomerModal ] = useState( false );
	const [ loading, setLoading ] = useState( false );
	const customers = useSelector( ( state ) => state.customers.data );
	const [ selectedCustomer, setSelectedCustomer ] = useState( false );
	const [ customerOptions, setCustomerOptions ] = useState( [] );
	const { values, setFieldValue, dirty } = useFormikContext();
	const dispatch = useDispatch();
	const navigate = useNavigate();

	const fetchCustomerAndPrepareData = () => {
		setLoading( true );
		dispatch( fetchAllCustomers( {} ) ).then( ( { payload: data } ) => {
			const customerData = data?.data.map( ( item ) => {
				return {
					label: item.email,
					value: item.id,
				};
			} );
			setCustomerOptions( customerData );
			setLoading( false );
		} );
	};

	useEffect( () => {
		if ( ! customers.length ) {
			fetchCustomerAndPrepareData();
		} else {
			const customerData = customers.map( ( item ) => {
				return {
					label: item.email,
					value: item.id,
				};
			} );
			setCustomerOptions( customerData );
		}
	}, [ values ] );

	const handleAddNewCustomer = async ( formValues, actions ) => {
		actions.setSubmitting( true );
		if ( formValues.first_name === '' || formValues.last_name === '' ) {
			actions.setSubmitting( false );
			dispatch(
				showNotification( {
					message: __( 'Name Missing', 'storeengine' ),
					isShow: true,
					type: 'error',
				} )
			);
			return;
		} else if ( formValues.email === '' ) {
			actions.setSubmitting( false );
			dispatch(
				showNotification( {
					message: __( 'Email Missing', 'storeengine' ),
					isShow: true,
					type: 'error',
				} )
			);
			return;
		}
		await dispatch( createNewCustomer( formValues ) ).then(
			( { payload: data } ) => {
				if ( data.id ) {
					fetchCustomerAndPrepareData();
					setFieldValue( 'billing_email', data.user_email );
					setFieldValue( 'customer_id', data.id );
					setFieldValue(
						'billing_address.first_name',
						data.first_name
					);
					setFieldValue(
						'billing_address.last_name',
						data.last_name
					);
					setSelectedCustomer( {
						id: data.id,
						...formValues,
					} );
				}
				onRequestClose();
				actions.setSubmitting( false );
			}
		);

		setOpenCustomerModal( false );
	};

	const onRequestClose = () => {
		setOpenCustomerModal( false );
	};

	const handleRemoveAction = () => {
		setFieldValue( 'billing_email', '' );
		setFieldValue( 'customer_id', '' );
		handleRemoveBillingAddressAction( setFieldValue );
		setSelectedCustomer( false );
	};

	const handleViewAction = () => {
		if ( dirty ) {
			dispatch(
				showNotification( {
					message: __(
						'Please Save the customer before proceeding.',
						'storeengine'
					),
					isShow: true,
					type: 'warning',
				} )
			);
			return;
		}
		navigate(
			`${ route_path }admin.php?page=storeengine-customers&id=${ values.customer_id }&action=edit`
		);
	};

	const handelSelectCustomer = ( option ) => {
		const { first_name, last_name, email, id } =
			values?.billing_address || {};
		if ( customers?.length ) {
			customers.map( ( customer ) => {
				const { billing_address } = customer;
				if ( parseInt( customer.id ) === parseInt( option.value ) ) {
					setFieldValue( 'customer_id', customer.id );
					setFieldValue( 'billing_email', customer.email );
					if ( ! id && ! first_name && ! last_name && ! email ) {
						setFieldValue( 'billing_address', {
							...values.billing_address,
							...billing_address,
							// first_name: customer.first_name,
							// last_name: customer.last_name,
						} );
					}
					setSelectedCustomer( customer );
				}
			} );
		}
	};

	useEffect( () => {
		const filteredCustomer =
			customers &&
			customers.find(
				( customer ) =>
					parseInt( customer.id ) === parseInt( values.customer_id )
			);
		const { first_name, last_name, email, id } =
			values?.billing_address || {};
		if ( filteredCustomer ) {
			const { billing_address } = filteredCustomer;
			setFieldValue( 'customer_id', filteredCustomer.id );
			setFieldValue( 'customer_name', first_name + ' ' + last_name );
			setFieldValue( 'customer_email', filteredCustomer.email );
			setFieldValue( 'billing_email', filteredCustomer.email );
			if ( ! id && ! first_name && ! last_name && ! email ) {
				setFieldValue( 'billing_address', {
					...values.orer_billing_address,
					...billing_address,
					first_name: filteredCustomer.first_name,
					last_name: filteredCustomer.last_name,
				} );
			}
			setSelectedCustomer( filteredCustomer );
		}
	}, [ customers, values.customer_id ] );

	return (
		<>
			{ ! selectedCustomer ? (
				<div className="storeengine-content-section">
					<h3 className="storeengine-heading">
						{ __( 'Customer', 'storeengine' ) }
					</h3>
					<div className="storeengine-content-section__customer">
						<CustomersSelect
							value={values.customer_id}
							label={__('Select Customer', 'storeengine')}
							isRequired
							onChange={(option) => handelSelectCustomer(option) }
						/>

						<Button
							suffix="add-new-customer"
							preset="transparent"
							icon={
								<span className="storeengine-icon storeengine-icon--add" />
							}
							label={ __( 'Create New Customer', 'storeengine' ) }
							onClick={ () => setOpenCustomerModal( true ) }
						/>

						<ReactModalFormik
							title={ __( 'Add Customer', 'storeengine' ) }
							isOpen={ openCustomerModal }
							isEnabledHeader={ true }
							onRequestClose={ onRequestClose }
							suffix="create-customer"
							submitButtonLabel={ __(
								'Add Customer',
								'storeengine'
							) }
							size="small"
							formik={ {
								enableReinitialize: true,
								initialValues: {
									first_name: '',
									last_name: '',
									password: '',
									email: '',
								},
								onSubmit: handleAddNewCustomer,
							} }
						>
							<div className="storeengine-d-flex storeengine-flex-gap-16">
								<Text
									title={ __( 'First Name', 'storeengine' ) }
									name={ 'first_name' }
									placeholder={ 'John' }
								/>
								<Text
									title={ __( 'Last Name', 'storeengine' ) }
									name={ 'last_name' }
									placeholder={ 'Doe' }
								/>
							</div>

							<div className="storeengine-d-flex storeengine-flex-gap-16">
								<Text
									title={ __( 'Email', 'storeengine' ) }
									name={ 'email' }
									placeholder={ 'johndoe@kodzen.com' }
									prefix="create-customer"
								/>
								<Text
									title={ __( 'Password', 'storeengine' ) }
									name={ 'password' }
									prefix="create-customer"
									type="password"
								/>
							</div>

							{ /* <div className="storeengine-react-modal__footer">
								<Button
									type="button"
									onClick={ () =>
										setOpenCustomerModal( false )
									}
									preset="transparent"
									label={__('Cancel', 'storeengine')}
									suffix="createCustomerCancel"
								/>
								<Button
									type="submit"
									label={ __( 'Submit', 'storeengine' ) }
									onClick={ () =>
										handleAddNewCustomer( false )
									}
								/>
							</div> */ }
						</ReactModalFormik>
					</div>
				</div>
			) : (
				<div className="storeengine-content-section">
					<div className="storeengine-content-section-heading">
						<h3 className="storeengine-content-section--title">
							{ __( 'Customer', 'storeengine' ) }
						</h3>
						<OptionMenu
							options={ [
								{
									type: 'button',
									label: __( 'View', 'storeengine' ),
									icon: (
										<span className="storeengine-icon storeengine-icon--eye" />
									),
									onClick: handleViewAction,
								},
								{
									type: 'button',
									label: __( 'Remove', 'storeengine' ),
									icon: (
										<span className="storeengine-icon storeengine-icon--trash" />
									),
									onClick: handleRemoveAction,
								},
							] }
						/>
					</div>

					<div 
						className="storeengine-flex-row storeengine-flex-gap-4 storeengine-flex-align-center"
					>
						<Gravatar
							hash={selectedCustomer?.email_hash}
							size={30}
							alt={selectedCustomer?.name}
							style={{ borderRadius: '50%' }}
							/>
						<div>
						<p className="storeengine-title">
							{selectedCustomer.name}
						</p>
						<p className="storeengine-sub-title-light">
							{values?.customer_email || selectedCustomer.email}
						</p>
						</div>
					</div>
				</div>
			) }
		</>
	);
};

export default Customer;
