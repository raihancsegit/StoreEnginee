import React from 'react';
import { __ } from '@wordpress/i18n';
import { useFormikContext } from 'formik';
import Categories from '@Components/Term/Categories';
import Tags from '@Components/Term/Tags';
import StoreEngineSeparator from '@Components/StoreEngineSeparator';

const ProductOrganize = () => {
	const { values, setFieldValue } = useFormikContext();

	return (
		<div id="productTemplate" className="storeengine-content-section">
			<h3 className="storeengine-heading">
				{ __( 'Product Organize', 'storeengine' ) }
			</h3>
			<Categories
				label={ __( 'Product Category', 'storeengine' ) }
				values={ values.storeengine_product_category }
				name={ 'storeengine_product_category' }
				autoInsert={ true }
				saveValueHandler={ setFieldValue }
				type="product"
			/>
			<StoreEngineSeparator isTop={ true } isBottom={ true } />
			<Tags
				label={ __( 'Product Tags', 'storeengine' ) }
				values={ values.storeengine_product_tag }
				saveValueHandler={ setFieldValue }
				type="product"
			/>
		</div>
	);
};

export default ProductOrganize;
