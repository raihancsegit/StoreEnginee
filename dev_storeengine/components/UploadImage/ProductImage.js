import { useState, useEffect } from 'react';
import { API, plugin_root_url } from '@Utils/helper';
import { __ } from '@wordpress/i18n';

import './styles/productImage.scss';

const ProductImage = ( { singleFeaturedMedia, title } ) => {
	const [ imageUrl, setImageUrl ] = useState( '' );

	useEffect( () => {
		if ( singleFeaturedMedia ) {
			API.get( `wp/v2/media/${ singleFeaturedMedia }` )
				.then( ( res ) => {
					setImageUrl( res.data.source_url );
				} )
				.catch( ( error ) => {
					console.error( error );
				} );
		}
	}, [ singleFeaturedMedia ] );

	return imageUrl ? (
		<img
			src={ imageUrl }
			alt={ title }
			className="storeengine-product-image"
		/>
	) : (
		<img
			src={ plugin_root_url + 'assets/images/imagePlaceHolder.svg' }
			alt={ __( 'Placeholder Image', 'storeengine' ) }
		/>
	);
};

export default ProductImage;
