import debounce from 'just-debounce-it';
import {
	getFormData,
	getSeGlobal,
	handleRedirectResponse,
	makeRequest2,
	renderErrorNotification,
	StoreEngineDQ,
	wait,
} from '@Utils/helper';
import { stripeCheckout } from '@Frontend/stripe';
import { paypalCheckout } from '@Frontend/paypal';
import TokenizationForm from '@Frontend/TokenizationForm';
import { razorpayCheckout } from '@Frontend/razorpay';
import { paddleCheckout } from '@Frontend/paddle';
import { OrderBumps } from '@Frontend/OrderBumps';
import { doAction, doActionAsync } from '@wordpress/hooks';
import $ from 'jquery';

const IS_ORDER_PAY = getSeGlobal( 'is_page.is_order_pay', false );

const MANUAL_PAYMENT_METHODS = [ 'bacs', 'check', 'cod' ];

const CHECKOUT_ACTION = IS_ORDER_PAY ? 'pay_order' : 'place_order';

/**
 * Get checkout form data.
 *
 * @param {StoreEngineDQ} form
 * @return {Object} Form data object.
 */
export const getCheckoutFormData = ( form ) => {
	return {
		...getFormData( form ),
		shipping_method: StoreEngineDQ(
			'input[name^="shipping_method"]:checked'
		).val(),
	};
};

/**
 * Handle checkout AJAX form interactions.
 *
 * @return {void}
 */
export const checkoutAjaxFormHandler = () => {
	const form = StoreEngineDQ( '.storeengine-ajax-checkout-form' );

	if ( ! form.exists() ) {
		return;
	}

	const elements = {
		form,
		formEl: form.get(),
		placeOrder: document.getElementById( 'storeengine_place_order' ),
	};

	/**
	 * Update checkout data and refresh fragments.
	 */
	const updateCheckoutData = async () => {
		if ( IS_ORDER_PAY ) {
			triggerPaymentMethodChanged();
			return;
		}

		const formData = getCheckoutFormData( form );

		try {
			const response = await makeRequest2( 'update_checkout', formData );

			if ( response.refresh ) {
				StoreEngineDQ( window ).trigger( 'storeengine_cart_updated' );
			}
		} catch ( e ) {
			renderErrorNotification( e );
		}

		triggerPaymentMethodChanged();
		doAction( 'storeengine.checkout.checkout_updated', formData );
		StoreEngineDQ( document ).trigger( 'updated_checkout' );
	};

	/**
	 * Handle form submission.
	 *
	 * @param {Event} e The submit event.
	 */
	const handleFormSubmit = async ( e ) => {
		e.preventDefault();
		const formData = getCheckoutFormData( form );
		const payment_method = formData.payment_method;

		const cartTotalText = StoreEngineDQ(
			'tr.order-total td:last-child'
		).data( 'cartTotal' );
		const cart_total = parseFloat( cartTotalText ) || 0;

		const isManual = MANUAL_PAYMENT_METHODS.includes( payment_method );
		const isFree = cart_total === 0;

		if ( isManual || isFree ) {
			try {
				const response = await makeRequest2(
					CHECKOUT_ACTION,
					formData
				);
				await doActionAsync(
					'storeengine.checkout.purchase_completed',
					response
				);
				await handleRedirectResponse( response, 850 );
			} catch ( err ) {
				renderErrorNotification( err );
			}

			await wait( 1000 );
			elements.form.removeClass( 'processing' );
		}

		const detail = {
			payment_method,
			checkout_action: CHECKOUT_ACTION,
			is_order_pay: IS_ORDER_PAY,
		};
		doAction( 'storeengine.checkout.handle_payment', detail );
		document.dispatchEvent(
			new CustomEvent( 'storeengine-process-checkout', { detail } )
		);
	};

	const bindEvents = () => {
		elements.form.on( 'submit', handleFormSubmit );

		// Standard form inputs except payment methods.
		elements.form.on(
			'input change',
			'input:not([name=payment_method]):not([name*="stripe"]), select, textarea',
			debounce( updateCheckoutData, 500 )
		);

		// Shipping method changes (often dynamic)/
		StoreEngineDQ( document ).on(
			'change',
			'input[name^="shipping_method"]',
			debounce( updateCheckoutData, 500 )
		);

		// Payment method changes.
		StoreEngineDQ( document ).on(
			'change',
			'input[name^="payment_method"]',
			debounce( triggerPaymentMethodChanged, 500 )
		);

		// Tokenization / Saved methods.
		StoreEngineDQ( document ).on(
			'updated_checkout storeengine-credit-card-form-init',
			() => {
				StoreEngineDQ( '.storeengine-saved-payment-methods' ).each(
					function () {
						new TokenizationForm( $( this ) );
					}
				);
			}
		);

		// Initialize specific gateways.
		[
			paypalCheckout,
			stripeCheckout,
			razorpayCheckout,
			paddleCheckout,
		].forEach( ( init ) => init( elements.form ) );
	};

	window.addEventListener( 'load', updateCheckoutData );

	bindEvents();
	OrderBumps();
};

export default checkoutAjaxFormHandler;

/**
 * Trigger payment method changed event.
 */
export const triggerPaymentMethodChanged = () => {
	const form = StoreEngineDQ( '.storeengine-ajax-checkout-form' );
	const formData = getCheckoutFormData( form );

	if ( formData.payment_method ) {
		document.dispatchEvent(
			new CustomEvent( 'storeengine-payment-method-changed', {
				detail: {
					payment_method: formData.payment_method,
					checkout_action: CHECKOUT_ACTION,
					is_order_pay: IS_ORDER_PAY,
				},
			} )
		);
	}
};

/**
 * Toggle billing address visibility based on 'same as shipping' selection.
 */
export const sameAsShippingAddress = () => {
	const radios = StoreEngineDQ( 'input[name="same_as_shipping"]' );
	if ( ! radios.length ) {
		return;
	}

	const billingAddress = StoreEngineDQ(
		'.storeengine-ajax-checkout-form__billing-address'
	);
	const toggle = ( isSame ) => {
		const fields = billingAddress.find(
			'.storeengine-form-group:not(.storeengine-form-group--same-as-shipping), .storeengine-form-address-group:not(.storeengine-form-group--same-as-shipping)'
		);
		if ( isSame === 'true' ) {
			fields.addClass( 'storeengine-hide' );
		} else {
			fields.removeClass( 'storeengine-hide' );
		}
	};

	toggle( radios.filter( ( el ) => el.checked ).val() );
	radios.on( 'change', ( e ) => toggle( e.target.value ) );
};
