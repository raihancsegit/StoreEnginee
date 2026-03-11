import React, { useState } from 'react';
import UserForm from '../../EmailForm/UserForm';
import { __ } from '@wordpress/i18n';
import { useFormikContext } from 'formik';
import ReactModal from '@Components/Modal/ReactModal';
import Button from '@Components/Button';
import Checkbox from '@Components/Formik/Checkbox';

const NewUserNotification = () => {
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
					{ __( 'New User Notification', 'storeengine' ) }
				</h4>
				<span className="storeengine-title-sub-title">
					{ __(
						'Send notification mail after placed order from new customer.',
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
					name={ `email.new_user_notification.customer.is_enable` }
					value={ email?.new_user_notification?.customer?.is_enable }
					setFieldValue={ setFieldValue }
					suffix="email-checkbox"
				/>
			</div>
			<ReactModal
				isOpen={ modalOpen }
				onRequestClose={ onRequestClose }
				title={ __( 'New User Notification', 'storeengine' ) }
				suffix="email"
				size="large"
				isSmallAvailable={ false }
			>
				<UserForm
					index={ 'new_user_notification' }
					subIndex={ 'customer' }
					recipients={ false }
					description={ __(
						'Send login credentials to new customer after place order.',
						'storeengine'
					) }
				/>
			</ReactModal>
		</div>
	);
};

export default NewUserNotification;
