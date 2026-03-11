import React from 'react';
import Text from '@Components/Formik/Text';
import Textarea from '@Components/Formik/Textarea';
import { __ } from '@wordpress/i18n';

const BasicSEO = () => {
	return (
		<div
			id="basicSEO"
			className="storeengine-content-section storeengine-content-section__basic-seo"
		>
			<p className="storeengine-heading">
				{ __( 'Basic SEO', 'storeengine' ) }
			</p>
			<div className="storeengine-result-preview">
				<h4 className="storeengine-result-preview--title">
					{ __( 'Product title', 'storeengine' ) }
				</h4>
				<p className="storeengine-result-preview--url">
					https://example.com/product-name
				</p>
				<p className="storeengine-result-preview--description">
					{ __(
						'Perfect fit, Premium Quality t-shirt that offers a much smoother, silky feel and more structured, mid-weight fit than the regular t-shirts .',
						'storeengine'
					) }
				</p>
			</div>
			<div className="storeengine-content-section__basic-seo--form-control">
				<Text
					title={ __( 'SEO site title', 'storeengine' ) }
					prefix="seo-title"
					placeholder="Add site title here"
					name="seoTitle"
					readOnly={ false }
				/>
				<Textarea
					title={ __( 'SEO site description', 'storeengine' ) }
					placeholder="Write your product description"
					name="seoDescription"
					readOnly={ false }
				/>
			</div>
		</div>
	);
};

export default BasicSEO;
