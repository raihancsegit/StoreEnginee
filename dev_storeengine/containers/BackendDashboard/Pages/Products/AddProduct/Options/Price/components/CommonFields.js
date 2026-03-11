import React from 'react';
import { __ } from '@wordpress/i18n';
import Number from '@Components/Formik/Number';
import { useFormikContext } from 'formik';

const CommonFields = ( { isSingle = false } ) => {
	const { submitForm } = useFormikContext();

	return (
		<div className="storeengine-flex storeengine-flex-gap-8">
			<Number
				title={ __( 'Price', 'storeengine' ) }
				name="price"
				prefix="price"
				currency
				onBlur={ () => isSingle && submitForm() }
			/>
			<Number
				title={ __( 'Compare Price', 'storeengine' ) }
				name="compare_price"
				prefix="price-comparison"
				currency
				onBlur={ () => isSingle && submitForm() }
			/>
		</div>
	);
};

export default CommonFields;
