import React, { useState, useEffect } from 'react';
import TopBar from '@Components/TopBar';
import { __ } from '@wordpress/i18n';
import { Form, Formik } from 'formik';
import Preloader from '@Components/Loader/Preloader';
import { getAddonActiveStatus } from '@Utils/helper';
import Pages from './Tabs/Pages';
import Payments from './Tabs/Payments';
import SubTopBar from '@Components/SubTopBar';
import Button from '@Components/Button';
import { useDispatch, useSelector } from 'react-redux';
import {
	fetchSettings,
	updateSettings,
	updatePaymentsSettings,
	updateAffiliateSettings,
	updateEmailSettings,
	updateInvoiceSettings,
} from '@Redux/Slices/settingsSlice/settingsSlice';
import { useLocationQuery } from '@Hooks';

// Tabs
import Products from './Tabs/Products';
import CatalogMode from './Tabs/CatalogMode';
import AbandonedCart from './Tabs/AbandonedCart';
import Email from './Tabs/Email';
import General from './Tabs/General';
import Shipping from './Tabs/Shipping';
import BrandAndStyle from './Tabs/BrandAndStyle';
import Affiliate from './Tabs/Affiliate';
import Taxes from './Tabs/Taxes';
import SettingsTabs from './SettingsTabs';
import Invoice from './Tabs/Invoice';
import CartAndCheckout from './Tabs/CartAndCheckout';
import Analytics from './Tabs/Analytics/index.js';
import Geolocation from './Tabs/Geolocation';

import { showNotification } from '@Redux/Slices/notificationSlice/notificationSlice';

import './styles.scss';

// eslint-disable-next-line
/*global window */

/**
 * Get Settings Tabs.
 *
 * @param                     allAddons
 * @param {StoreEngineGlobal} SEGlobal
 * @return {[SettingsTab]}
 */
const getTabs = ( allAddons, SEGlobal ) => {
	const affiliateTab = getAddonActiveStatus( allAddons, 'affiliate' )
		? [
				{
					slug: 'affiliate',
					icon: 'affiliate',
					title: __( 'Affiliate', 'storeengine' ),
					subtitle: __(
						'Easily Manage your affiliate program',
						'storeengine'
					),
					className: 'pages',
					priority: 70,
				},
		  ]
		: [];

	const taxTab = SEGlobal.is_tax_enabled
		? [
				{
					slug: 'tax',
					icon: 'tax',
					title: __( 'Tax', 'storeengine' ),
					subtitle: __(
						'Set up tax rules and regional rates',
						'storeengine'
					),
					className: 'tax',
					priority: 50,
				},
		  ]
		: [];

	const emailTab = getAddonActiveStatus( allAddons, 'email' )
		? [
				{
					slug: 'email',
					title: __( 'Emails', 'storeengine' ),
					subtitle: __(
						'Customize and manage email templates',
						'storeengine'
					),
					icon: 'email',
					className: 'advanced',
					priority: 80,
				},
		  ]
		: [];

	const invoiceTab = getAddonActiveStatus( allAddons, 'invoice' )
		? [
				{
					slug: 'invoice',
					title: __( 'Invoice', 'storeengine' ),
					subtitle: __( 'Set up invoice and details', 'storeengine' ),
					icon: 'invoice',
					className: 'advanced',
					priority: 80,
				},
		  ]
		: [];

	const catalogModeTab = getAddonActiveStatus( allAddons, 'catalog-mode' )
		? [
				{
					slug: 'catalog-mode',
					title: __( 'Catalog Mode', 'storeengine' ),
					subtitle: __( 'Product showcase mode only', 'storeengine' ),
					icon: 'catalog',
					className: 'advanced',
					priority: 35,
				},
		  ]
		: [];

	const abandonedCartTab = getAddonActiveStatus( allAddons, 'abandoned-cart' )
		? [
				{
					slug: 'abandoned-cart',
					title: __( 'Abandoned Cart & Checkout', 'storeengine' ),
					subtitle: __(
						'Manage recovery follow-up campaigns',
						'storeengine'
					),
					icon: 'cart-outline',
					className: 'advanced',
					priority: 35,
				},
		  ]
		: [];

	// @XXX maybe use apply-filter.

	return [
		{
			slug: 'general',
			icon: 'general',
			title: __( 'General', 'storeengine' ),
			subtitle: __(
				'Manage core settings and preferences',
				'storeengine'
			),
			className: 'general',
			priority: 10,
		},
		{
			slug: 'brand-and-style',
			icon: 'brand-style',
			title: __( 'Brand & style', 'storeengine' ),
			subtitle: __(
				'Define your store’s visual identity',
				'storeengine'
			),
			className: 'design',
			priority: 20,
		},
		{
			slug: 'products',
			icon: 'products',
			title: __( 'Products', 'storeengine' ),
			subtitle: __(
				'Manage product settings and inventory',
				'storeengine'
			),
			className: 'design',
			priority: 30,
		},
		{
			slug: 'cart-and-checkout',
			icon: 'cart',
			title: __( 'Cart & Checkout', 'storeengine' ),
			subtitle: __( 'Configure checkout page behavior', 'storeengine' ),
			className: 'cart-checkout',
			priority: 33,
		},
		...catalogModeTab,
		...abandonedCartTab,
		{
			slug: 'shipping',
			icon: 'shipping',
			title: __( 'Shipping', 'storeengine' ),
			subtitle: __( 'Set up delivery zones and methods', 'storeengine' ),
			className: 'shipping',
			priority: 40,
		},
		{
			slug: 'payment-method',
			icon: 'payment',
			title: __( 'Payment method', 'storeengine' ),
			subtitle: __(
				'Configure your store payment options',
				'storeengine'
			),
			className: 'pages',
			priority: 50,
		},
		{
			slug: 'analytics',
			icon: 'analytics',
			title: __( 'Analytics', 'storeengine' ),
			subtitle: __(
				'Configure Google/Pixel Integrations',
				'storeengine'
			),
			className: 'pages',
			priority: 50,
		},
		{
			slug: 'geolocation',
			icon: 'location',
			title: __( 'Geolocation', 'storeengine' ),
			subtitle: __( 'Location-based taxes and rules', 'storeengine' ),
			className: 'pages',
			priority: 50,
		},
		...taxTab,
		...affiliateTab,
		...emailTab,
		...invoiceTab,
		{
			slug: 'page-setup',
			title: __( 'Page setup', 'storeengine' ),
			subtitle: __(
				'Setup essential store and user pages',
				'storeengine'
			),
			icon: 'page',
			className: 'advanced',
			priority: 150,
		},
	];
};

const Settings = () => {
	const [ path, setPath ] = useState( null );
	const [ settingsLoading, setSettingsLoading ] = useState( false );
	const settings = useSelector( ( state ) => state.settings );
	const allAddons = useSelector( ( state ) => state.addons );
	const dispatch = useDispatch();
	const location = useLocationQuery();

	const tabs = React.useMemo(
		() => getTabs( allAddons, window.StoreEngineGlobal ),
		[ allAddons, window.StoreEngineGlobal ]
	);
	const currentPath = location.getValue(
		'path',
		'general',
		tabs.map( ( i ) => i.slug )
	);

	useEffect( () => {
		setPath( currentPath );
	}, [ currentPath ] );

	useEffect( () => {
		( async () => {
			if ( ! settings?.data ) {
				setSettingsLoading( true );
				await dispatch( fetchSettings() );
				setSettingsLoading( false );
			}
		} )();
	}, [ settings ] );

	const onSubmitHandler = async ( values, actions ) => {
		actions.setSubmitting( true );
		if ( 'payment-method' === path ) {
			await dispatch( updatePaymentsSettings( values.payments ) );
		} else if ( 'affiliate' === path ) {
			await dispatch(
				updateAffiliateSettings( { ...values.affiliate } )
			);
		} else if ( path === 'email' ) {
			await dispatch(
				updateEmailSettings( {
					values: { ...values.email },
					action: 'save_email_settings',
					childObjectKey: 'email',
				} )
			);
		} else if ( path === 'invoice' ) {
			const updatedInvoice = {
				...values.invoice,
				invoice_mail_attachment: Array.isArray(
					values.invoice.invoice_mail_attachment
				)
					? values.invoice.invoice_mail_attachment.join( ',' )
					: values.invoice.invoice_mail_attachment,
			};

			await dispatch(
				updateInvoiceSettings( {
					values: updatedInvoice,
					action: 'update_settings',
					childObjectKey: 'invoice',
				} )
			);
		} else {
			const {
				// base
				store_name,
				store_email,
				store_currency,
				store_currency_position,
				store_currency_thousand_separator,
				store_currency_decimal_separator,
				store_currency_decimal_limit,
				store_country,
				store_address_1,
				store_address_2,
				store_city,
				store_state,
				store_postcode,
				// Brand & Style
				store_logo,
				global_primary_color,
				global_secondary_color,
				global_text_color,
				global_subtitle_color,
				global_input_text_color,
				global_background_color,
				global_placeholder_color,
				global_border_color,
				// Frontend Login Page
				auth_redirect_type,
				auth_redirect_url,
				// products
				enable_direct_checkout,
				enable_product_reviews,
				enable_product_comments,
				enable_related_products,
				enable_product_tax,
				// Catalog Mode
				catalog_mode,
				// Product Archive
				product_archive_sidebar_position,
				product_archive_filters,
				product_archive_products_per_row,
				product_archive_products_per_page,
				product_archive_multi_price_display,
				product_archive_products_order,
				// pages
				shop_page,
				cart_page,
				checkout_page,
				thankyou_page,
				dashboard_page,
				// Geolocation
				maxmind_license = '',
				default_customer_address = '',
				enable_caching_support = false,
				// Tax
				prices_include_tax = false,
				tax_based_on = 'shipping',
				shipping_tax_class = '',
				tax_round_at_subtotal = false,
				tax_classes = '',
				tax_display_shop = 'excl',
				tax_display_cart = 'excl',
				price_display_suffix = '',
				tax_total_display = 'itemized',
				checkout_default_country = '',
				enable_floating_cart = true,
				enable_after_purchase_redirect = false,
				// Abandoned Cart Settings.
				abandoned_cart,
				analytics,
			} = values;

			const base_settings = {
				// General
				store_name,
				store_email,
				store_currency,
				store_currency_position,
				store_currency_thousand_separator,
				store_currency_decimal_separator,
				store_currency_decimal_limit,
				store_country,
				store_address_1,
				store_address_2,
				store_city,
				store_state,
				store_postcode,
				// Brand & Style
				store_logo,
				global_primary_color,
				global_secondary_color,
				global_text_color,
				global_subtitle_color,
				global_input_text_color,
				global_border_color,
				global_background_color,
				global_placeholder_color,
				// Frontend Login Page
				auth_redirect_type,
				auth_redirect_url,
				// Products
				enable_direct_checkout,
				enable_product_reviews,
				enable_product_comments,
				enable_related_products,
				enable_product_tax,
				// Catalog Mode
				catalog_mode,
				// Product Archive
				product_archive_sidebar_position,
				product_archive_filters,
				product_archive_products_per_row,
				product_archive_products_per_page,
				product_archive_multi_price_display,
				product_archive_products_order,
				// Pages
				shop_page,
				cart_page,
				checkout_page,
				thankyou_page,
				dashboard_page,
				// Geolocation
				maxmind_license,
				default_customer_address,
				enable_caching_support,
				// Tax
				prices_include_tax,
				tax_based_on,
				shipping_tax_class,
				tax_round_at_subtotal,
				tax_classes,
				tax_display_shop,
				tax_display_cart,
				price_display_suffix,
				tax_total_display,
				// Cart & Checkout settings.
				checkout_default_country,
				enable_floating_cart,
				enable_after_purchase_redirect,
				// Abandoned Cart Settings.
				abandoned_cart,
				analytics,
			};

			if ( getAddonActiveStatus( allAddons, 'membership' ) ) {
				base_settings.membership_pricing_page =
					values.membership_pricing_page;
			}

			if ( getAddonActiveStatus( allAddons, 'affiliate' ) ) {
				base_settings.affiliate_registration_page =
					values.affiliate_registration_page;
			}

			if ( getAddonActiveStatus( allAddons, 'invoice' ) ) {
				base_settings.invoice = {
					...values.invoice,
					invoice_mail_attachment: Array.isArray(
						values.invoice.invoice_mail_attachment
					)
						? values.invoice.invoice_mail_attachment.join( ',' )
						: values.invoice.invoice_mail_attachment,
				};
			}

			await dispatch( updateSettings( { values: base_settings } ) );
			dispatch(
				showNotification( {
					message: __(
						'Settings saved successfully.',
						'storeengine'
					),
					isShow: true,
					type: 'success',
				} )
			);
		}

		await dispatch( fetchSettings() );

		actions.setSubmitting( false );
	};

	const renderSwitch = ( renderPath ) => {
		switch ( renderPath ) {
			case 'cart-and-checkout':
				return <CartAndCheckout />;
			case 'brand-and-style':
				return <BrandAndStyle />;
			case 'products':
				return <Products />;
			case 'catalog-mode':
				return <CatalogMode />;
			case 'abandoned-cart':
				return <AbandonedCart />;
			case 'affiliate':
				return <Affiliate />;
			case 'tax':
				return <Taxes />;
			case 'shipping':
				return <Shipping />;
			case 'payment-method':
				return <Payments />;
			case 'analytics':
				return <Analytics />;
			case 'geolocation':
				return <Geolocation />;
			case 'email':
				return <Email />;
			case 'page-setup':
				return <Pages />;
			case 'invoice':
				return <Invoice />;
			case 'general':
			default:
				return <General />;
		}
	};

	const handleInitialValues = () => {
		const { payment_gateways = [], ...initialValues } =
			settings?.data || {};
		initialValues.payments = {};
		payment_gateways.map( ( { id, settings } ) => {
			initialValues.payments[ id ] = settings;
		} );
		return initialValues;
	};

	return (
		<Formik
			enableReinitialize={ true }
			initialValues={ { ...handleInitialValues() } }
			onSubmit={ onSubmitHandler }
		>
			{ ( { handleSubmit, dirty, isSubmitting } ) => {
				return (
					<Form>
						<TopBar
							title={ __( 'Settings', 'storeengine' ) }
							render={ () => (
								<Button
									type="submit"
									onClick={ handleSubmit }
									label={ __( 'Save', 'storeengine' ) }
									isDisabled={ ! dirty }
									isLoading={ isSubmitting }
								/>
							) }
						/>

						<SubTopBar
							heading={ __( 'Settings', 'storeengine' ) }
						/>

						<div className="storeengine-settings storeengine-page-content">
							<div className="storeengine-page-content--settings">
								<div className="storeengine-tab-panel">
									<SettingsTabs
										tabs={ tabs }
										path={ path }
										setPath={ setPath }
									/>
								</div>

								<div className="storeengine-tab-panel-content">
									{ ! settingsLoading ? (
										<div key={ path } className="storeengine-fade-in">
											{ renderSwitch( path ) }
										</div>
									) : (
										<Preloader />
									) }
								</div>
							</div>
						</div>
					</Form>
				);
			} }
		</Formik>
	);
};

export default Settings;
