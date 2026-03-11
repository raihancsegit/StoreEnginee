import React from 'react';
import { __ } from '@wordpress/i18n';
import { useFormikContext } from 'formik';
import Tooltip from '@Components/Tooltip';

import './styles.scss';

const UpdateSubscriptionsPaymentMethod = () => {
	const { values } = useFormikContext();
	return (
		<div className="storeengine-content-section">
			<p className="storeengine-heading">
				{ ' ' }
				{ __( 'Payment Methods', 'storeengine' ) }
			</p>
			<span>
				{ values?.payment_method_title }
				{ values?.payment_method_title && (
					<Tooltip children={ values.payment_method } />
				) }
				{ /* <span className='storeengine-icon storeengine-icon--edit'></span> */ }
			</span>
		</div>
	);
};

export default UpdateSubscriptionsPaymentMethod;
