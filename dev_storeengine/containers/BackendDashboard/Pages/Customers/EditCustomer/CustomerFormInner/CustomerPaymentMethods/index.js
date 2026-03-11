import React from 'react';
import { __ } from '@wordpress/i18n';

const CustomerPaymentMethods = () => {
	return (
		<div className="storeengine-content-section">
			<p className="storeengine-heading">
				{ __( 'Payment Methods', 'storeengine' ) }
			</p>
			<span>{ __( 'Not Found', 'storeengine' ) }</span>
		</div>
	);
};

export default CustomerPaymentMethods;
