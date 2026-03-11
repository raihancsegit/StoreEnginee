import React from 'react';
import { __ } from '@wordpress/i18n';
import Tooltip from '@Components/Tooltip';
import { Field, useFormikContext } from 'formik';
import SwitchControl from '@Components/Formik/Checkbox/SwitchControl';

import './../styles.scss';
import ProductSlugV2 from '@Components/PostTitle/ProductSlugV2';

const Publishing = () => {
	const { values, setFieldValue } = useFormikContext();

	return (
		<div className="storeengine-content-section storeengine-content-section--product-organize">
			<div
				className={ `storeengine-checkbox-content storeengine-flex-justify-between storeengine-mb-6` }
			>
				<p className="storeengine-sub-title-bold storeengine-sub-title-bold--hide-product storeengine-flex storeengine-flex-align-center storeengine-flex-gap-8">
					{ __( 'Hide This Product', 'storeengine' ) }
					<Tooltip>
						{ __(
							'Hide this product from public view for now.',
							'storeengine'
						) }
					</Tooltip>
				</p>
				<Field
					type="checkbox"
					name="meta._storeengine_product_hide"
					component={ SwitchControl }
				/>
			</div>

			<div className="inside">
				<ProductSlugV2
					label={ __( 'Slug:', 'storeengine' ) }
					linkPreview={ false }
					postId={ values.id }
					name="slug"
					postTitle={ values.title }
					defaultValue={ values.link }
					saveValueHandler={ setFieldValue }
				/>
			</div>

			{ /* <Select
				title={ __( 'Saved Template', 'storeengine' ) }
				placeholder={ 'Default' }
			/>
			<Button
				label={ __( 'Add New Tempalte', 'storeengine' ) }
				icon={
					<span className="storeengine-icon storeengine-icon--add" />
				}
				preset="transparent"
				suffix="add-new-template"
			/> */ }
		</div>
	);
};

export default Publishing;
