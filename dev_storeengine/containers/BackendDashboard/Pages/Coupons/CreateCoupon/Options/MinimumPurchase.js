import React from 'react';
import { __ } from '@wordpress/i18n';
import { Field, useFormikContext } from 'formik';
import Number from '@Components/Formik/Number';

const MinimumPurchase = () => {
	const { values } = useFormikContext();

	return (
		<div
			id="purchaseRequirements"
			className="storeengine-content-section storeengine-content-section__minimum-purchase-requirements"
		>
			<p className="storeengine-heading">
				{ __(
					'Purchase Requirements For Using This Coupon',
					'storeengine'
				) }
			</p>

			{ /* <div className="storeengine-content-section-title">  */ }
			<div className="storeengine-minimum-purchase-requirements__items">
				<div className="storeengine-minimum-purchase-requirements__item">
					<label
						htmlFor="noMinimumPurchase"
						className="storeengine-minimum-purchase-requirements__label"
					>
						<Field
							id="noMinimumPurchase"
							type="radio"
							name="meta._storeengine_coupon_type_of_min_requirement"
							value="none"
						/>
						<span className="storeengine-title">
							{ __( 'No purchase requirements', 'storeengine' ) }
						</span>
					</label>
				</div>

				<div className="storeengine-minimum-purchase-requirements__item">
					<label
						htmlFor="minimumQuantityOfItems"
						className="storeengine-minimum-purchase-requirements__label"
					>
						<Field
							id="minimumQuantityOfItems"
							type="radio"
							name="meta._storeengine_coupon_type_of_min_requirement"
							value="quantity"
						/>
						<span className="storeengine-title">
							{ __( 'Minimum items in quantity', 'storeengine' ) }
						</span>
					</label>

					{ values?.meta
						?._storeengine_coupon_type_of_min_requirement ===
						'quantity' && (
						<div
							className="storeengine-width-full"
							style={ { marginBlock: '-24px' } }
						>
							<Number
								name="meta._storeengine_coupon_min_purchase_quantity"
								readOnly={ false }
								suffix="minimum-purchase-requirements storeengine-mt-6"
							/>
						</div>
					) }
				</div>

				<div className="storeengine-minimum-purchase-requirements__item">
					<label
						htmlFor="minimumAmountSpent"
						className="storeengine-minimum-purchase-requirements__label"
					>
						<Field
							id="minimumAmountSpent"
							type="radio"
							name="meta._storeengine_coupon_type_of_min_requirement"
							value="amount"
						/>
						<span className="storeengine-title">
							{ __( 'Minimum amount spent', 'storeengine' ) }
						</span>
					</label>

					{ values?.meta
						?._storeengine_coupon_type_of_min_requirement ===
						'amount' && (
						<div
							className="storeengine-width-full"
							style={ { marginBlock: '-24px' } }
						>
							<Number
								name="meta._storeengine_coupon_min_purchase_amount"
								readOnly={ false }
								suffix="minimum-purchase-requirements storeengine-mt-6"
								currency={ true }
							/>
						</div>
					) }
				</div>
				{ /* </div> */ }
			</div>
		</div>
	);
};

export default MinimumPurchase;
