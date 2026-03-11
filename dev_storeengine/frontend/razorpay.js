import { __ } from '@wordpress/i18n';
import {
	checkout_page_url,
	currency_options,
	handleRedirectResponse,
	hasOwnProperty,
	makeRequest2,
	payment_gateways,
	renderErrorNotification,
	StoreEngineDQ,
} from '@Utils/helper';
import RazorpayAPI from '@Frontend/RazorpayApi';
import { getCheckoutFormData } from '@Frontend/checkout';
import { doActionAsync } from '@wordpress/hooks';

const getStoreEngineRazorpayAPI = () =>
	new RazorpayAPI( ( action, args ) => {
		return makeRequest2( 'payment_method/razorpay/' + action, args );
	} );

const getPrefillData = ( formData ) => {
	let name;
	let email;
	let contact;

	if (
		hasOwnProperty.call( formData, 'same_as_shipping' ) &&
		'true' === formData.same_as_shipping
	) {
		name = [
			formData.shipping_first_name,
			formData.shipping_last_name,
		].join( '' );
		email = formData.user_email;
		contact = formData.shipping_phone;
	} else {
		name = [ formData.billing_first_name, formData.billing_last_name ].join(
			''
		);
		email = formData.user_email;
		contact = formData.billing_phone;
	}
	return { name, email, contact };
};

/**
 * @param {StoreEngineDQ} form
 */
export const razorpayCheckout = ( form ) => {
	if ( ! payment_gateways.razorpay ) {
		return;
	}

	let total_amount = payment_gateways.razorpay.cart_total;

	StoreEngineDQ( document ).on( 'updated_checkout', function () {
		const total = StoreEngineDQ( 'tr.order-total > td' ).data(
			'cart-total'
		);

		if ( total ) {
			total_amount = total * 100;
		}
	} );

	StoreEngineDQ( document ).on(
		'storeengine-process-checkout',
		async function ( event ) {
			const {
				detail: { payment_method = '', checkout_action = '' },
			} = event;

			if ( 'razorpay' !== payment_method ) {
				return;
			}

			if ( ! payment_gateways.razorpay ) {
				renderErrorNotification(
					__(
						'Razorpay is not configured. Please contact your administrator.',
						'storeengine'
					)
				);
				return;
			}

			/** @type {CheckoutFormData} */
			const formData = getCheckoutFormData( form );

			const key_id = payment_gateways.razorpay.key_id;

			form.addClass( 'processing' );

			const options = {
				key: key_id,
				amount: total_amount,
				currency: currency_options.currency,
				name: payment_gateways.razorpay.store_name ?? '',
				image: payment_gateways.razorpay.store_logo ?? '',
				prefill: getPrefillData( formData ),
				notes: {
					merchant_order_id: payment_gateways.razorpay.order_id ?? '',
				},
				theme: {
					color: payment_gateways.razorpay.store_primary_color ?? '',
				},
				callback_url: checkout_page_url,
				remember_customer: true,
				async handler( { razorpay_payment_id } ) {
					if ( razorpay_payment_id ) {
						try {
							const res =
								await getStoreEngineRazorpayAPI().savePaymentId(
									{
										razorpay_payment_id,
										order_id:
											payment_gateways.razorpay?.order_id,
									}
								);

							if ( res.success ) {
								const response = await makeRequest2(
									checkout_action,
									formData
								);
								await doActionAsync(
									'storeengine.checkout.purchase_completed',
									response
								);
								await handleRedirectResponse( response, 850 );
							}
						} catch ( error ) {
							renderErrorNotification( error );
						} finally {
							form.removeClass( 'processing' );
						}
					}
				},
				modal: {
					ondismiss: () => form.removeClass( 'processing' ),
				},
			};

			const rzp = new Razorpay( options ); // eslint-disable-line
			rzp.on( 'payment.failed', () => form.removeClass( 'processing' ) );
			rzp.open();
		}
	);
};
