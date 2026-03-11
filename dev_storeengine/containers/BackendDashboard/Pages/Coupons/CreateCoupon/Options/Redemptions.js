import { __ } from '@wordpress/i18n';
import Number from '@Components/Formik/Number';
import Label from '@Components/Formik/Label';

const Redemptions = () => {
	return (
		<div
			id="coupon-usage-limit"
			className="storeengine-content-section storeengine-content-section__limit"
		>
			<p className="storeengine-heading">
				{ __( 'Coupon Usage Limit', 'storeengine' ) }
			</p>
			<div className="storeengine-tab-content__limit--body">
				<div className="storeengine-mb-6">
					<Label
						htmlFor="meta._storeengine_coupon_customer_usage_limit"
						title={ __( 'Customer Limit', 'storeengine' ) }
						tooltip={ __(
							'Number of times each customer can use this coupon.',
							'storeengine'
						) }
					/>
					<Number
						placeholder={ __( 'Unlimited', 'storeengine' ) }
						name="meta._storeengine_coupon_customer_usage_limit"
						min={ 0 }
						step={ 1 }
					/>
					<span className="storeengine-sub-title-light">
						{ __(
							'Max uses per customer; 0 for unlimited',
							'storeengine'
						) }
					</span>
				</div>
				<Label
					htmlFor="meta._storeengine_coupon_usage_limit"
					title={ __( 'Total Usages Limit', 'storeengine' ) }
					tooltip={ __(
						'Total number of times this coupon can be used.',
						'storeengine'
					) }
				/>
				<Number
					placeholder={ __( 'Unlimited', 'storeengine' ) }
					name="meta._storeengine_coupon_usage_limit"
					min={ 0 }
					step={ 1 }
				/>
				<span className="storeengine-sub-title-light">
					{ __(
						'Max total uses for all customers; 0 for unlimited.',
						'storeengine'
					) }
				</span>
			</div>
		</div>
	);
};

export default Redemptions;
