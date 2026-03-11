import React from 'react';
import { __ } from '@wordpress/i18n';
import Checkbox from '@Components/Formik/Checkbox';
import Number from '@Components/Formik/Number';
import { useFormikContext } from 'formik';

const LicenseOptions = ( { priceProps, isSingle = false } ) => {
	const { submitForm } = useFormikContext();
	return (
		<>
			<Checkbox
				title={ __( 'Custom license activation limit', 'storeengine' ) }
				subtitle={ __(
					'The maximum number of unique activations allowed per license key for this price.',
					'storeengine'
				) }
				name="enable_license_activation_limit"
				direction={ true }
				onBlur={ () => isSingle && submitForm() }
				suffix={isSingle && " storeengine-mb-0"}
			/>

			{ priceProps.values?.enable_license_activation_limit && (
				<Number
					title={ __( 'License activation limit', 'storeengine' ) }
					name="license_activation_limit"
					suffix="license_activation_limit"
					min={ 0 }
					step={ 1 }
					onBlur={ () => isSingle && submitForm() }
				/>
			) }
		</>
	);
};

export default LicenseOptions;
