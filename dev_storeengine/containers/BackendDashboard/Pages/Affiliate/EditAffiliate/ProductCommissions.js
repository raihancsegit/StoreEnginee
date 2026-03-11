import React from 'react';
import { __ } from '@wordpress/i18n';
import Button from '@Components/Button';

const ProductCommissions = () => {
	return (
		<div className="storeengine-content-section">
			<h3 className="storeengine-heading">
				{ __( 'Product Commissions', 'storeengine' ) }
			</h3>

			<Button
				icon={
					<span className="storeengine-icon storeengine-icon--add" />
				}
				label={ __( 'Add Commissions', 'storeengine' ) }
				type="button"
				preset="blue"
			/>
		</div>
	);
};

export default ProductCommissions;
