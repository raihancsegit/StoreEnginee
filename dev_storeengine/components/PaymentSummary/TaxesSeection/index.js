import React from 'react';
import { OrderCurrency } from '..';
import { __ } from '@wordpress/i18n';
import { useFormikContext } from 'formik';

const TaxesSection = () => {
	const { values } = useFormikContext();
	return (
		<div
			className="storeengine-content-section__payment-summary--details storeengine-flex"
			style={ { justifyContent: 'space-between' } }
		>
			<span className="storeengine-sub-title-bold">
				{ __( 'Tax(s)', 'storeengine' ) }
			</span>
			<div
				className="storeengine-flex storeengine-content-section__payment-summary--taxs"
				style={ {
					flexDirection: 'column',
					marginBlock: '1em',
					gap: '.25em',
				} }
			>
				{ values?.taxes?.map( ( tax ) => (
					<div
						key={ tax?.code }
						className="storeengine-flex storeengine-content-section__payment-summary--tax storeengine-m-0"
						style={ { gap: '.25em' } }
					>
						<span>{ tax?.label }:</span>
						<OrderCurrency amount={ tax?.amount } />
					</div>
				) ) }
			</div>
		</div>
	);
};

export default TaxesSection;
