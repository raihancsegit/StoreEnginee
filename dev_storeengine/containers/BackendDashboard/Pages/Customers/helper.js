export const getCustomerInitialValues = ( ID = null, data = [] ) => {
	const schema = {
		first_name: '',
		last_name: '',
		email: '',
		username: '',
		password: '',
		total_spent: 0,
		total_orders: 0,
		orders: [],
		payments: [],
		purchase_items: [],
		subscribe_to_email: false,
		is_paying_customer: false,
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
		meta_data: {
			items: {},
		},
		subscriptions: [],
	};

	if ( ID && data.length ) {
		const filteredData = data.find(
			( item ) => parseInt( item?.id ) === parseInt( ID )
		);

		if ( ! filteredData ) {
			return schema;
		}

		const {
			id,
			first_name,
			last_name,
			email,
			username,
			password,
			billing_address,
			shipping_address,
			orders,
			payments,
			subscribe_to_email,
			total_spent,
			total_orders,
			is_paying_customer,
			meta_data,
			subscriptions,
		} = filteredData;

		return {
			id,
			first_name,
			last_name,
			email,
			username,
			password,
			total_spent,
			total_orders,
			orders: orders ?? [],
			payments: payments ?? [],
			subscribe_to_email,
			is_paying_customer,
			billing_address: {
				first_name: billing_address?.first_name
					? billing_address.first_name
					: '',
				last_name: billing_address?.last_name
					? billing_address.last_name
					: '',
				company: billing_address?.company
					? billing_address.company
					: '',
				address_1: billing_address?.address_1
					? billing_address.address_1
					: '',
				address_2: billing_address?.address_2
					? billing_address.address_2
					: '',
				city: billing_address?.city ? billing_address.city : '',
				state: billing_address?.state ? billing_address.state : '',
				postcode: billing_address?.postcode
					? billing_address.postcode
					: '',
				country: billing_address?.country
					? billing_address.country
					: '',
				email: billing_address?.email ? billing_address.email : '',
				phone: billing_address?.phone ? billing_address.phone : '',
			},
			shipping_address: {
				first_name: shipping_address?.first_name
					? shipping_address.first_name
					: '',
				last_name: shipping_address?.last_name
					? shipping_address.last_name
					: '',
				address_1: shipping_address?.address_1
					? shipping_address.address_1
					: '',
				address_2: shipping_address?.address_2
					? shipping_address.address_2
					: '',
				city: shipping_address?.city ? shipping_address.city : '',
				state: shipping_address?.state ? shipping_address.state : '',
				postcode: shipping_address?.postcode
					? shipping_address.postcode
					: '',
				country: shipping_address?.country
					? shipping_address.country
					: '',
				email: shipping_address?.email ? shipping_address.email : '',
				phone: shipping_address?.phone ? shipping_address.phone : '',
			},
			meta_data: {
				items: meta_data?.item,
			},
			subscriptions: subscriptions ?? [],
		};
	}

	return schema;
};
