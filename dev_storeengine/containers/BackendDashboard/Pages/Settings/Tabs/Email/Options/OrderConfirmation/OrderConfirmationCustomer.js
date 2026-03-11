import React, { useState } from 'react';
import UserForm from '../../EmailForm/UserForm';
import { __ } from '@wordpress/i18n';
import { useFormikContext } from 'formik';
import ReactModal from '@Components/Modal/ReactModal';
import Button from '@Components/Button';
import Checkbox from '@Components/Formik/Checkbox';

const OrderConfirmationCustomer = () => {
	const { values, setFieldValue } = useFormikContext();
	const { email } = values;
	const [ modalOpen, isModalOpen ] = useState( false );

	const onRequestClose = () => {
		isModalOpen( false );
	};

	return (
		<div className="storeengine-settings-email-template">
			<div className="storeengine-title-subtitle">
				<h4 className="storeengine-title">
					{ __( 'Order Confirmation Customer', 'storeengine' ) }
				</h4>
				<span className="storeengine-sub-title">
					{ __(
						'Informs customer their order has been confirmed.',
						'storeengine'
					) }
				</span>
			</div>
			<div className="storeengine-settings-email-template__body">
				<Button
					label={ __( 'Edit Template', 'storeengine' ) }
					icon={
						<span className="storeengine-icon storeengine-icon--edit-two"></span>
					}
					onClick={ () => isModalOpen( true ) }
					preset="white"
					border="gray"
					suffix="email-template"
				/>
				<Checkbox
					name={ `email.order_confirmation.customer.is_enable` }
					value={ email?.order_confirmation?.customer?.is_enable }
					setFieldValue={ setFieldValue }
					suffix="email-checkbox"
				/>
			</div>
			<ReactModal
				isOpen={ modalOpen }
				onRequestClose={ onRequestClose }
				title={ __( 'Order Confirmation Customer', 'storeengine' ) }
				suffix="email"
				size="large"
				isSmallAvailable={ false }
			>
				<UserForm
					index={ 'order_confirmation' }
					subIndex={ 'customer' }
					recipients={ false }
					description={ __(
						'Informs customer their order has been confirmed.',
						'storeengine'
					) }
				/>
			</ReactModal>
		</div>
	);
};

export default OrderConfirmationCustomer;
