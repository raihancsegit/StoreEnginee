import React from 'react';
import './styles.scss';
import { useFormikContext } from 'formik';
import { __ } from '@wordpress/i18n';

const propTypes = {};
const statusData = {
	completed: __( 'Completed', 'storeengine' ),
	partially_paid: __( 'Partially Paid', 'storeengine' ),
	pending_payment: __( 'Pending Payment', 'storeengine' ),
	payment_confirmed: __( 'Payment Confirmed', 'storeengine' ),
	processing: __( 'Processing', 'storeengine' ),
	on_hold: __( 'On hold', 'storeengine' ),
	shipping: __( 'Shipping', 'storeengine' ),
	refunded: __( 'Refunded', 'storeengine' ),
	cancelled: __( 'Cancelled', 'storeengine' ),
	'auto-draft': __( 'Draft', 'storeengine' ),
	trash: __( 'Trash', 'storeengine' ),
	unpaid: __( 'Unpaid', 'storeengine' ),
	failed: __( 'Payment failed', 'storeengine' ),
	paid: __( 'Paid', 'storeengine' ),
	draft: __( 'Draft', 'storeengine' ),
	publish: __( 'Publish', 'storeengine' ),
};

export default function SubTopBar( { heading, status = false, children } ) {
	return (
		<React.Fragment>
			<div className="storeengine-sub-top-header">
				<div className="storeengine-sub-top-header__title">
					{ heading }{ ' ' }
					{ status && (
						<span
							className={ `storeengine-status storeengine-status--${ status } storeengine-status--topbar` }
						>
							{ statusData[ status ] }
						</span>
					) }
				</div>
				<div className="storeengine-sub-top-header__content">
					{ children }
				</div>
			</div>
		</React.Fragment>
	);
}

SubTopBar.propTypes = propTypes;
