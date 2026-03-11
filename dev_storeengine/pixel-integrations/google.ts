import { addAction } from '@wordpress/hooks';
import { getSeGlobal } from '@Utils/helper';
import { triggerTag } from '@Utils/pixel/google';
import { getCachedCartInfo } from '@Utils/pixel/utils';

import {
	CartInfo,
	CartItem,
	CheckoutResponse,
	OrderItemProduct,
} from '../index';
import { SEPixelData } from './types';

const cartItemObject = ( item: CartItem, currency: string ) => {
	const obj: Record< string, string | number > = {
		item_id: item.product_id,
		item_name: item.name,
		currency,
		discount: 0,
		price: item.price,
		quantity: item.quantity,
	};

	const variations = item.variation ? Object.values( item.variation ) : [];

	if ( variations ) {
		obj.item_variant = variations.join( ' / ' );
	}

	return obj;
};

const prepareCartData = function ( cartInfo: CartInfo, currency: string ) {
	return {
		currency,
		value: cartInfo.total,
		items: Object.values( cartInfo.cart_items ).map( ( i ) =>
			cartItemObject( i, currency )
		),
	};
};

export const gtag_integration = () => {
	// We're inside dom ready wrapper.

	const store_currency = getSeGlobal( 'currency_options.currency', 'USD' );

	let currentSearch: string = '';

	addAction(
		'storeengine.view_page.view_shop',
		'se.gtag.view_shop',
		function ( {
			page_title: item_list_name,
			products: items,
		}: {
			page_title: string;
			products: Array< {
				item_id: string;
				item_name: string;
				item_list_name: string;
			} >;
		} ) {
			return triggerTag( 'view_item_list', { item_list_name, items } );
		}
	);

	addAction(
		'storeengine.shop.after_product_filter',
		'se.gtag.product_filter',
		function ( { response: { pixel_data }, payload: filterData } ) {
			let eventName: Gtag.EventNames = 'view_item_list';
			if ( filterData.search && filterData.search !== currentSearch ) {
				currentSearch = filterData.search;
				eventName = 'search';
			}

			return triggerTag( eventName, {
				item_list_name: pixel_data.page_title,
				items: pixel_data.products,
			} );
		}
	);

	addAction(
		'storeengine.view_page.view_product',
		'se.gtag.view_product',
		async function ( data: SEPixelData ) {
			if ( ! data.product ) {
				return;
			}

			const {
				page_title: item_list_name,
				product,
				products: items,
				currency,
			} = data;
			await triggerTag( 'view_item', {
				value: product.price,
				currency,
				items: [
					{
						...product,
						discount: 0,
						currency,
						quantity: 1,
					},
				],
			} ).catch();

			if ( items.length ) {
				await triggerTag( 'view_item_list', {
					item_list_name,
					items,
				} ).catch();
			}
		}
	);

	const handleCartData = function ( {
		cart_info,
		currency,
		mini_cart,
	}: SEPixelData & { cart_info: CartInfo; mini_cart?: boolean } ) {
		if ( cart_info.is_empty ) {
			return;
		}

		if ( mini_cart ) {
			return triggerTag(
				'view_cart',
				prepareCartData( cart_info, currency )
			);
		}

		return triggerTag( 'view_cart', {
			currency,
			value: cart_info.total,
			items: cart_info.cart_items,
		} );
	};

	addAction(
		'storeengine.cart.view_cart',
		'se.gtag.view_cart',
		handleCartData
	);

	addAction(
		'storeengine.added_to_cart',
		'se.gtag.added_to_cart',
		function ( item: CartItem ) {
			return triggerTag( 'add_to_cart', {
				currency: store_currency,
				value: item.price,
				items: [ cartItemObject( item, store_currency ) ],
			} );
		}
	);

	addAction(
		'storeengine.updated_cart_item_quantity',
		'se.gtag.updated_cart_item_quantity',
		function ( item: CartItem ) {
			return triggerTag( 'add_to_cart', {
				currency: store_currency,
				value: item.price,
				items: [ cartItemObject( item, store_currency ) ],
			} );
		}
	);

	addAction(
		'storeengine.removed_from_cart',
		'se.gtag.removed_from_cart',
		function ( item: CartItem ) {
			return triggerTag( 'remove_from_cart', {
				currency: store_currency,
				value: item.price,
				items: [ cartItemObject( item, store_currency ) ],
			} );
		}
	);

	addAction(
		'storeengine.checkout.checkout_initialized',
		'se.gtag.checkout_initialized',
		handleCartData
	);

	addAction(
		'storeengine.checkout.purchase_completed',
		'se.gtag.purchase_completed',
		function ( { order }: CheckoutResponse ) {
			const subscriptions: Array< OrderItemProduct > = [];
			const items = order.line_items.map( ( item ) => {
				if ( 'subscription' === item.price_type ) {
					subscriptions.push( item );
				}

				const data: Record< string, string | number > = {
					item_id: item.product_id + '-' + item.price_id,
					currency: order.currency,
					item_name: item.name,
					discount: 0,
					price: item.price,
					quantity: item.quantity,
				};

				if ( item.variation_id ) {
					data.item_variant = item.meta
						.filter(
							( m ) => m.key.startsWith( 'se_pa_' ) && m.value
						)
						.map( ( m ) => m.value )
						.join( ' / ' );
				}

				return data;
			} );

			if ( subscriptions.length > 0 ) {
				// @TODO subscription/trial-start event.
			}

			return triggerTag( 'purchase', {
				transaction_id: order.transaction_id
					? order.transaction_id
					: order.order_key,
				value: Number( order.total ),
				tax: Number( order.total_tax ),
				//shipping: Number(order.shipping_total_amount),
				currency: order.currency,
				items,
			} );
		}
	);

	addAction(
		'storeengine.checkout.checkout_updated',
		'se.gtag.shipping_info_added',
		async function ( formData: Record< string, unknown > ) {
			if ( ! formData.shipping_method ) {
				return;
			}

			const cartInfo = await getCachedCartInfo();

			if ( cartInfo.is_empty ) {
				return;
			}

			return triggerTag( 'add_shipping_info', {
				shipping_tier: formData.shipping_method,
				...prepareCartData( cartInfo, store_currency ),
			} );
		}
	);

	addAction(
		'storeengine.checkout.payment_info_added',
		'se.gtag.payment_info_added',
		async function () {
			return triggerTag(
				'add_payment_info',
				prepareCartData( await getCachedCartInfo(), store_currency )
			);
		}
	);
};
