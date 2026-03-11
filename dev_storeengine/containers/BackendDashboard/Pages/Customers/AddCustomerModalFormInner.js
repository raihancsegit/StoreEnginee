import React from 'react';
import { __ } from '@wordpress/i18n';
import Text from '@Components/Formik/Text';
import Password from '@Components/Formik/Password';
import Button from '@Components/Button';
import { useFormikContext } from 'formik';

const AddCustomerModalFormInner = ( { showError } ) => {
	const { setFieldValue } = useFormikContext();

	const generatePassword = () => {
		const length = 12;
		const charset =
			'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()';

		let password = '';

		for ( let i = 0; i < length; i++ ) {
			const randomIndex = Math.floor( Math.random() * charset.length );
			password += charset[ randomIndex ];
		}

		setFieldValue( 'password', password );
	};

	return (
		<>
			<div className="storeengine-d-flex">
				<Text
					title={ __( 'First Name', 'storeengine' ) }
					name={ 'first_name' }
					prefix="create-customer"
					placeholder={ __( 'Enter first name', 'storeengine' ) }
					autocomplete="given-name"
					isRequired={ true }
					error={ showError.first_name ? showError.first_name : '' }
				/>
				<Text
					title={ __( 'Last Name', 'storeengine' ) }
					name={ 'last_name' }
					prefix="create-customer"
					placeholder={ __( 'Enter last name', 'storeengine' ) }
					autocomplete="family-name"
					isRequired={ true }
					error={ showError.last_name ? showError.last_name : '' }
				/>
			</div>

			<Text
				title={ __( 'Email', 'storeengine' ) }
				type="email"
				name="email"
				placeholder={ __( 'Enter email', 'storeengine' ) }
				prefix="create-customer"
				autocomplete="email"
				isRequired={ true }
				error={ showError.email ? showError.email : '' }
			/>

			<div className="storeengine-create-password">
				<Password
					title={ __( 'Password', 'storeengine' ) }
					name="password"
					placeholder={ __( 'Enter password', 'storeengine' ) }
					prefix="create-customer"
					autocomplete="new-password"
					isRequired={ true }
					error={ showError.password ? showError.password : '' }
				/>
				<Button
					label={ __( 'Generate Password', 'storeengine' ) }
					onClick={ generatePassword }
					suffix="generate-password"
					preset="transparent"
				/>
			</div>
		</>
	);
};

export default React.memo( AddCustomerModalFormInner );
