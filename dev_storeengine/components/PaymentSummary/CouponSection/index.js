import React from 'react';
import { useFormikContext } from 'formik';
import Button from '@Components/Button';
import { __ } from '@wordpress/i18n';
import { OrderCurrency } from '..';
import './styles.scss';

const CouponSection = ( {
	handleAddCoupon,
	removeCoupon,
	addCoupon,
	setAddCoupon,
	isVerifying,
} ) => {
	const { values } = useFormikContext();
	return (
		<>
			<div className="storeengine-content-section__payment-summary--details storeengine-flex storeengine-flex-align-center storeengine-flex-justify-between storeengine-m-0">
				{ ( values?.coupons?.length || values?.total_discount > 0 ) && (
					<>
						{ values?.coupons?.length > 0 && (
							<div
								className="storeengine-order-add-coupon storeengine-flex storeengine-flex-gap-4 storeengine-width-full storeengine-m-0 storeengine-mb-0"
								style={ { flexWrap: 'wrap' } }
							>
								{ values?.coupons?.map( ( coupon, key ) => (
									<span key={ key } className="coupon-code">
										{ coupon.code }
										{ values?.is_editable && (
											<span
												onClick={ () =>
													removeCoupon( coupon.id )
												}
												aria-label={ __(
													'Remove Coupon',
													'storeengine'
												) }
												style={ {
													fontSize: '12px',
													top: '-1px',
													position: 'relative',
													cursor: 'pointer',
												} }
											>
												<span
													className="storeengine-icon storeengine-icon--trash"
													aria-hidden={ true }
												/>
											</span>
										) }
									</span>
								) ) }
							</div>
						) }

						<div className="storeengine-content-section__payment--payment-method-box--title storeengine-d-flex">
							<span
								className="storeengine-sub-title-bold"
								style={ { marginInlineEnd: '.25em' } }
							>
								{ __( 'Coupon(s)', 'storeengine' ) }:
							</span>
							<OrderCurrency
								amount={ ( values?.total_discount ?? 0 ) * -1 }
							/>
						</div>
					</>
				) }
			</div>
			{ values?.is_editable && (
				<div className="storeengine-order-add-coupon storeengine-flex storeengine-width-full storeengine-flex-justify-between storeengine-flex-align-center storeengine-m-0 storeengine-mb-4">
					<Button
						label={ __( 'Add Coupon Code', 'storeengine' ) }
						preset="sky-blue"
						onClick={ () => setAddCoupon( ! addCoupon ) }
						suffix="add-coupon-code"
						disabled={ isVerifying }
					/>
					{ addCoupon && (
						<div className="storeengine-flex storeengine-flex-gap-4 storeengine-m-0">
							<input
								type="text"
								placeholder={ __(
									'Add coupon code here',
									'storeengine'
								) }
								name="meta._storeengine_coupon_name"
								className="storeengine-input storeengine-input--add-coupon-code"
								onChange={ handleAddCoupon }
								disabled={ isVerifying }
							/>
							<Button
								ariaLabel={ __(
									'Hide coupon form',
									'storeengine'
								) }
								icon={
									<span
										className="storeengine-icon storeengine-icon--close"
										aria-hidden={ true }
									/>
								}
								onClick={ () => setAddCoupon( ! addCoupon ) }
								preset="transparent"
								border="gray"
								suffix="remove-coupon"
								isDisabled={ isVerifying }
							/>
						</div>
					) }
				</div>
			) }
		</>
	);
};

export default CouponSection;
