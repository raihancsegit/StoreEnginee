import domReady from '@wordpress/dom-ready';
import { getSeGlobal, wait } from '@Utils/helper';
import {
	couponAjaxFormHandler,
	togglePassword,
	storeengineLogin,
	couponRemoveAjaxFormHandler,
	toggleAddressForm,
	singleProductCommentRating,
	storeengineArchiveProductFilter,
	StoreEngineFormAddress,
	StoreEngineLoopPriceDropdown,
	ConvertTimestamps,
	priceTypeHandler,
	HandleNoticeAlerts,
	DropdownToggleMenu,
	UserConfirmAction,
	maskedKeyPreview,
	handleCopyContentButton,
	handleReferralCopyButton,
	QtyInputHandler,
} from '@Utils/ssr';

import SingleProductVariation from '@Frontend/SingleProductVariation';
import SingleProductToggle from '@Frontend/SingleProductToggle';

import {
	addToCartAjaxFormHandler,
	updateCartAjaxFormHandler,
	removeFromCartAjaxHandler,
	handleCartRefresh,
} from '@Frontend/cart.js';

import checkoutAjaxFormHandler, {
	sameAsShippingAddress,
} from '@Frontend/checkout';

import { stripeAddPaymentMethod } from '@Frontend/stripe';

import miniCart from './mini-cart/drawer';
import { initPixelIntegrations } from './pixel-integrations';

import '../assets/scss/frontend.scss';

domReady( () => {
	if ( getSeGlobal( 'settings.analytics', false ) ) {
		initPixelIntegrations();
	}

	priceTypeHandler();
	StoreEngineLoopPriceDropdown();
	QtyInputHandler();

	addToCartAjaxFormHandler();
	updateCartAjaxFormHandler();
	removeFromCartAjaxHandler();
	handleCartRefresh();

	couponAjaxFormHandler();
	couponRemoveAjaxFormHandler();
	checkoutAjaxFormHandler();
	sameAsShippingAddress();

	togglePassword();
	storeengineLogin();
	toggleAddressForm();
	StoreEngineFormAddress();
	SingleProductVariation();
	singleProductCommentRating();
	storeengineArchiveProductFilter();
	stripeAddPaymentMethod();
	HandleNoticeAlerts();
	ConvertTimestamps();
	DropdownToggleMenu();
	UserConfirmAction();
	maskedKeyPreview();
	handleCopyContentButton();
	handleReferralCopyButton();
	miniCart();
	SingleProductToggle();
} );
