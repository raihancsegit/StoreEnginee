import React from 'react';
import { __, sprintf } from '@wordpress/i18n';
import { useFormikContext } from 'formik';
import Currency from '@Components/Currency';
import './styles.scss';

const CustomerPurchases = () => {
	const { values } = useFormikContext();

	return (
		<div className="storeengine-content-section">
			<p className="storeengine-heading">
				{ __( 'Total Purchase', 'storeengine' ) }
			</p>

			<div className="storeengine-purchase-list-items">
				{ values.total_spent > 0 ? (
					<span>
						{ __( 'Total Purchase:', 'storeengine' ) }{ ' ' }
						<Currency value={ values.total_spent } />{ ' ' }
					</span>
				) : (
					<span>
						{ __( 'Awaiting First Purchase', 'storeengine' ) }
					</span>
				) }
			</div>
		</div>
	);
};

export default CustomerPurchases;
