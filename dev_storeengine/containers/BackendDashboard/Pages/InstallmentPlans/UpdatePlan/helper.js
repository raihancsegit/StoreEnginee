/**
 * Order editor helper.
 */

/**
 * Base currency.
 * @type {string|string}
 */
import { __ } from '@wordpress/i18n';

const base_currency =
	window.StoreEngineGlobal?.currency_options?.currency || 'USD';

export const getOrderInitialValues = ( data ) => {
	const schema = {
		status: 'auto-draft',
		is_editable: true,
		currency: base_currency,
		coupons: [],
		fees: [],
		taxes: [],
		type: '',
		tax_amount: 0,
		total_discount: 0,
		total_amount: 0,
		customer_id: 0,
		billing_email: '',
		payment_method: '',
		payment_method_title: '',
		paid_status: 'unpaid',
		date_paid_gmt: null,
		customer_note: '',
		transaction_id: '',
		meta: {
			url: '',
		},
		refunds: [],
		refunds_total: 0,
		purchase_items: [],
		subtotal_amount: 0,
		shipping_total: '',
		billing_address: {
			first_name: '',
			last_name: '',
			company: '',
			address_1: '',
			address_2: '',
			city: '',
			state: '',
			postcode: '',
			country: '',
			email: '',
			phone: '',
		},
		shipping_address: {
			first_name: '',
			last_name: '',
			address_1: '',
			address_2: '',
			city: '',
			state: '',
			postcode: '',
			country: '',
			email: '',
			phone: '',
		},
		shipping_methods: {
			name: '',
			taxable: '',
		},
		formatted_metadata: [],
		notes: [],
		related_orders: [],
	};

	if ( ! data ) {
		return schema;
	}

	return { ID: data.id, ...data };
};

export const handleRemoveBillingAddressAction = ( setFieldValue ) => {
	setFieldValue( 'billing_address', {
		first_name: '',
		last_name: '',
		company: '',
		address_1: '',
		address_2: '',
		city: '',
		state: '',
		postcode: '',
		country: '',
		email: '',
		phone: '',
	} );
};

export const transformData = ( data, values ) => {
	return data.map( ( item ) => {
		if ( item.product_type === 'variable' ) {
			return {
				label: item.title.rendered,
				options: item?.variants
					.flatMap( ( variant ) => {
						const pricing = item.prices.find(
							( p ) =>
								parseInt( p.id ) ===
								parseInt( variant.pricing_id )
						);
						if ( ! pricing || variant.price === null ) {
							return [];
						}

						const variantLabel = variant.data
							.map( ( d ) => d.value )
							.join( '/' );
						let variationItemLabel = '';

						// if the variant label exists in purchase items
						const existingItem = values?.purchase_items?.find(
							( singleItem ) => {
								const isSimilarLabel =
									`${
										singleItem?.price_name
									} - ${ singleItem?.formatted_metadata
										.map( ( item ) => item.display_value )
										.join( '/' ) }` ===
									`${ pricing?.price_name } - ${ variantLabel }`;
								if ( isSimilarLabel ) {
									variationItemLabel = `${ singleItem?.price_name } - ${ variantLabel }`;
									return true;
								}
								return false;
							}
						);

						// if variant label doesn't match, add all available combinations for existing product price
						if ( ! existingItem ) {
							return item.variants.map( ( v ) => {
								const vLabel = v.data
									.map( ( d ) => d.value )
									.join( '/' );
								return {
									...pricing,
									variation_id: v.id,
									pricing_id: v.pricing_id,
									price:
										parseInt( pricing?.price ?? 0 ) +
										parseInt( v?.price ?? 0 ),
									product_id: item.id,
									product_qty: 1,
									product_type: item.product_type,
									label: `${ pricing?.price_name } - ${ vLabel }`,
									formatted_metadata: v.data.map(
										( variantItem ) => ( {
											display_key: variantItem.label,
											display_value: variantItem.value,
										} )
									),
								};
							} );
						}

						return [];
					} )
					.filter( ( option ) => option !== null ),
			};
		}
		return {
			label: item.title.rendered,
			options: item.prices
				.map( ( price ) => {
					const existingItem = values?.purchase_items?.find(
						( singleItem ) =>
							parseInt( singleItem.id ) === parseInt( price.id )
					);
					if ( ! existingItem ) {
						return {
							...price,
							product_id: item.id,
							product_qty: 1,
						};
					}
					return null;
				} )
				.filter( ( option ) => option !== null ),
		};
	} );
};

export const getFilteredOptions = ( allStatuses, currentStatus, ID ) => {
	if ( ! ID ) {
		return allStatuses;
	}

	const currentIndex = allStatuses.findIndex(
		( item ) => item.value === currentStatus
	);

	return allStatuses.map( ( status, index ) => {
		const isNext = index === currentIndex + 1;
		const isPrevious = index === currentIndex - 1;

		return {
			...status,
			isDisabled: ! ( isNext || isPrevious ),
		};
	} );
};

export const orderStatusItem = [
	{
		label: __( 'On Hold', 'storeengine' ),
		value: 'on_hold',
	},
	{
		label: __( 'Pending', 'storeengine' ),
		value: 'pending_payment',
	},
	{
		label: __( 'Active', 'storeengine' ),
		value: 'active',
	},
	{
		label: __( 'Completed', 'storeengine' ),
		value: 'completed',
	},
	{
		label: __( 'Cancelled', 'storeengine' ),
		value: 'cancelled',
	},
	{
		label: __( 'Pending Cancellation', 'storeengine' ),
		value: 'pending_cancel',
	},
	{
		label: __( 'Refunded', 'storeengine' ),
		value: 'refunded',
	},
	{
		label: __( 'Draft', 'storeengine' ),
		value: 'auto-draft',
	},
	{
		label: __( 'Trash', 'storeengine' ),
		value: 'trash',
	},
];
