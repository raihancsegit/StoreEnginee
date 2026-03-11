/**
 * Add to cart.
 */

import {
	handleRedirectResponse,
	hasOwnProperty,
	makeRequest2,
	notification,
	parseRedirectResponse,
	renderErrorNotification,
	StoreEngineDQ as f,
	wait,
} from '@Utils/helper';
import { applyFiltersAsync, doActionAsync } from '@wordpress/hooks';
import { __, sprintf } from '@wordpress/i18n';
import debounce from 'just-debounce-it';

/**
 * Add to cart.
 *
 * @param {string}           endpoint
 * @param {AddToCartRequest} payload
 * @return {Promise<AddToCartResponse>}
 */
const addToCart = async ( endpoint, payload ) => {
	return await applyFiltersAsync(
		'storeengine.add_to_cart.response',
		await makeRequest2( endpoint, payload ),
		endpoint,
		payload
	);
};

/**
 * Remove item from cart.
 * @param {string} item_key
 * @return {Promise<RemoveFromCartResponse>}
 */
const removeCartItem = async ( item_key ) => {
	return await applyFiltersAsync(
		'storeengine.remove_cart_item.response',
		await makeRequest2( 'remove_cart_item', { item_key } ),
		item_key
	);
};

/**
 * Update item quantity in cart.
 * @param {string} item_key
 * @param {number} quantity
 * @return {Promise<UpdateCartItemQtyResponse>}
 */
const updateCartItemQuantity = async ( item_key, quantity ) => {
	return await applyFiltersAsync(
		'storeengine.update_cart_item_quantity.response',
		await makeRequest2( 'update_cart_item_quantity', {
			item_key,
			quantity,
		} ),
		{ item_key, quantity }
	);
};

export const addToCartAjaxFormHandler = () => {
	f( document ).on(
		'click',
		'.storeengine-btn--add-to-cart,.storeengine-btn--direct-checkout',
		async function ( event ) {
			event.preventDefault();

			const formData = {};
			const btn = f( event.target );
			const action = btn.attr( 'data-action' );
			const form = btn.closest( 'form' ).get( 0 );
			const formElements = form.querySelectorAll(
				'input, select, textarea'
			);
			const priceEl = form.querySelector( '[name="price_id"]:checked' );

			formElements.forEach( ( formElement ) => {
				if ( formElement.name ) {
					formData[ formElement.name ] = formElement.value;
				}
			} );

			if ( priceEl ) {
				formData.price_id = priceEl.value;
			}

			if (
				btn.hasClass( 'storeengine-btn--membership-add-to-cart' ) &&
				hasOwnProperty.call( formData, 'academy_course_id' )
			) {
				delete formData.academy_course_id;
			}

			let endpoint = 'add_to_cart';
			let payload = { ...formData };

			if ( 'buy_now' === action ) {
				endpoint = 'direct_checkout';
				payload = { quantity: 1, ...formData };
			}

			try {
				await doActionAsync(
					'storeengine.add_to_cart',
					endpoint,
					payload
				);

				endpoint = await applyFiltersAsync(
					'storeengine.add_to_cart.endpoint',
					endpoint,
					payload,
					action
				);
				payload = await applyFiltersAsync(
					'storeengine.add_to_cart.payload',
					payload,
					action
				);

				const response = await addToCart( endpoint, payload );

				await doActionAsync(
					'storeengine.added_to_cart',
					response.item,
					payload,
					endpoint
				);

				// Back compat.
				f( window ).trigger( 'storeengine_cart_updated' );

				// Update button text.
				if ( response.item.quantity ) {
					btn.text(
						sprintf(
							// translators: %d. Item quantity for a product in the cart.
							__( '%d In Cart', 'storeengine' ),
							response.item.quantity
						)
					);
				}

				// Show message (if any).
				if (
					hasOwnProperty.call( response, 'message' ) &&
					response.message
				) {
					notification( response.message, 'success' );
				}

				// Check if there's any redirect.
				const redirect_to = await applyFiltersAsync(
					'storeengine.add_to_cart.redirect_to',
					parseRedirectResponse( response ),
					response,
					action
				);

				if ( redirect_to ) {
					// Wait a little before redirect.
					return handleRedirectResponse( redirect_to, 800 );
				}
			} catch ( error ) {
				renderErrorNotification( error );
			}
		}
	);
};

export const updateCartAjaxFormHandler = () => {
	// Handle input changes with debounce
	const debounced = debounce( async function ( event ) {
		event.preventDefault();

		const self = f( this );
		const row = self.closest( '.storeengine-cart-table__row' );

		if ( ! row.data( 'cart_item_id' ) ) {
			return;
		}

		try {
			const response = await updateCartItemQuantity(
				row.data( 'cart_item_id' ),
				self.val()
			);

			await doActionAsync(
				'storeengine.updated_cart_item_quantity',
				response.item,
				row.data( 'cart_item_id' ),
				self.val()
			);

			// Back compat.
			f( window ).trigger( 'storeengine_cart_updated' );

			notification( response.message, 'success' );

			const addToCartBtn = f(
				`[name="price_id"][value="${ response?.price_id }"]`
			)
				.closest( 'form' )
				.find( '.storeengine-btn--add-to-cart' );

			if ( addToCartBtn.length ) {
				addToCartBtn.text(
					sprintf(
						// translators: %d. Item quantity for a product in the cart.
						__( '%d in cart', 'storeengine' ),
						response.item.quantity
					)
				);
				return;
			}

			// @TODO: Update the item row only instead of full page reload
			await wait( 800 );
			window.location.reload();
		} catch ( e ) {
			renderErrorNotification( e );
		}
	}, 700 );

	f( document ).on(
		'change keyup blur',
		'.storeengine-cart-table__row .storeengine-quantity-input__input:not(:disabled):not(readonly)',
		debounced
	);
};

export const removeFromCartAjaxHandler = () => {
	f( document ).on(
		'click',
		'.storeengine-remove-cart-item',
		async function ( e ) {
			e.preventDefault();
			const self = f( this );
			const item_key = self.data( 'item_key' );

			if (
				! item_key ||
				// eslint-disable-next-line no-alert
				! window.confirm(
					__(
						'Are you sure you want to remove this item?',
						'storeengine'
					)
				)
			) {
				return;
			}

			try {
				const response = await removeCartItem( item_key );

				await doActionAsync(
					'storeengine.removed_from_cart',
					response.item,
					item_key
				);

				// Back compat.
				f( window ).trigger( 'storeengine_cart_updated' );

				notification( response.message, 'success' );

				if ( response.price_id ) {
					const addToCartBtn = f(
						`[name="price_id"][value="${ response?.price_id }"]`
					)
						.closest( 'form' )
						.find( '.storeengine-btn--add-to-cart' );
					if ( addToCartBtn.length ) {
						addToCartBtn.text(
							addToCartBtn.data( 'label' )
								? addToCartBtn.data( 'label' )
								: __( 'Add to Cart', 'storeengine' )
						);
						return;
					}
				}

				await wait( 800 );
				window.location.reload();
			} catch ( error ) {
				renderErrorNotification( error );
			}
		}
	);
};

export const handleCartRefresh = () => {
	f( window ).on( 'storeengine_cart_updated', async function () {
		const refreshResponse = await makeRequest2( 'refresh_cart' );
		if ( refreshResponse ) {
			Object.entries( refreshResponse ).forEach( ( [className, content] ) => f( '.' + className ).html( content ) );
		}
	} );
};
