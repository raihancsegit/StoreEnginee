import React, { useState, useEffect } from 'react';
import { __ } from '@wordpress/i18n';
import { Field, useFormikContext } from 'formik';
import ReactModal from '@Components/Modal/ReactModal';
import Button from '@Components/Button';
import { useDispatch, useSelector } from 'react-redux';
import { fetchSettings } from '@Redux/Slices/settingsSlice/settingsSlice';

import './styles.scss';

const PaymentModal = () => {
	const [ openPaymentMethod, setOpenPaymentMethod ] = useState( false );
	const { values, setFieldValue } = useFormikContext();
	const settings = useSelector( ( state ) => state.settings );
	const dispatch = useDispatch();

	useEffect( () => {
		dispatch( fetchSettings() );
	}, [ dispatch ] );

	const handleRadioLabel = ( name, value ) => {
		setFieldValue( 'payment_method_title', name );
		setFieldValue( 'payment_method', value );
	};

	const formatLabel = ( type ) => {
		return type
			.split( '_' )
			.map( ( word ) => word.charAt( 0 ).toUpperCase() + word.slice( 1 ) )
			.join( ' ' );
	};
	const enabledPayments = settings?.data?.payment_gateways
		?.filter( ( payment ) => payment.settings?.is_enabled )
		?.map( ( payment ) => ( {
			...payment,
			label: payment.label,
		} ) );

	return (
		<>
			<div className="storeengine-order-payment_method">
				{ values.payment_method_title && (
					<div className="storeengine-d-flex">
						<div className="storeengine-title">
							{ __( 'Payment Method:', 'storeengine' ) }
						</div>
						<p className="storeengine-m-0">
							{ values.payment_method_title }
						</p>
					</div>
				) }

				{ values?.is_editable && (
					<div className="storeengine-d-flex storeengine-mt-6 storeengine-bt-6">
						<Button
							label={
								values.payment_method === ''
									? __( 'Add Payment Method', 'storeengine' )
									: __(
											'Change Payment Method',
											'storeengine'
									  )
							}
							isDisabled={
								values?.purchase_items?.length !== 0
									? false
									: true
							}
							preset={
								values?.purchase_items?.length !== 0
									? 'sky-blue'
									: 'gray'
							}
							onClick={ () => setOpenPaymentMethod( true ) }
							suffix="payment_method"
						/>
					</div>
				) }
			</div>

			<ReactModal
				title={ __( 'Add Payment Method', 'storeengine' ) }
				isOpen={ openPaymentMethod }
				isEnabledHeader={ true }
				onRequestClose={ () => setOpenPaymentMethod( false ) }
				suffix="add-payment-method"
				size="small"
			>
				{ enabledPayments?.length === 0 ? (
					<div className="storeengine-order-payment-notAvailable">
						<h1>
							{ __(
								'Payment method is not added',
								'storeengine'
							) }
						</h1>
					</div>
				) : (
					<div className="storeengine-order-payment-radio-buttons">
						{ enabledPayments?.map( ( payment, index ) => (
							<label
								key={ index }
								htmlFor={ index }
								className="storeengine-order-payment-radio-buttons--label"
							>
								<Field
									id={ index }
									type="radio"
									name="payment_method"
									checked={
										payment.id === values.payment_method
									}
									className="storeengine-order-payment-radio-buttons--input"
									onChange={ () =>
										handleRadioLabel(
											payment.label,
											payment.id
										)
									}
								/>
								{ payment.label }
							</label>
						) ) }
					</div>
				) }

				<div className="storeengine-react-modal__footer">
					<Button
						type="button"
						onClick={ () => setOpenPaymentMethod( false ) }
						preset="border-blue"
						label={ __( 'Cancel', 'storeengine' ) }
					/>
					<Button
						type="button"
						label={ __( 'Add', 'storeengine' ) }
						onClick={ () => setOpenPaymentMethod( false ) }
					/>
				</div>
			</ReactModal>
		</>
	);
};

export default PaymentModal;
