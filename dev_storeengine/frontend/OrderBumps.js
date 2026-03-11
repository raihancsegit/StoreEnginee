import {
	processAjaxError,
	storeengine_nonce,
	ajaxurl,
	StoreEngineDQ,
	makeRequest2,
} from '@Utils/helper';
import axios, { toFormData } from 'axios';
import { doActionAsync } from '@wordpress/hooks';

export const OrderBumps = () => {
	StoreEngineDQ( document ).on(
		'change',
		'.storeengine-order-bumps-checkbox-input',
		async function ( e ) {
			const checked = e.target.checked;
			const id = e.target.value;
			if ( checked ) {
				/** @type{AddToCartResponse}response */
				const response = await makeRequest( 'add_order_bump', { id } );
				await doActionAsync(
					'storeengine.added_to_cart',
					response,
					{ id },
					'add-order-bump'
				);
			} else {
				await makeRequest( 'remove_order_bump', { id } );
			}

			StoreEngineDQ( window ).trigger( 'storeengine_cart_updated' );
		}
	);
};

/**
 * Send a post-request to WP ajax endpoint action.
 * throw if success false, enhancing error handling.
 *
 * @param {string} action  Ajax Action name.
 * @param {Object} payload Payload data
 * @return {Promise<any>}
 * @throws {Error|AxiosError}
 */
export const makeRequest = async ( action, payload = {} ) => {
	payload.action = `se-pro-order-bumps/${ action }`;
	if ( ! payload.security ) {
		payload.security = storeengine_nonce;
	}

	const response = await axios.post( ajaxurl, toFormData( payload ) );

	const {
		data: { success, data },
	} = response;

	if ( ! success ) {
		processAjaxError( data, response );
	}

	return data;
};
