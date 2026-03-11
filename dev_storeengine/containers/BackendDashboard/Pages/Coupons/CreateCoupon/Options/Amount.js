import React from 'react';
import { Field, useFormikContext } from 'formik';
import { __ } from '@wordpress/i18n';
import Number from '@Components/Formik/Number';

const couponTypes = [
	{
		label: __( 'Free Shipping (Coming soon)', 'storeengine' ),
		value: 'freeShipping',
	},
	{
		label: __( 'Percentage', 'storeengine' ),
		value: 'percentage',
	},
	{
		label: __( 'Fixed Amount', 'storeengine' ),
		value: 'fixedAmount',
	},
];

const Amount = () => {
	const { values } = useFormikContext();

	return (
		<div
			id="amount"
			className="storeengine-content-section storeengine-content-section__amount"
		>
			<p className="storeengine-heading">
				{ __( 'To Use Coupon For', 'storeengine' ) }
			</p>

			<div className="storeengine-tab-content__amount--body">
				{ couponTypes.map( ( type, index ) => {
					return (
						<div
							key={ index }
							className="storeengine-coupon-radio-buttons"
						>
							<label
								htmlFor={ `meta._storeengine_coupon_type-${ index }` }
								className="storeengine-pointer storeengine-flex  storeengine-flex-gap-8  storeengine-flex-align-center  storeengine-flex-justify-between"
							>
								<span className="storeengine-title">
									{ type.label }
								</span>

								<Field
									id={ `meta._storeengine_coupon_type-${ index }` }
									type="radio"
									name="meta._storeengine_coupon_type"
									value={ type.value }
									className="storeengine-coupon-create-radio-buttons--input"
									disabled={ type.value === 'freeShipping' }
								/>
							</label>

							{ values?.meta._storeengine_coupon_type ===
								type.value && (
								<div className="storeengine-coupon-amount-type storeengine-mt-4">
									{ type.value === 'percentage' ? (
										<Number
											title={ __(
												'Discount Percentage',
												'storeengine'
											) }
											name="meta._storeengine_coupon_amount"
											readOnly={ false }
											percentage={ true }
										/>
									) : (
										type.value === 'fixedAmount' && (
											<Number
												title={ __(
													'Discount Amount',
													'storeengine'
												) }
												name="meta._storeengine_coupon_amount"
												readOnly={ false }
												currency={ true }
											/>
										)
									) }
								</div>
							) }
						</div>
					);
				} ) }
			</div>
		</div>
	);
};

export default Amount;
