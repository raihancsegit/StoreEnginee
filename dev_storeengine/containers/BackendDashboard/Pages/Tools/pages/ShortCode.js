import React, { useEffect } from 'react';
import ShortCodeItem from '../components/ShortCodeItem';
import { __ } from '@wordpress/i18n';

const shortCodeData = [
	{
		title: __( 'Login Form', 'storeengine' ),
		shortCode: '[storeengine_login_form]',
		description: `[storeengine_login_form]`,
		url: false,
	},
	{
		title: __( 'Products', 'storeengine' ),
		shortCode: '[storeengine_products]',
		description: `[storeengine_products ids="6,7,8" exclude_ids="2,4,5" category="18,19" cat_not_in="19,36" tag="3,5,7" tag_not_in="5,7" orderby="title/date/modified" order="ASC/DESC" count="6" column_per_row="2/3/4/6/12" ]`,
		url: false,
	},
	{
		title: __( 'Apply Coupon Form', 'storeengine' ),
		shortCode: '[storeengine_apply_coupon_form]',
		description: `[storeengine_apply_coupon_form]`,
		url: false,
	},
	{
		title: __( 'Product Archive Header Filter', 'storeengine' ),
		shortCode: '[storeengine_archive_header_filter]',
		description: `[storeengine_archive_header_filter]`,
		url: false,
	},
	{
		title: __( 'Cart List Table', 'storeengine' ),
		shortCode: '[storeengine_cart_list_table]',
		description: `[storeengine_cart_list_table]`,
		url: false,
	},
	{
		title: __( 'Cart Sub Total Table', 'storeengine' ),
		shortCode: '[storeengine_cart_sub_total_table]',
		description: `[storeengine_cart_sub_total_table]`,
		url: false,
	},
	{
		title: __( 'Checkout Form', 'storeengine' ),
		shortCode: '[storeengine_checkout_form]',
		description: `[storeengine_checkout_form]`,
		url: false,
	},
	{
		title: __( 'Continue Shopping', 'storeengine' ),
		shortCode: '[storeengine_continue_shopping]',
		description: `[storeengine_continue_shopping]`,
		url: false,
	},
	{
		title: __( 'Frontend Dashboard', 'storeengine' ),
		shortCode: '[storeengine_dashboard]',
		description: `[storeengine_dashboard]`,
		url: false,
	},
	{
		title: __( 'Order Billing Address', 'storeengine' ),
		shortCode: '[storeengine_order_billing_address]',
		description: `[storeengine_order_billing_address]`,
		url: false,
	},
	{
		title: __( 'Order Details', 'storeengine' ),
		shortCode: '[storeengine_order_details]',
		description: `[storeengine_order_details]`,
		url: false,
	},
	{
		title: __( 'Order Downloads', 'storeengine' ),
		shortCode: '[storeengine_order_downloads]',
		description: `[storeengine_order_downloads]`,
		url: false,
	},
	{
		title: __( 'Order Summary', 'storeengine' ),
		shortCode: '[storeengine_order_summary]',
		description: `[storeengine_order_summary]`,
		url: false,
	},
	{
		title: __( 'Proceed To Checkout', 'storeengine' ),
		shortCode: '[storeengine_proceed_to_checkout]',
		description: `[storeengine_proceed_to_checkout]`,
		url: false,
	},
	{
		title: __( 'Thank You Order Info', 'storeengine' ),
		shortCode: '[storeengine_thankyou_order_info]',
		description: `[storeengine_thankyou_order_info]`,
		url: false,
	},
	{
		title: __( 'Thank You Payments Instructions', 'storeengine' ),
		shortCode: '[storeengine_thankyou_payment_instructions]',
		description: `[storeengine_thankyou_payment_instructions]`,
		url: false,
	},
];

const ShortCode = () => {
	useEffect( () => {
		const settings = window.StoreEngineGlobal;

		if ( settings?.addons?.membership ) {
			const exists = shortCodeData.some(
				( item ) =>
					item.shortCode === '[storeengine_membership_pricing]'
			);

			if ( ! exists ) {
				shortCodeData.push( {
					title: __( 'Membership Pricing', 'storeengine' ),
					shortCode: '[storeengine_membership_pricing]',
					description: `[storeengine_membership_pricing]`,
					url: '#',
				} );
			}
		}
	}, [] );

	return (
		<div className="storeengine-tools-page--short-code">
			<h3 className="storeengine-heading">
				{ __( 'Shortcode', 'storeengine' ) }
			</h3>
			{ shortCodeData.map( ( item, index ) => (
				<ShortCodeItem shortCodeItem={ item } key={ index } />
			) ) }
		</div>
	);
};

export default ShortCode;
