import React from 'react';
import PostSelect from '@Components/PostSelect';
import { __ } from '@wordpress/i18n';
import { getAddonActiveStatus } from '@Utils/helper';
import { useSelector } from 'react-redux';

import './styles.scss';

const Pages = () => {
	const allAddons = useSelector( ( state ) => state.addons );

	return (
		<div className="storeengine-tab-content">
			<div className="storeengine-tab-content--section">
				<h2 className="storeengine-heading">
					{ __( 'Pages', 'storeengine' ) }
				</h2>

				<PostSelect
					title={ __( 'Cart Page', 'storeengine' ) }
					name="cart_page"
					postType="page"
				/>

				<PostSelect
					title={ __( 'Checkout Page', 'storeengine' ) }
					name="checkout_page"
					postType="page"
				/>

				<PostSelect
					title={ __( 'Thankyou Page', 'storeengine' ) }
					name="thankyou_page"
					postType="page"
				/>

				<PostSelect
					title={ __( 'Dashboard Page', 'storeengine' ) }
					name="dashboard_page"
					postType="page"
				/>

				{ getAddonActiveStatus( allAddons, 'affiliate' ) && (
					<PostSelect
						title={ __(
							'Affiliate Registration Page',
							'storeengine'
						) }
						name="affiliate_registration_page"
						postType="page"
					/>
				) }

				{ getAddonActiveStatus( allAddons, 'membership' ) && (
					<PostSelect
						title={ __( 'Membership Pricing Page', 'storeengine' ) }
						name="membership_pricing_page"
						postType="page"
					/>
				) }
			</div>
		</div>
	);
};

export default Pages;
