import { useFormikContext } from 'formik';
import React from 'react';
import Gallery from '@Components/UploadImage/Gallery';
import { __ } from '@wordpress/i18n';

const Images = () => {
	const { values, setFieldValue } = useFormikContext();
	const gallery = [
		...( values?.meta?._storeengine_product_gallery_ids ?? [] ),
	];
	return (
		<div
			id="media"
			className="storeengine-content-section storeengine-content-section--media"
		>
			<p className="storeengine-heading">
				{ __( 'Gallery', 'storeengine' ) }
			</p>

			<Gallery
				name="meta._storeengine_product_gallery_ids"
				value={
					values.featured_media
						? [ values.featured_media, ...gallery ]
						: gallery
				}
				saveValueHandler={ setFieldValue }
				featureImage={ true }
			/>
		</div>
	);
};

export default Images;
