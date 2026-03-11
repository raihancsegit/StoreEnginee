import { __ } from '@wordpress/i18n';
import { get_assets_url, get_route_path } from '@Utils/helper';

/**
 * @type {AddonData[]}
 */
export const addonList = [
	{
		label: __( 'PayPal', 'storeengine' ),
		name: 'paypal',
		details: __(
			'Seamlessly accept payments via PayPal with built-in integration.',
			'storeengine'
		),
		required_plugin: false,
		icon: 'paypal',
		url: get_route_path( {
			page: 'storeengine-settings',
			path: 'payment-method',
			method: 'paypal',
		} ),
		docsUrl: 'https://storeengine.pro/docs/storeengine-paypal-addon',
		is_pro: false,
		color: '#113984',
		tags: [ 'paypal', 'gateway', 'payment' ],
	},
	{
		label: __( 'Stripe', 'storeengine' ),
		name: 'stripe',
		required_plugin: false,
		details: __(
			'Enable Stripe for fast, secure payment processing with no need for external plugins.',
			'storeengine'
		),
		icon: 'stripe',
		url: get_route_path( {
			page: 'storeengine-settings',
			path: 'payment-method',
			method: 'stripe',
		} ),
		docsUrl: 'https://storeengine.pro/docs/storeengine-stripe-addon/',
		is_pro: false,
		color: '#635bff',
		tags: [ 'stripe', 'gateway', 'payment' ],
	},
	{
		label: __( 'Paddle', 'storeengine' ),
		name: 'paddle',
		required_plugin: false,
		details: __(
			'Seamlessly accept payments via Paddle with built-in integration.',
			'storeengine'
		),
		icon: 'paddle',
		url: get_route_path( {
			page: 'storeengine-settings',
			path: 'payment-method',
			method: 'paddle',
		} ),
		docsUrl:
			'https://storeengine.pro/docs/storeengine-paddle-payment-integration/',
		color: '#0e1414',
		tags: [ 'paddle', 'padle', 'gateway', 'payment' ],
	},
	{
		label: __( 'Razorpay', 'storeengine' ),
		name: 'razorpay',
		required_plugin: false,
		details: __(
			'Seamlessly accept payments via Razorpay with built-in integration.',
			'storeengine'
		),
		icon: '',
		svgIcon: get_assets_url( 'images/payment-methods/razorpay.svg' ),
		url: get_route_path( {
			page: 'storeengine-settings',
			path: 'payment-method',
			method: 'razorpay',
		} ),
		docsUrl: 'https://storeengine.pro/docs/storeengine-razorpay-addon/',
		color: '#1364f1',
		tags: [ 'razorpay', 'razor', 'gateway', 'payment', 'india' ],
	},
	{
		label: __( 'Email', 'storeengine' ),
		name: 'email',
		required_plugin: false,
		details: __(
			'Activate email notifications to keep your customers updated automatically.',
			'storeengine'
		),
		icon: 'email',
		url: get_route_path( { page: 'storeengine-settings', path: 'email' } ),
		docsUrl:
			'https://storeengine.pro/docs/storeengine-email-notification-addon/',
		is_pro: false,
		tags: [ 'notification', 'email', 'notify' ],
	},
	{
		label: __( 'Affiliate', 'storeengine' ),
		name: 'affiliate',
		required_plugin: false,
		details: __(
			'Turn on affiliate to track and manage referrals directly within StoreEngine.',
			'storeengine'
		),
		icon: 'affiliate',
		url: get_route_path( {
			page: 'storeengine-settings',
			path: 'affiliate',
		} ),
		docsUrl: 'https://storeengine.pro/docs/storeengine-affiliate-addon',
		is_pro: false,
		tags: [ 'affiliate', 'affiliates', 'marketing', 'referral', 'growth' ],
	},
	{
		label: __( 'Abandoned Cart', 'storeengine' ),
		name: 'abandoned-cart',
		required_plugin: false,
		details: __(
			'Recover lost sales by tracking abandoned carts and sending automated recovery emails.',
			'storeengine'
		),
		icon: 'cart-fill',
		url: get_route_path( {
			page: 'storeengine-settings',
			path: 'abandoned-cart',
		} ),
		docsUrl:
			'https://storeengine.pro/docs/how-to-use-abandoned-cart-checkout-in-storeengine/',
		is_pro: true,
		color: '#635bff',
		tags: [
			'abandoned',
			'cart',
			'recovery',
			'remainder',
			'lost sale',
			'track cart',
			'tracking cart',
			'recovery email',
		],
	},
	{
		label: __( 'Membership', 'storeengine' ),
		name: 'membership',
		required_plugin: false,
		details: __(
			'Enable powerful membership features to control access and sell exclusive content with ease.',
			'storeengine'
		),
		icon: 'membership',
		url: get_route_path( { page: 'storeengine-membership_rules' } ),
		docsUrl:
			'https://storeengine.pro/docs/storeengine-memberships-addon-guide/',
		is_pro: false,
		color: '#00ad6b',
		tags: [
			'membership',
			'member',
			'restrict',
			'content',
			'community',
			'paywall',
			'content dripping',
			'restriction',
			'permission',
			'role',
			'paid membership',
			'subscription',
		],
	},
	{
		label: __( 'Webhooks', 'storeengine' ),
		name: 'webhooks',
		required_plugin: false,
		details: __(
			'Connect external services by enabling webhooks to automate workflows and sync data in real-time.',
			'storeengine'
		),
		icon: 'webhooks',
		url: get_route_path( { page: 'storeengine-webhooks' } ),
		docsUrl: 'https://storeengine.pro/docs/storeengine-webhook-addon/',
		is_pro: false,
		color: '#4a8cff',
		tags: [
			'webhooks',
			'webhook',
			'external service',
			'saas',
			'external',
			'automation',
		],
	},
	{
		label: __( 'Subscription', 'storeengine' ),
		name: 'subscription',
		required_plugin: false,
		details: __(
			'Offer recurring payment options with flexible billing cycles—perfect for subscription products.',
			'storeengine'
		),
		icon: 'subscription',
		url: get_route_path( { page: 'storeengine-subscriptions' } ),
		docsUrl: 'https://storeengine.pro/docs/storeengine-subscription-addon/',
		color: '#FF5000',
		is_pro: false,
		tags: [
			'subscriptions',
			'subscription billing',
			'membership',
			'subscription',
			'software',
			'service',
			'saas',
		],
	},
	{
		label: __( 'Installment Plan', 'storeengine' ),
		name: 'installment-plan',
		required_plugin: false,
		details: __(
			'Let customers pay in flexible installments rather than a single full upfront payment.',
			'storeengine'
		),
		icon: 'installment',
		url: get_route_path( { page: 'storeengine-installment-plans' } ),
		docsUrl:
			'https://storeengine.pro/docs/how-to-use-storeengine-installment-add-on/',
		color: '#6C63FF',
		is_pro: true,
		tags: [
			'payment plan',
			'flexible payment',
			'split payment',
			'deposits',
			'down payment',
			'installments',
		],
	},
	{
		label: __( 'License Management', 'storeengine' ),
		name: 'license-management',
		required_plugin: false,
		details: __(
			'Sell digital products requiring licenses with activation, validation, and update access.',
			'storeengine'
		),
		icon: 'key',
		url: get_route_path( { page: 'storeengine-manage-licenses' } ),
		docsUrl: 'https://storeengine.pro/docs/storeengine-license-management/',
		color: '#1ABC9C',
		is_pro: true,
		tags: [
			'api manager',
			'serial',
			'key',
			'license',
			'plugin license',
			'theme license',
			'software license',
			'digital license',
			'saas',
		],
	},
	{
		label: __( 'Migration Tool', 'storeengine' ),
		name: 'migration-tool',
		required_plugin: false,
		details: __(
			'Migrate products, orders, and customers from WooCommerce to StoreEngine easily.',
			'storeengine'
		),
		icon: 'migration',
		url: get_route_path( { page: 'storeengine-tools', path: 'migration' } ),
		docsUrl:
			'https://storeengine.pro/docs/how-to-use-the-storeengine-migration-add-on/',
		tags: [ 'woocommerce', 'migration', 'woocommerce', 'woo' ],
	},
	{
		label: __( 'Invoice', 'storeengine' ),
		name: 'invoice',
		required_plugin: false,
		details: __(
			'Create, send, and manage professional invoices effortlessly with powerful billing features.',
			'storeengine'
		),
		icon: 'invoice',
		url: get_route_path( {
			page: 'storeengine-settings',
			path: 'invoice',
		} ),
		docsUrl: 'https://storeengine.pro/docs/storeengine-invoice-addon/',
		color: '#c4147e',
		tags: [
			'pdf',
			'invoice',
			'print',
			'chalan',
			'bill',
			'slip',
			'receipt',
			'statement',
		],
	},
	{
		label: __( 'Catalog Mode', 'storeengine' ),
		name: 'catalog-mode',
		required_plugin: false,
		details: __(
			'Catalog Mode hides Add to Cart and checkout, turning your shop into a product catalogue.',
			'storeengine'
		),
		icon: 'catalog',
		url: get_route_path( {
			page: 'storeengine-settings',
			path: 'catalog-mode',
		} ),
		docsUrl: 'https://storeengine.pro/docs/storeengine-catalog-mode-addon/',
		color: '#8226cf',
		tags: [
			'hide price',
			'remove price',
			'remove add to cart',
			'product enquiry',
			'catalog only',
			'product catalog',
			'b2b',
			'quote',
			'request a quote',
		],
	},
	{
		label: __( 'CSV Import/Export', 'storeengine' ),
		name: 'csv',
		required_plugin: false,
		details: __(
			'Import and export products, orders, and other data using simple CSV files.',
			'storeengine'
		),
		icon: 'csv',
		url: get_route_path( {
			page: 'storeengine-tools',
			path: 'export-import',
		} ),
		docsUrl: 'https://storeengine.pro/docs/export-import-features/',
		color: '#00AD6B',
		tags: [
			'csv',
			'excel',
			'export',
			'import',
			'exporter',
			'importer',
			'migrate',
			'product',
			'order',
			'customer',
			'rcp',
			'restrict content pro',
		],
	},
	{
		label: __( 'Order Bumps', 'storeengine' ),
		name: 'order-bumps',
		required_plugin: false,
		details: __(
			'Offer more at checkout, earn more from every order.',
			'storeengine'
		),
		icon: 'coupon',
		url: get_route_path( { page: 'storeengine-order-bumps' } ),
		docsUrl: 'https://storeengine.pro/docs/order-bumps/',
		color: '#0077b6',
		is_pro: true,
		tags: [
			'impulse',
			'offers',
			'checkout',
			'order bumps',
			'bump',
			'funnel',
			'one time offer',
			'sales',
			'upsell',
			'cross-sell',
		],
	},
];

export const filterOptions = [
	{
		slug: 'all',
		title: __( 'All', 'storeengine' ),
	},
	{
		slug: 'active',
		title: __( 'Active', 'storeengine' ),
	},
	{
		slug: 'inactive',
		title: __( 'Inactive', 'storeengine' ),
	},
	{
		slug: 'free',
		title: __( 'Free', 'storeengine' ),
	},
	{
		slug: 'pro',
		title: __( 'Pro', 'storeengine' ),
	},
];
