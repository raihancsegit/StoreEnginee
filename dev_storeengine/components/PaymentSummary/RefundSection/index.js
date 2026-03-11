import React from 'react';
import { OrderCurrency } from '..';
import { __, sprintf, _x } from '@wordpress/i18n';
import Tooltip from '@Components/Tooltip';
import moment from 'moment';
import { useFormikContext } from 'formik';

const RefundSection = () => {
	const { values } = useFormikContext();
	return (
		<div
			className="storeengine-content-section__payment-summary--details storeengine-flex"
			style={ {
				padding: '16px 0',
				borderBottom: '1px solid var(--storeengine-border-color)',
				flexDirection: 'column',
				alignItems: 'end',
			} }
		>
			{ values?.refunds?.map( ( refund ) => (
				<div
					key={ refund.id }
					className="storeengine-flex storeengine-content-section__payment-summary--refund-item"
				>
					<span className="storeengine-sub-title-bold">
						{ sprintf(
							// translators: %s: Refund ID.
							__( `Refund #%d`, 'storeengine' ),
							refund.id
						) }
						<Tooltip className="order-refund-by">
							<div className="refund-details">
								<time
									className="refund-time storeengine-block storeengine-mt-2"
									dateTime={ moment
										.utc( refund.created_at )
										.local()
										.toISOString() }
								>
									{ moment
										.utc( refund.created_at )
										.local()
										.format( 'MMMM DD, YYYY h:mm A' ) }
								</time>
								<h5 className="refund-by storeengine-mb-2 storeengine-mt-2">
									{ sprintf(
										// translators: %s. Refund by user (name).
										_x(
											'by %s',
											'refund issued by',
											'storeengine'
										),
										refund.refund_by.display_name
									) }
								</h5>
								<p className="refund-reason storeengine-mb-2">
									{ sprintf(
										// translators: %s. Refund reason.
										_x(
											'Reason: %s',
											'Refund reason.',
											'storeengine'
										),
										refund.reason
									) }
								</p>
							</div>
						</Tooltip>
					</span>
					<span
						className="storeengine-sub-title-bold"
						style={ { marginInlineStart: '.25em' } }
					>
						<OrderCurrency amount={ refund?.amount } />
					</span>
				</div>
			) ) }
		</div>
	);
};

export default RefundSection;
