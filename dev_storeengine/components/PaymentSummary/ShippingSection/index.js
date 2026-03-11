import React from 'react';
import { OrderCurrency } from '..';
import { __ } from '@wordpress/i18n';
import { useFormikContext } from 'formik';

const ShippingSection = () => {
	const { values } = useFormikContext();
	return (
		<div className="storeengine-content-section__payment-summary--details storeengine-flex storeengine-flex-justify-between storeengine-mb-6">
			<span className="storeengine-sub-title-bold">
				{ __( 'Shipping', 'storeengine' ) }
			</span>
			<span className="storeengine-sub-title">
				<OrderCurrency amount={ parseInt( values?.shipping_total ) } />
				{ values?.shipping_methods?.taxable === 'taxable' &&
					parseInt( values?.tax_amount ) > 0 && (
						<span>{ __( '(inc. tax)', 'storeengine' ) }</span>
					) }{ ' ' }
				via { values?.shipping_methods?.name }
			</span>
		</div>
	);
};

export default ShippingSection;
