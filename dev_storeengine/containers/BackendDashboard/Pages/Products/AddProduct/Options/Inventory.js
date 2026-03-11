import React from 'react';
import Checkbox from '@Components/Formik/Checkbox';
import { __ } from '@wordpress/i18n';
import Counter from '@Components/Formik/Counter';

const Inventory = () => {
	return (
		<div
			id="productInventory"
			className="storeengine-content-section  storeengine-content-section__inventory"
		>
			<p className="storeengine-content-section--title">
				{ __( 'Inventory', 'storeengine' ) }
			</p>
			<div className="storeengine-content-section__inventory__actions-section">
				<Checkbox
					title="Track quantity"
					suffix="product-checkbox-reverse"
					name="is-enabled-product-track-quantity"
				/>
				<Counter
					title={ __( 'Available stock', 'storeengine' ) }
					placeholder="01"
					name="create-product.available-stock"
					readOnly={ false }
					suffix="inventory"
				/>
			</div>
		</div>
	);
};

export default Inventory;
