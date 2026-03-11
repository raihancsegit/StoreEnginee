import { __ } from '@wordpress/i18n';
import {
	API,
	namespace,
	makeRequest2,
	renderErrorNotification,
	wait,
	parseAjaxError,
	StoreEngineDQ,
	handleRedirectResponse,
} from '@Utils/helper';
import { getCheckoutFormData } from '@Frontend/checkout';
import { doActionAsync } from '@wordpress/hooks';

/**
 * @param {StoreEngineDQ} form
 */
export const paypalCheckout = ( form ) => {
	StoreEngineDQ( document ).on(
		'storeengine-payment-method-changed',
		async function ( event ) {
			const {
				detail: { payment_method, checkout_action },
			} = event;

			StoreEngineDQ( '#storeengine-payment-elements' ).css( {
				display: 'paypal' !== payment_method ? 'block' : 'none',
			} );

			if ( 'paypal' !== payment_method ) {
				return;
			}

			const paypalElem = StoreEngineDQ( '#storeengine-paypal-element' );

			if ( ! paypalElem.length || paypalElem.find( '*' ).length ) {
				return;
			}

			if ( ! window.paypal ) {
				renderErrorNotification(
					new Error(
						__( 'Failed to initialize PayPal', 'storeengine' )
					)
				);
				return;
			}

			form.addClass( 'processing' );

			/** @type {CheckoutFormData} */
			const formFormattedData = getCheckoutFormData( form );

			const paypalOrderConfig = {
				async onApprove() {
					form.addClass( 'processing' );
					try {
						const response = await makeRequest2( checkout_action, {
							...formFormattedData,
						} );
						await doActionAsync(
							'storeengine.checkout.purchase_completed',
							response
						);
						await handleRedirectResponse( response, 850 );
					} catch ( error ) {
						// renderErrorNotification( error );
						throw new Error( parseAjaxError( error ) );
					} finally {
						form.removeClass( 'processing' );
					}
				},
				async onInit() {
					// Wait for the buttons to be clickable.
					await wait( 800 );
					form.removeClass( 'processing' );
					// actions.disable();
					// actions.enable();
				},
				async onCancel() {
					form.removeClass( 'processing' );
					renderErrorNotification(
						new Error(
							__(
								'Payment got canceled. Please try payment again.',
								'storeengine'
							)
						)
					);
				},
				async onError( error ) {
					form.removeClass( 'processing' );
					// @XXX maybe we should remove this.
					//      Error message can be in different language.
					// @TODO more test needed.
					if ( 'Detected popup close' === error.message ) {
						return;
					}

					renderErrorNotification( error );
				},
				async createOrder() {
					try {
						// @NOTE: Checkout subscription order as like normal order as SE handles
						//        subscription payments by itself. Not via the gateway.
						const payload = { payment_method: 'paypal' };
						if ( formFormattedData?.order_id ) {
							payload.order_id = formFormattedData?.order_id;
						}

						const {
							data: { id },
						} = await API.post(
							namespace + 'payment/paypal/create-order',
							payload
						);

						return id;
					} catch ( error ) {
						throw new Error( parseAjaxError( error ) );
					}
				},
			};

			try {
				/**
				 * @see https://developer.paypal.com/sdk/js/reference/
				 */
				window.paypal
					.Buttons( paypalOrderConfig )
					.render( '#storeengine-paypal-element' );
			} catch ( error ) {
				throw new Error( parseAjaxError( error ) );
			}
		}
	);
};
