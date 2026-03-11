// Final lint fixes for stripe.js
import { __, sprintf } from '@wordpress/i18n';
import {
	checkout_page_url,
	makeRequest2,
	payment_gateways,
	currency_options,
	renderErrorNotification,
	handleRedirectResponse,
	wait,
	StoreEngineDQ,
} from '@Utils/helper';

import StoreEngineStripeAPI from './StoreEngineStripeApi';
import { doAction, doActionAsync } from '@wordpress/hooks';
import debounce from 'lodash/debounce';

const getFormData = ( form ) => {
	return {
		...Object.fromEntries( new FormData( form.get( 0 ) ) ),
		shipping_method: StoreEngineDQ(
			'input[name^="shipping_method"]:checked'
		).val(),
	};
};

const stripeGatewayComponents = {};

stripeGatewayComponents.card = {
	intentId: null,
	elements: null,
	upeElement: null,
	hasLoadError: false,
};

/**
 * @type {Object}
 */
const stripeConfig = {
	...{
		is_production: false,
		has_subscription: false,
		has_trial: false,
		publishable_key: null,
		cart_total: 0,
	},
	...payment_gateways.stripe,
};

/**
 *
 * @param {string} key
 * @param {*}      defaultValue
 * @return {*|null}
 */
const getStripeConfig = ( key, defaultValue = null ) =>
	stripeConfig[ key ] || defaultValue;

const getStripeServerData = () => ( {
	key: getStripeConfig( 'publishable_key' ),
	locale: 'auto',
} );

const getStoreEngineStripeAPI = ( stripeServerData ) =>
	new StoreEngineStripeAPI( stripeServerData, ( action, args ) =>
		makeRequest2( 'payment_method/stripe/' + action, args )
	);

/**
 * Appends a payment method ID to the form.
 *
 * @param {Object} form            The jQuery form object.
 * @param {string} paymentMethodId The payment method ID to append to the form.
 */
export const appendPaymentMethodIdToForm = ( form, paymentMethodId ) => {
	// If the element already exists, remove it first, to avoid duplicates.
	// This can happen if the payment is retried, e.g. entering a new card
	// after a previous card was declined.
	// If the element already exists, remove it first, to avoid duplicates.
	// This can happen if the payment is retried, e.g. entering a new card
	// after a previous card was declined.
	const existingElement = form.find(
		'input#storeengine-stripe-payment-method'
	);
	if ( existingElement.length ) {
		existingElement.remove();
	}

	form.append(
		`<input type="hidden" id="storeengine-stripe-payment-method" name="storeengine-stripe-payment-method" value="${ paymentMethodId }" />`
	);
};

export const appendPaymentIntentIdToForm = ( form, paymentIntentId ) => {
	form.append(
		`<input type="hidden" id="storeengine_payment_intent_id" name="storeengine_payment_intent_id" value="${ paymentIntentId }" />`
	);
};

export const appendSetupIntentToForm = ( form, setupIntent ) => {
	form.append(
		`<input type="hidden" id="storeengine-stripe-setup-intent" name="storeengine-stripe-setup-intent" value="${ setupIntent.id }" />`
	);
};

const get_input_value = ( name ) => StoreEngineDQ( `[name="${ name }"]` ).val();

/**
 * Get billing details from the form.
 *
 * @return {Object} Billing details for Stripe.
 */
function get_billing_details() {
	const firstName = get_input_value( 'billing_first_name' );
	const lastName = get_input_value( 'billing_last_name' );
	const name = ( firstName + ' ' + lastName ).trim() || null;

	return {
		name,
		email: get_input_value( 'billing_email' ),
		phone: get_input_value( 'billing_phone' ) || null,
		address: {
			city: get_input_value( 'billing_city' ),
			country: get_input_value( 'billing_country' ),
			line1: get_input_value( 'billing_address_1' ),
			line2: get_input_value( 'billing_address_2' ),
			postal_code: get_input_value( 'billing_postcode' ),
			state: get_input_value( 'billing_state' ),
		},
	};
}

/**
 * Creates a Stripe payment method by calling the Stripe API's createPaymentMethod with the provided elements
 * and billing details. The billing details are obtained from various form elements on the page.
 *
 * @param {Object} api               The API object used to call the Stripe API's createPaymentMethod method.
 * @param {Object} elements          The Stripe elements object used to create a Stripe payment method.
 * @param {Object} jQueryForm        The jQuery object for the form being submitted.
 * @param {string} paymentMethodType The type of Stripe payment method to create.
 * @return {Promise<Object>} A promise that resolves with the created Stripe payment method.
 */
function createStripePaymentMethod(
	api,
	elements,
	jQueryForm,
	paymentMethodType
) {
	let params = {};
	if ( jQueryForm.attr( 'name' ) === 'checkout' ) {
		params = { billing_details: get_billing_details() };
	}

	// BLIK uses a controlled form instead of Stripe Elements.
	let paymentMethodData;
	if ( paymentMethodType === 'bilk' ) {
		paymentMethodData = {
			billing_details: params?.billing_details,
			blik: {},
			type: paymentMethodType,
		};
	} else {
		paymentMethodData = { elements, params };
	}

	return api
		.getStripe( paymentMethodType )
		.createPaymentMethod( paymentMethodData )
		.then( ( paymentMethod ) => {
			if ( paymentMethod.error ) {
				throw paymentMethod.error;
			}
			return paymentMethod;
		} );
}

async function createStripePaymentElement( api, mode, paymentMethodType ) {
	const is_setup = 'setup' === mode;

	const elementOptions = {
		mode: is_setup ? 'setup' : 'payment',
		currency: currency_options?.currency.toLowerCase(),
		paymentMethodCreation: 'manual',
		paymentMethodTypes: [ 'card' ],
	};

	if ( ! is_setup && getStripeConfig( 'cart_total' ) ) {
		elementOptions.amount = getStripeConfig( 'cart_total' );
	}

	const elements = api.getStripe().elements( elementOptions );

	const paymentElementOptions = {
		terms: { card: 'always' },
		wallets: { applePay: 'never', googlePay: 'never' },
		defaultValues: { billingDetails: get_billing_details() },
	};

	const createdStripePaymentElement = elements.create(
		'payment',
		paymentElementOptions
	);

	stripeGatewayComponents[ paymentMethodType ].elements = elements;
	stripeGatewayComponents[ paymentMethodType ].upeElement =
		createdStripePaymentElement;

	if ( ! is_setup && elementOptions?.amount ) {
		const billingFields = [
			'billing_first_name',
			'billing_last_name',
			'billing_email',
			'billing_phone',
			'billing_city',
			'billing_country',
			'billing_address_1',
			'billing_address_2',
			'billing_postcode',
			'billing_state',
		];

		billingFields.forEach( ( field ) => {
			StoreEngineDQ( `[name="${ field }"]` ).on(
				'blur',
				updatePaymentElementDefaultValues
			);
		} );
	}

	return createdStripePaymentElement;
}

/**
 * Updates the payment element's default values.
 */
function updatePaymentElementDefaultValues() {
	if ( ! stripeGatewayComponents?.card?.upeElement ) {
		return;
	}

	stripeGatewayComponents.card.upeElement.update( {
		defaultValues: {
			billingDetails: get_billing_details(),
		},
	} );
}

async function maybeMountStripePaymentElement( api, mode ) {
	const elem = StoreEngineDQ( '#storeengine-stripe-card-element' );
	if ( ! elem.exists() ) {
		return;
	}

	elem.each( async ( _, upeElement ) => {
		if ( StoreEngineDQ( upeElement ).children().length ) {
			return;
		}

		await mountStripePaymentElement( api, mode, upeElement );
	} );
}

async function mountStripePaymentElement( api, mode, domElement ) {
	// Trigger credit card form init
	StoreEngineDQ( document ).trigger( 'storeengine-credit-card-form-init' );

	const paymentMethodType = domElement.dataset.paymentMethodType || 'card';

	if ( ! stripeGatewayComponents[ paymentMethodType ] ) {
		return;
	}

	const upeElement =
		stripeGatewayComponents[ paymentMethodType ].upeElement ||
		( await createStripePaymentElement( api, mode, paymentMethodType ) );

	upeElement.mount( domElement );
	upeElement.on( 'loaderror', ( e ) => {
		stripeGatewayComponents[ paymentMethodType ].hasLoadError = true;
		renderErrorNotification( e.error.message );
	} );

	upeElement.on(
		'change',
		debounce( ( event ) => {
			if ( event.complete ) {
				doAction( 'storeengine.checkout.payment_info_added', {
					payment_gateway: 'stripe',
					billing_details: get_billing_details(),
				} );
			}
		}, 300 )
	);

	return stripeGatewayComponents[ paymentMethodType ];
}

/**
 * Generates additional data to be passed to the setup intent request.
 *
 * @param {*} jQueryForm The jQuery form object.
 * @return {Object} Additional data to be passed to the setup intent request.
 */
export const getAdditionalSetupIntentData = ( jQueryForm ) => {
	const additionalData = {};

	// Find the payment method that is selected.
	const selectedPaymentMethod = jQueryForm.find(
		'.storeengine-dashboard-payment-methods input.input-radio:checked'
	);

	if ( ! selectedPaymentMethod.length ) {
		return additionalData;
	}

	// Find the parent list item (`li`) of the selected payment method.
	const selectedPaymentMethodListItem = selectedPaymentMethod.closest( 'li' );

	if ( ! selectedPaymentMethodListItem.length ) {
		return additionalData;
	}

	// Check if the "update all subscriptions" checkbox exists within the selected list item.
	const updateAllSubscriptionsCheckbox = selectedPaymentMethodListItem.find(
		'.storeengine-stripe-update-all-subscriptions-payment-method'
	);

	// Add additional data passed to the setup intent request to server if the checkbox is checked.
	if (
		updateAllSubscriptionsCheckbox.length &&
		updateAllSubscriptionsCheckbox.is( ':checked' )
	) {
		additionalData.update_subscription_methods = true;
	}

	return additionalData;
};

let hasCheckoutCompleted;

/**
 * Get error message from Stripe error object.
 *
 * @param {Object} err Stripe error object.
 * @return {string} Formatted error message.
 */
const getErrorMessage = ( err ) => {
	const genericErrorMessage = __(
		'Payment failed. Please try again.',
		'storeengine'
	);
	if ( ! err ) {
		return genericErrorMessage;
	}

	const stripeErrorCodes = [
		'parameter_invalid_empty',
		'parameter_missing',
		'parameter_string_empty',
		'parameter_string_blank',
	];

	const errorMessage = err?.message || genericErrorMessage;
	if ( ! stripeErrorCodes.includes( err.code ) ) {
		return errorMessage;
	}

	// err.param is expected to be in the format of <billing|shipping>_details[<field>],
	// e.g. billing_details[name]
	const section = err?.param?.match( /(billing|shipping)_/ );
	// noinspection RegExpRedundantEscape
	const field = err?.param?.match( /\[([A-Za-z0-9]+)\]/ );
	if ( ! section || ! field || ! section[ 1 ] || ! field[ 1 ] ) {
		return errorMessage;
	}

	const toProperCase = ( str ) => {
		return str ? str.charAt( 0 ).toUpperCase() + str.slice( 1 ) : str;
	};
	const fieldLabel =
		( section && section[ 1 ] ? toProperCase( section[ 1 ] ) + ' ' : '' ) +
		toProperCase( field[ 1 ] );
	return sprintf(
		/* translators: %s is an input field name */
		__( '%s is a required field.', 'storeengine' ),
		fieldLabel
	);
};

function validateElements( elements ) {
	return elements.submit().then( ( result ) => {
		if ( result.error ) {
			throw new Error( result.error.message );
		}
	} );
}

/**
 * Handles the checkout process for Stripe.
 *
 * @param {StoreEngineStripeAPI} api                      Stripe API wrapper.
 * @param {StoreEngineDQ}        form                     Form wrapper.
 * @param {string}               action                   AJAX action.
 * @param {string}               paymentMethodType        Payment method type.
 * @param {Function}             additionalActionsHandler Optional handler for setup/payment intents.
 * @return {boolean} Always false to prevent default submission.
 */
export const processPayment = (
	api,
	form,
	action,
	paymentMethodType,
	additionalActionsHandler
) => {
	if ( hasCheckoutCompleted ) {
		hasCheckoutCompleted = false;
		return false;
	}

	if ( ! stripeGatewayComponents[ paymentMethodType ] ) {
		return false;
	}

	form.addClass( 'processing' );

	( async () => {
		try {
			const { elements, hasLoadError, intentId } =
				stripeGatewayComponents[ paymentMethodType ];

			if ( hasLoadError ) {
				throw new Error(
					__(
						'Invalid or missing payment details. Please ensure the provided payment method is correctly entered.',
						'storeengine'
					)
				);
			}

			const payload = getFormData( form );
			let stopFormSubmission = false;

			// Handle saved tokens (non-add action)
			if (
				'payment_method/add' !== action &&
				payload[ 'storeengine-stripe-payment-token' ] &&
				'new' !== payload[ 'storeengine-stripe-payment-token' ]
			) {
				hasCheckoutCompleted = true;
				const response = await makeRequest2( action, payload );
				if ( [ 'pay_order', 'place_order' ].includes( action ) ) {
					await doActionAsync(
						'storeengine.checkout.purchase_completed',
						response
					);
				}
				await wait( 1000 );
				await handleRedirectResponse( response, 1000 );
				return;
			}

			await validateElements( elements );

			const { paymentMethod } = await createStripePaymentMethod(
				api,
				elements,
				form,
				paymentMethodType
			);
			appendPaymentMethodIdToForm( form, paymentMethod.id );

			if ( intentId ) {
				appendPaymentIntentIdToForm( form, intentId );
			}

			if ( additionalActionsHandler ) {
				await additionalActionsHandler(
					paymentMethod,
					form,
					api,
					action,
					() => ( stopFormSubmission = true )
				);
			}

			if ( stopFormSubmission ) {
				return;
			}

			const response = await makeRequest2( action, getFormData( form ) );

			if ( [ 'pay_order', 'place_order' ].includes( action ) ) {
				await doActionAsync(
					'storeengine.checkout.purchase_completed',
					response
				);
			}

			await handleRedirectResponse( response, 850 );
		} catch ( err ) {
			hasCheckoutCompleted = false;
			renderErrorNotification( getErrorMessage( err ) );
		} finally {
			form.removeClass( 'processing' );
		}
	} )();

	return false;
};

/**
 * Confirm setup intent.
 *
 * @param {string}               paymentMethod         Payment method ID.
 * @param {StoreEngineDQ}        form                  Form wrapper.
 * @param {StoreEngineStripeAPI} api                   Stripe API.
 * @param {string}               action                AJAX action.
 * @param {Function}             setStopFormSubmission Callback to stop submission.
 * @return {Promise<Object>} Confirmed setup intent.
 */
const createAndConfirmSetupIntent = async (
	paymentMethod,
	form,
	api,
	action,
	setStopFormSubmission
) => {
	const additionalData = getAdditionalSetupIntentData( form );
	additionalData.is_checkout = 'place_order' === action;
	if ( additionalData.is_checkout ) {
		additionalData.return_url = checkout_page_url;
	}

	const confirmedSetupIntent = await api.setupIntent(
		paymentMethod,
		additionalData
	);
	if ( ! confirmedSetupIntent ) {
		return;
	}

	if (
		[ 'incomplete', 'redirect_to_url' ].includes( confirmedSetupIntent )
	) {
		setStopFormSubmission();
		return;
	}

	appendSetupIntentToForm( form, confirmedSetupIntent );
	return confirmedSetupIntent;
};

export const stripeAddPaymentMethod = () => {
	const form = StoreEngineDQ( 'form#add_payment_method' );
	if ( ! form.exists() ) {
		return;
	}

	const stripeAPI = getStoreEngineStripeAPI( getStripeServerData() );

	maybeMountStripePaymentElement( stripeAPI, 'setup' );

	form.on( 'change', 'input[name="payment_method"]', function () {
		const paymentBox = StoreEngineDQ( this )
			.parent( 'li' )
			.find( '.storeengine-payment-box' );
		StoreEngineDQ( '.storeengine-payment-box' )
			.not( paymentBox )
			.css( 'display', 'none' );
		paymentBox.css( 'display', '' );
		maybeMountStripePaymentElement( stripeAPI, 'setup' );
	} );

	// Trigger on checked inputs to initialize the UI state
	form.find( 'input[name="payment_method"]:checked' ).trigger( 'change' );

	form.on( 'submit', ( event ) => {
		event.preventDefault();
		return processPayment(
			stripeAPI,
			form,
			'payment_method/add',
			'card',
			createAndConfirmSetupIntent
		);
	} );
};

/**
 * Confirm payment intent.
 *
 * @param {string}               paymentMethod      Payment method ID.
 * @param {StoreEngineDQ}        form               Form wrapper.
 * @param {StoreEngineStripeAPI} api                Stripe API.
 * @param {string}               action             AJAX action.
 * @param {Function}             stopFormSubmission Callback to stop submission.
 */
const createAndConfirmPaymentIntent = async (
	paymentMethod,
	form,
	api,
	action,
	stopFormSubmission
) => {
	stopFormSubmission();
	const payload = getFormData( form );
	const response = await api.createPaymentIntent( payload.order_id, 'card' );

	const { error, paymentIntent } = await api.getStripe().confirmPayment( {
		elements: stripeGatewayComponents.card.elements,
		clientSecret: response.client_secret,
		confirmParams: { return_url: checkout_page_url },
		redirect: 'if_required',
	} );

	if ( error ) {
		throw error;
	}

	const finalResponse = await makeRequest2( action, {
		...payload,
		payment_intent_id: paymentIntent.id,
		payment_method_id: paymentIntent.payment_method,
		stripe_status: paymentIntent.status,
		stripe_payment_method: paymentIntent.payment_method_types?.at( 0 ),
	} );

	if ( [ 'pay_order', 'place_order' ].includes( action ) ) {
		await doActionAsync(
			'storeengine.checkout.purchase_completed',
			finalResponse
		);
	}

	await handleRedirectResponse( finalResponse, 1000 );
};

/**
 * Initialize Stripe checkout.
 *
 * @param {StoreEngineDQ} form Form wrapper.
 */
export const stripeCheckout = ( form ) => {
	const stripeAPI = getStoreEngineStripeAPI( getStripeServerData() );
	const mode = getStripeConfig( 'cart_total' ) ? 'payment' : 'setup';

	maybeMountStripePaymentElement( stripeAPI, mode );

	StoreEngineDQ( document ).on(
		'storeengine-payment-method-changed',
		( event ) => {
			if ( 'stripe' !== event.detail?.payment_method ) {
				return;
			}
			maybeMountStripePaymentElement( stripeAPI, mode );
		}
	);

	StoreEngineDQ( document ).on( 'storeengine-process-checkout', ( event ) => {
		const { payment_method = '', checkout_action = '' } =
			event.detail || {};

		if ( 'stripe' !== payment_method ) {
			return;
		}

		const isSetupOnly =
			getStripeConfig( 'has_subscription' ) &&
			getStripeConfig( 'has_trial' ) &&
			! getStripeConfig( 'cart_total' );

		const handler = isSetupOnly
			? createAndConfirmSetupIntent
			: createAndConfirmPaymentIntent;

		return processPayment(
			stripeAPI,
			form,
			checkout_action,
			'card',
			handler
		);
	} );
};
