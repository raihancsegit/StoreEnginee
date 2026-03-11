import React, { useState } from 'react';
import UserForm from '../../EmailForm/UserForm';
import { __ } from '@wordpress/i18n';
import { useFormikContext } from 'formik';
import ReactModal from '@Components/Modal/ReactModal';
import Button from '@Components/Button';
import Checkbox from '@Components/Formik/Checkbox';

const OrderInvoiceCustomer = () => {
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
					{ __( 'Order Invoice Customer', 'storeengine' ) }
				</h4>
				<span className="storeengine-title-sub-title">
					{ __(
						'Sends invoice details to the customer.',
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
					preset="white"
					border="gray"
					suffix="email-template"
					onClick={ () => isModalOpen( true ) }
				/>
				<Checkbox
					name={ `email.order_invoice.customer.is_enable` }
					value={ email?.order_invoice?.customer?.is_enable }
					setFieldValue={ setFieldValue }
					suffix="email-checkbox"
				/>
			</div>
			<ReactModal
				isOpen={ modalOpen }
				onRequestClose={ onRequestClose }
				title={ __( 'Order Invoice Customer', 'storeengine' ) }
				suffix="email"
				size="large"
				isSmallAvailable={ false }
			>
				<UserForm
					index={ 'order_invoice' }
					subIndex={ 'customer' }
					recipients={ false }
					description={ __(
						'Sends invoice details to the customer.',
						'storeengine'
					) }
				/>
			</ReactModal>
		</div>
	);
};

export default OrderInvoiceCustomer;
