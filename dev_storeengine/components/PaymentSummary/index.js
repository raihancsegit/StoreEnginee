import React from 'react';
import { __ } from '@wordpress/i18n';
import PaymentModal from './PaymentModal';
import { useFormikContext } from 'formik';
import Currency from '@Components/Currency';
import FeesSection from './FeesSection';
import CouponSection from './CouponSection';
import TaxesSection from './TaxesSeection';
import ShippingSection from './ShippingSection';
import RefundTotalSection from './RefundTotalSection';
import RefundSection from './RefundSection';
import './styles.scss';

export const OrderCurrency = React.memo( ( { amount, args = {} } ) => {
	const { values } = useFormikContext();
	return (
		<Currency
			value={ amount }
			args={ { currency: values?.currency, ...args } }
		/>
	);
} );

const PaymentSummary = ( {
	removeCoupon,
	handleAddCoupon,
	isVerifying,
	addCoupon,
	setAddCoupon,
	removeOrderItemProduct,
} ) => {
	const { values } = useFormikContext();

	return (
		<>
			{ values?.purchase_items?.length > 0 && (
				<div className="storeengine-content-section">
					<div className="storeengine-content-section__payment-summary__heading">
						<h3 className="storeengine-heading">
							{ __( 'Payment summary', 'storeengine' ) }
						</h3>
					</div>
					<div className="storeengine-content-section__payment-summary">
						<div
							className="storeengine-content-section__payment-summary--details storeengine-flex storeengine-m-0"
							style={ {
								padding: '16px 0',
								borderBottom:
									'1px solid var(--storeengine-border-color)',
								justifyContent: 'space-between',
							} }
						>
							<span className="storeengine-sub-title-bold">
								{ __( 'Subtotal:', 'storeengine' ) }
							</span>
							<span className="storeengine-sub-title-bold">
								<OrderCurrency
									amount={ values?.subtotal_amount ?? 0 }
								/>
							</span>
						</div>
						{ values?.refunds?.length > 0 && <RefundSection /> }
						{ values?.refunds_total !== 0 && (
							<RefundTotalSection />
						) }
						<CouponSection
							handleAddCoupon={ handleAddCoupon }
							removeCoupon={ removeCoupon }
							addCoupon={ addCoupon }
							setAddCoupon={ setAddCoupon }
							isVerifying={ isVerifying }
						/>
						{ values?.fees?.length > 0 && (
							<FeesSection
								removeOrderItemProduct={
									removeOrderItemProduct
								}
							/>
						) }
						{ values.shipping_methods &&
							parseInt( values?.shipping_total ) > 0 && (
								<ShippingSection />
							) }
						{ values?.taxes?.length > 0 && <TaxesSection /> }
						<div className="storeengine-content-section__payment-summary--payment-method-box">
							<div
								className="storeengine-content-section__payment--payment-method-box--title storeengine-flex"
								style={ { justifyContent: 'space-between' } }
							>
								<span>
									{ __( 'Net Payment', 'storeengine' ) }:
								</span>
								<OrderCurrency
									amount={ values?.total_amount ?? 0 }
								/>
							</div>
						</div>
						<PaymentModal />
					</div>
				</div>
			) }
		</>
	);
};

export default PaymentSummary;
