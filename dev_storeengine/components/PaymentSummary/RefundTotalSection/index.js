import React from 'react';
import { OrderCurrency } from '..';
import { __ } from '@wordpress/i18n';
import { useFormikContext } from 'formik';

const RefundTotalSection = () => {
	const { values } = useFormikContext();
	return (
		<div
			className="storeengine-content-section__payment-summary--details"
			style={ {
				padding: '16px 0',
				borderBottom: '1px solid var(--storeengine-border-color)',
			} }
		>
			<div className="storeengine-content-section__payment--payment-method-box--title storeengine-flex storeengine-flex-justify-between">
				<span className="storeengine-sub-title-bold">
					{ __( 'Total Refunded:', 'storeengine' ) }
				</span>
				<span className="storeengine-sub-title-bold">
					<OrderCurrency amount={ values?.refunds_total ?? 0 } />
				</span>
			</div>
		</div>
	);
};

export default RefundTotalSection;
