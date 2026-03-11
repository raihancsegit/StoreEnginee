import { __ } from '@wordpress/i18n';
import {
	handleRedirectResponse,
	makeRequest2,
	payment_gateways,
	renderErrorNotification,
	StoreEngineDQ,
} from '@Utils/helper';
import PaddleApi from '@Frontend/PaddleApi';
import { getCheckoutFormData } from '@Frontend/checkout';
import { doActionAsync } from '@wordpress/hooks';

const getStoreEnginePaddleAPI = () =>
	new PaddleApi( ( action, args ) => {
		return makeRequest2( 'payment_method/paddle/' + action, args );
	} );

/**
 * @param {StoreEngineDQ} form
 */
export const paddleCheckout = ( form ) => {
	StoreEngineDQ( document ).on(
		'storeengine-process-checkout',
		async function ( ev ) {
			const {
				detail: { payment_method = '', checkout_action = '' },
			} = ev;

			if ( 'paddle' !== payment_method ) {
				return;
			}

			if ( ! payment_gateways.paddle ) {
				renderErrorNotification(
					__(
						'Paddle is not configured. Please contact your administrator.',
						'storeengine'
					)
				);
				return;
			}

			const {
				client_token,
				theme = 'light',
				variant = 'one-page',
			} = payment_gateways.paddle;

			if ( ! client_token ) {
				renderErrorNotification(
					__(
						'Paddle is not configured. Please contact your administrator.',
						'storeengine'
					)
				);
				return;
			}

			if ( ! window.Paddle ) {
				renderErrorNotification(
					__(
						'Paddle.js is not available. Please contact your administrator.',
						'storeengine'
					)
				);
				return;
			}

			/** @type {CheckoutFormData} */
			const formData = getCheckoutFormData( form );

			if ( payment_gateways.paddle?.sandbox_mode ) {
				Paddle.Environment.set( 'sandbox' ); // eslint-disable-line
			}

			const transaction_data = {};
			if ( payment_gateways?.paddle?.order_id ) {
				transaction_data.order_id = payment_gateways.paddle.order_id;
			}

			Paddle.Initialize( { // eslint-disable-line
				token: client_token,
				checkout: {
					settings: {
						displayMode: 'overlay',
						theme,
						locale: 'en',
						showAddDiscounts: false,
						variant,
					},
				},
				eventCallback( event ) {
					const { name, data } = event;
					if ( name === 'checkout.completed' ) {
						form.addClass( 'processing' );
						getStoreEnginePaddleAPI()
							.saveCheckoutId( {
								checkout_id: data.id,
								transaction_id: data.transaction_id,
								...transaction_data,
							} )
							.then( async ( res ) => {
								if ( res.success ) {
									const response = await makeRequest2(
										checkout_action,
										formData
									);
									await doActionAsync(
										'storeengine.checkout.purchase_completed',
										response
									);
									await handleRedirectResponse(
										response,
										850
									);
								}
							} )
							.catch( ( err ) => renderErrorNotification( err ) )
							.finally( () => form.removeClass( 'processing' ) );
					}
				},
			} );

			form.addClass( 'processing' );
			getStoreEnginePaddleAPI()
				.getTransactionId( transaction_data )
				.then( ( res ) => {
					const transaction_id = res.transaction_id;
					if ( ! transaction_id ) {
						renderErrorNotification(
							new Error(
								__( 'Transaction ID not found.', 'storeengine' )
							)
						);
						return;
					}

					Paddle.Checkout.open( { // eslint-disable-line
						transactionId: transaction_id,
						customer: {
							email: transaction_data.order_id
								? payment_gateways.paddle.billing_email
								: formData.user_email,
						},
					} );
				} )
				.catch( renderErrorNotification )
				.finally( () => form.removeClass( 'processing' ) );
		}
	);
};
