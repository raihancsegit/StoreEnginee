import { __ } from '@wordpress/i18n';

export const getOrderBumpInitialValues = ( id = null, data = [] ) => {
	const schema = {
		title: '',
		status: 'publish',
		content: '',
		meta: {
			_storeengine_order_bump_price_id: '',
			_storeengine_order_bump_discount_condition: '',
			_storeengine_order_bump_discount_condition_data: [],
			_storeengine_order_bump_discount_auto_apply: false,
			_storeengine_order_bump_discount_type: 'percentage',
			_storeengine_order_bump_discount_amount: '',
			_storeengine_order_bump_call_to_action: '',
			_storeengine_order_bump_priority: 0,
		},
		formatted_conditional_data: [],
		price: {},
	};

	if ( id && data && data.length ) {
		const found = data.find(
			( item ) => parseInt( item.id ) === parseInt( id )
		);

		if ( ! found ) {
			return schema;
		}

		const {
			title,
			status,
			content,
			meta,
			formatted_conditional_data,
			price,
		} = found;

		return {
			ID: id,
			title: title || '',
			status: status || 'publish',
			content: content || '',
			meta: {
				_storeengine_order_bump_price_id:
					meta?._storeengine_order_bump_price_id || '',
				_storeengine_order_bump_discount_condition:
					meta?._storeengine_order_bump_discount_condition || '',
				_storeengine_order_bump_discount_condition_data:
					meta?._storeengine_order_bump_discount_condition_data || [],
				_storeengine_order_bump_discount_auto_apply:
					meta?._storeengine_order_bump_discount_auto_apply ?? false,
				_storeengine_order_bump_discount_type:
					meta?._storeengine_order_bump_discount_type || '',
				_storeengine_order_bump_discount_amount:
					meta?._storeengine_order_bump_discount_amount || '',
				_storeengine_order_bump_call_to_action:
					meta?._storeengine_order_bump_call_to_action || '',
				_storeengine_order_bump_priority:
					meta?._storeengine_order_bump_priority || 0,
			},
			formatted_conditional_data: formatted_conditional_data || [],
			price: price || {},
		};
	}

	return schema;
};

export const mapPricesToOptions = ( data = [] ) => {
	return data.map( ( product ) => ( {
		label: product.product_title,
		product_id: product.product_id,
		options: product.prices.map( ( price ) => ( {
			label: `${ price.price_name } - ${ price.price }`,
			price: price.price,
			price_id: price.id,
			price_name: price.price_name,
			product_id: product.product_id,
			product_name: product.product_title,
			featured_image: product.featured_image,
		} ) ),
	} ) );
};

export const mapProductsToSelectOptions = ( products = [] ) =>
	products.map( ( item ) => ( {
		featured_image: item.featured_image,
		label: item.product_title,
		value: item.product_id,
	} ) );

// export const productsToGroupedOptions = (products) =>
//     products
//         ?.map((product) => ({
//             label: product.title?.rendered,
//             product_id: product.id,
//             options: (product?.prices || []).map((price) => ({
//                 label: `${price.price_name} - ${price.price}`,
//                 price: price.price,
//                 price_name: price.price_name,
//                 product_name: product.title?.rendered,
//                 price_id: price.id,
//                 product_id: product.id,
//             })),
//         }))
//         .filter((group) => group.options.length > 0);

// export const fetchProductOptions = async (
//     dispatch,
//     search = '',
//     status = 'publish'
// ) => {
//     const { payload: data } = await dispatch(
//         fetchAllProducts({ status, page: 1, per_page: 10, search })
//     );
//     return productsToGroupedOptions(data?.data || []);
// };

export const conditionOptions = [
	{
		value: 'all_in_cart',
		label: __( 'All of the items in cart', 'storeengine' ),
	},
	{
		value: 'any_in_cart',
		label: __( 'Any of the items in cart', 'storeengine' ),
	},
];

export const productPriceTypes = [
	{ value: 'product-price', label: __( 'Product Price', 'storeengine' ) },
	{ value: 'product', label: __( 'Product', 'storeengine' ) },
];
