import { __ } from '@wordpress/i18n';

export const initialValues = ( editingPrice ) => {
	const schema = {
		price_name: '',
		price_type: 'onetime',
		price: '',
		compare_price: '',
		expire: false,
		expire_days: 30,
		setup_fee: false,
		setup_fee_name: '',
		setup_fee_price: '',
		setup_fee_type: 'fee',
		trial: false,
		trial_days: 15,
		trial_days_type: 'day',
		payment_duration: 1,
		upgradeable: false,
		payment_duration_type: 'month',
		enable_license_activation_limit: false,
		license_activation_limit: 1,
		down_payment: null,
		installments: null,
	};

	if ( editingPrice?.id ) {
		const { settings, ...restData } = editingPrice;
		const {
			expire,
			expire_days,
			payment_duration,
			payment_duration_type,
			setup_fee,
			setup_fee_name,
			setup_fee_price,
			setup_fee_type,
			trial,
			trial_days,
			upgradeable,
			enable_license_activation_limit,
			license_activation_limit,
			down_payment,
			installments,
		} = settings;

		return {
			...restData,
			id: editingPrice?.id,
			price_name: editingPrice?.price_name,
			price_type: editingPrice?.price_type,
			price: editingPrice?.price,
			compare_price: editingPrice?.compare_price,
			expire,
			expire_days,
			setup_fee,
			setup_fee_name,
			setup_fee_price,
			setup_fee_type,
			trial,
			trial_days,
			payment_duration,
			upgradeable,
			payment_duration_type,
			enable_license_activation_limit,
			license_activation_limit,
			down_payment,
			installments,
		};
	}

	return schema;
};

export const setupFee = [
	{
		value: 'fee',
		label: __( 'Fee', 'storeengine' ),
		disabled: false,
	},
	{
		value: 'discount',
		label: __( 'Discount', 'storeengine' ),
		isDisabled: true,
	},
];

export const paymentDurations = [
	{ value: 'day', label: __( 'Days', 'storeengine' ) },
	{ value: 'week', label: __( 'Weeks', 'storeengine' ) },
	{ value: 'month', label: __( 'Months', 'storeengine' ) },
	{ value: 'year', label: __( 'Years', 'storeengine' ) },
];

export const trialDaysType = [
	{ value: 'day', label: __( 'Days', 'storeengine' ), isDisabled: true },
	{ value: 'week', label: __( 'Weeks', 'storeengine' ), isDisabled: true },
	{ value: 'month', label: __( 'Months', 'storeengine' ), isDisabled: true },
	{ value: 'year', label: __( 'Years', 'storeengine' ), isDisabled: true },
];

export const installmentPeriods = [
	{
		label: __( 'Day(s)', 'storeengine' ),
		value: 'day',
	},
	{
		label: __( 'Week(s)', 'storeengine' ),
		value: 'week',
	},
	{
		label: __( 'Month(s)', 'storeengine' ),
		value: 'month',
	},
	{
		label: __( 'Year(s)', 'storeengine' ),
		value: 'year',
	},
];
