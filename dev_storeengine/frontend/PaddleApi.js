import { __ } from '@wordpress/i18n';

/**
 * Handles generic connections to the server and Razorpay.
 */
export default class PaddleApi {
	/**
	 * Prepares the API.
	 *
	 * @param {Function} request A function to use for AJAX requests.
	 */
	constructor( request ) {
		this.request = request;
	}

	#getFriendlyErrorMessage( error ) {
		// @TODO move these to makeRequest2 error handler.
		// error is a jqXHR and statusText is one of "timeout", "error", "abort", and "parsererror".
		switch ( error.statusText ) {
			case 'timeout':
				return __(
					'A timeout occurred while connecting to the server. Please try again.',
					'storeengine'
				);
			case 'abort':
				return __(
					'The connection to the server was aborted. Please try again.',
					'storeengine'
				);
			case 'error':
			default:
				return __(
					'An error occurred while connecting to the server. Please try again.',
					'storeengine'
				);
		}
	}

	#handle_error_response( error ) {
		if ( error.message ) {
			throw error;
		} else {
			// Covers the case of error on the Ajax request.
			throw new Error(
				this.#getFriendlyErrorMessage( error.statusText )
			);
		}
	}

	/**
	 * Get paddle transaction id from the paddle server.
	 *
	 * @param  data
	 * @return {Promise} The final promise for the request to the server.
	 */
	getTransactionId( data = {} ) {
		return this.request( 'get_transaction_id', data ).catch(
			this.#handle_error_response
		);
	}

	saveCheckoutId( data ) {
		return this.request( 'save_checkout_id', data ).catch(
			this.#handle_error_response
		);
	}
}
