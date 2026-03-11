import React, { useState } from 'react';
import UserForm from '../../EmailForm/UserForm';
import { __ } from '@wordpress/i18n';
import Button from '@Components/Button';
import ReactModal from '@Components/Modal/ReactModal';
import { useFormikContext } from 'formik';
import Checkbox from '@Components/Formik/Checkbox';

const OrderConfirmationAdmin = () => {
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
					{ __( 'Order Confirmation Admin', 'storeengine' ) }
				</h4>
				<span className="storeengine-sub-title">
					{ __(
						'Notifies admin upon order confirmation approval.',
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
					onClick={ () => isModalOpen( ! modalOpen ) }
					preset="white"
					border="gray"
					suffix="email-template"
				/>

				<Checkbox
					name={ `email.order_confirmation.admin.is_enable` }
					value={ email?.order_confirmation?.admin?.is_enable }
					setFieldValue={ setFieldValue }
					suffix="email-checkbox"
				/>
			</div>
			<ReactModal
				isOpen={ modalOpen }
				onRequestClose={ onRequestClose }
				title={ __( 'Order Confirmation Admin', 'storeengine' ) }
				suffix="email"
				size="large"
				isSmallAvailable={ false }
			>
				<UserForm
					index={ 'order_confirmation' }
					subIndex={ 'admin' }
					recipients={ false }
					description={ __(
						'Notifies admin upon order confirmation approval.',
						'storeengine'
					) }
				/>
			</ReactModal>
		</div>
	);
};

export default OrderConfirmationAdmin;
