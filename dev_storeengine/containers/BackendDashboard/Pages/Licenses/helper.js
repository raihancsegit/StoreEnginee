import { fetchAllCustomers, getCustomer } from '@Redux/Slices/customersSlice/customersSLice';
import { fetchAllProducts } from '@Redux/Slices/productsSlice/productsSlice';
import { __ } from '@wordpress/i18n';

export const customersToOptions = ( customers ) =>
	customers?.map( ( customer ) => ( {
		label: customer.email,
		value: customer.id,
	} ) );

export const productsToGroupedOptions = ( products ) =>
	products
		?.filter(
			( product ) =>
				product?.meta?._storeengine_product_enable_license_creation ===
				true
		)
		.map( ( product ) => ( {
			label: product.title?.rendered,
			options: ( product?.prices || [] ).map( ( price ) => ( {
				label: `${ price.price_name } - ${ price.price }`,
				value: price.id,
				product_id: product.id,
				price: price.price,
				activation_limit: price.settings?.license_activation_limit,
			} ) ),
		} ) )
		.filter( ( group ) => group.options.length > 0 );

export const fetchCustomerOptions = async (dispatch, search = '', customer_id = null) => {
	if (customer_id) {
		const { payload: data } = await dispatch(getCustomer(customer_id));
		if (data) {
			return customersToOptions([data])
		}
		return [];
	}
	const { payload: data } = await dispatch(
		fetchAllCustomers( { page: 1, per_page: 10, search } )
	);
	return customersToOptions( data?.data || [] );
};

export const fetchProductOptions = async (
	dispatch,
	search = '',
	status = 'publish'
) => {
	const { payload: data } = await dispatch(
		fetchAllProducts( { status, page: 1, per_page: 10, search } )
	);
	return productsToGroupedOptions( data?.data || [] );
};

export const licenseStatuses = [
	{ value: 'active', label: __( 'Active', 'storeengine' ) },
	{ value: 'inactive', label: __( 'Inactive', 'storeengine' ) },
	{ value: 'expired', label: __( 'Expired', 'storeengine' ) },
	{ value: 'revoked', label: __( 'Revoked', 'storeengine' ) },
];
