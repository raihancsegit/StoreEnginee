import React, { useState } from 'react';
import UserForm from '../../EmailForm/UserForm';
import { __ } from '@wordpress/i18n';
import { useFormikContext } from 'formik';
import ReactModal from '@Components/Modal/ReactModal';
import Button from '@Components/Button';
import Checkbox from '@Components/Formik/Checkbox';

const AbandonedCheckoutFirst = () => {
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
					{ __( 'Abandoned Cart Recovery #1', 'storeengine' ) }
				</h4>
				<span className="storeengine-title-sub-title">
					{ __(
						'First email sent when a checkout is abandoned.',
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
					name={ `email.abandoned_cart_first.customer.is_enable` }
					value={ email?.abandoned_cart_first?.customer?.is_enable }
					setFieldValue={ setFieldValue }
					suffix="email-checkbox"
				/>
			</div>
			<ReactModal
				isOpen={ modalOpen }
				onRequestClose={ onRequestClose }
				title={ __( 'Abandoned Cart Recovery #1', 'storeengine' ) }
				suffix="email"
				size="large"
				isSmallAvailable={ false }
			>
				<UserForm
					index={ 'abandoned_cart_first' }
					subIndex={ 'customer' }
					recipients={ false }
					description={ __(
						'First email sent when a checkout is abandoned.',
						'storeengine'
					) }
				/>
			</ReactModal>
		</div>
	);
};

export default AbandonedCheckoutFirst;
