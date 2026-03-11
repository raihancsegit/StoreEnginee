export const getCouponInitialValues = ( id = null, data = [] ) => {
	const schema = {
		title: '',
		content: '',
		status: 'publish',
		coupon_set_end_date_time: false,
		meta: {
			_storeengine_coupon_name: '',
			_storeengine_coupon_type: 'percentage',
			_storeengine_coupon_valid_customers: [],
			_storeengine_coupon_valid_prices: [],
			_storeengine_coupon_amount: 10,
			_storeengine_coupon_time_type: 'forever_time',
			_storeengine_coupon_start_date_time: {
				date: '',
				time: '',
				timezone: '',
			},
			_storeengine_coupon_end_date_time: {
				date: '',
				time: '',
				timezone: '',
			},
			_storeengine_coupon_type_of_min_requirement: 'none',
			_storeengine_coupon_usage_limit: '',
			_storeengine_coupon_customer_usage_limit: 1, // default 1.
			_storeengine_coupon_min_purchase_quantity: 0,
			_storeengine_coupon_min_purchase_amount: 0,
			_storeengine_coupon_who_can_use: 'allCustomer',
		},
		select_items: [],
	};

	if ( id && data && data.length ) {
		data = data.filter(
			( item ) => parseInt( item.id ) === parseInt( id )
		);

		const { title, content, status, meta, select_items } = data[ 0 ];

		const {
			_storeengine_coupon_name,
			_storeengine_coupon_type,
			_storeengine_coupon_amount,
			_storeengine_coupon_time_type,
			_storeengine_coupon_start_date_time,
			_storeengine_coupon_end_date_time,
			_storeengine_coupon_usage_limit = '',
			_storeengine_coupon_customer_usage_limit = '',
			_storeengine_coupon_type_of_min_requirement,
			_storeengine_coupon_min_purchase_quantity,
			_storeengine_coupon_min_purchase_amount,
			_storeengine_coupon_who_can_use,
			_storeengine_coupon_valid_customers,
			_storeengine_coupon_valid_prices,
		} = meta;

		return {
			id,
			title: title.rendered,
			content: content.rendered,
			status,
			meta: {
				_storeengine_coupon_name,
				_storeengine_coupon_type,
				_storeengine_coupon_amount,
				_storeengine_coupon_time_type,
				_storeengine_coupon_start_date_time,
				_storeengine_coupon_end_date_time,
				_storeengine_coupon_valid_customers,
				_storeengine_coupon_valid_prices,
				_storeengine_coupon_usage_limit:
					_storeengine_coupon_usage_limit > 0
						? _storeengine_coupon_usage_limit
						: '',
				_storeengine_coupon_customer_usage_limit:
					_storeengine_coupon_customer_usage_limit > 0
						? _storeengine_coupon_customer_usage_limit
						: '',
				_storeengine_coupon_type_of_min_requirement,
				_storeengine_coupon_min_purchase_quantity,
				_storeengine_coupon_min_purchase_amount,
				_storeengine_coupon_who_can_use,
			},
			select_items: select_items ?? [],
		};
	}

	return schema;
};
