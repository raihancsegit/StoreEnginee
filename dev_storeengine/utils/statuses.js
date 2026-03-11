/**
 * Statuses...
 */

import { __ } from '@wordpress/i18n';
import { hasOwnProperty, ucwords } from '@Utils/helper';

export const makeStatusLabel = ( status ) =>
	ucwords( status.replace( /[-_]/g, ' ' ).replace( /\s+/g, ' ' ) );

const withLabelMaker = ( statuses, status, fallback ) =>
	hasOwnProperty.call( statuses, status )
		? statuses[ status ]
		: fallback || makeStatusLabel( status );

const makeOptions = ( statuses ) =>
	Object.keys( statuses ).map( ( key ) => ( {
		label: statuses[ key ],
		value: key,
	} ) );

// Payment (paid) statuses

export const paymentStatusesMap = {
	unpaid: __( 'Unpaid', 'storeengine' ),
	partially_paid: __( 'Partially Paid', 'storeengine' ),
	on_hold: __( 'On Hold', 'storeengine' ),
	failed: __( 'Payment Failed', 'storeengine' ),
	paid: __( 'Paid', 'storeengine' ),
	refunded: __( 'Refunded', 'storeengine' ),
};

export const getPaymentStatuses = () => paymentStatusesMap;

export const getPaymentStatus = ( status, fallback ) =>
	withLabelMaker( paymentStatusesMap, status, fallback );

export const getPaymentStatusOptions = () => makeOptions( paymentStatusesMap );

// Order statuses.
// @TODO Add all option labels.

export const orderStatusesMap = {
	completed: __( 'Completed', 'storeengine' ),
	pending_payment: __( 'Pending Payment', 'storeengine' ),
	payment_confirmed: __( 'Payment Confirmed', 'storeengine' ),
	processing: __( 'Processing', 'storeengine' ),
	on_hold: __( 'On hold', 'storeengine' ),
	shipping: __( 'Shipping', 'storeengine' ),
	refunded: __( 'Refunded', 'storeengine' ),
	cancelled: __( 'Cancelled', 'storeengine' ),
	draft: __( 'Draft', 'storeengine' ),
	'auto-draft': __( 'Draft', 'storeengine' ),
	trash: __( 'Trash', 'storeengine' ),
};

export const getOrderStatuses = () => orderStatusesMap;

export const getOrderStatus = ( status, fallback ) =>
	withLabelMaker( orderStatusesMap, status, fallback );

export const getOrderStatusOptions = () => makeOptions( orderStatusesMap );

export const allStatuses = { ...paymentStatusesMap, ...orderStatusesMap };

export const getStatusLabel = ( status, fallback ) =>
	withLabelMaker( allStatuses, status, fallback );

// @TODO add subscription & installment options.

// End of file statuses.js.
