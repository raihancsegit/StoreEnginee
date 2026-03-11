import React from 'react';
import { OrderCurrency } from '..';
import { sprintf, __ } from '@wordpress/i18n';
import Button from '@Components/Button';
import { useFormikContext } from 'formik';

const FeesSection = ( { removeOrderItemProduct } ) => {
	const { values } = useFormikContext();
	return (
		<div className="storeengine-content-section__payment-summary--details storeengine-flex storeengine-flex-justify-between">
			<span className="storeengine-sub-title-bold">
				{ __( 'Fees(s)', 'storeengine' ) }
			</span>
			<div
				className="storeengine-flex storeengine-content-section__payment-summary--fees"
				style={ {
					flexDirection: 'column',
					marginBlock: '1em',
					gap: '.25em',
				} }
			>
				{ values?.fees?.map( ( fee, key ) => (
					<div
						key={ key }
						className="storeengine-flex storeengine-content-section__payment-summary--fee storeengine-m-0"
						style={ { gap: '.25em' } }
					>
						{ values?.is_editable && (
							<Button
								ariaLabel={ sprintf(
									// translators: %s: Fee name.
									__( 'Remove %s (fee)', 'storeengine' ),
									fee?.name
								) }
								preset="transparent"
								suffix="remove-fee storeengine-m-0 storeengine-p-0"
								onClick={ () =>
									removeOrderItemProduct( fee?.id )
								}
								icon={
									<span
										className="storeengine-icon storeengine-icon--trash"
										aria-hidden={ true }
									/>
								}
							/>
						) }

						<span>{ fee?.name }:</span>
						<OrderCurrency amount={ fee?.amount } />
					</div>
				) ) }
			</div>
		</div>
	);
};

export default FeesSection;
