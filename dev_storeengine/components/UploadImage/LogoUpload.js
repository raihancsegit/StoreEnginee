import React, { useEffect, useState } from 'react';
import { API, plugin_root_url, runUploader } from '@Utils/helper';
import Button from '../Button';
import PropTypes from 'prop-types';
import { __, sprintf } from '@wordpress/i18n';

import './styles/logoUpload.scss';

const propTypes = {
	name: PropTypes.string,
	value: PropTypes.number,
	saveValueHandler: PropTypes.func,
	imageSize: PropTypes.string,
	supportedFile: PropTypes.string,
};

export default function LogoUpload( props ) {
	const {
		value = 0,
		name = '',
		saveValueHandler = () => {},
		imageSize = '700x430 pixels',
		supportedFile = '.jpg, .jpeg, .gif, .png',
	} = props;

	const [ attachment, setAttachment ] = useState( {} );

	useEffect( () => {
		if ( value ) {
			API.get( `wp/v2/media/${ value }` ).then( ( res ) => {
				setAttachment( { url: res.data.source_url } );
			} );
		} else {
			setAttachment( {} );
		}
	}, [ value ] );

	const LogoUploadHandler = ( e ) => {
		e.preventDefault();
		runUploader().then( ( res ) => {
			saveValueHandler( name, res.id );
			setAttachment( res );
		} );
	};

	const removeFeaturedImage = () => {
		saveValueHandler( name, 0 );
		setAttachment( {} );
	};

	return (
		<React.Fragment>
			<div className="storeengine-upload-logo">
				<div className="storeengine-upload-logo__entry-left">
					{ Object.keys( attachment ).length === 0 ? (
						<div className="storeengine-upload-logo__entry-left-empty">
							<div className="storeengine-upload-empty-image-wrap">
								<img
									src={
										plugin_root_url +
										'assets/images/thumbnail-placeholder-icon.svg'
									}
									alt={ __( 'Upload' ) }
								/>
							</div>
						</div>
					) : (
						<>
							{ Object.keys( attachment ).length > 0 && (
								<div
									className="storeengine-upload-logo-wrap"
									style={ {
										backgroundImage: `url(${ attachment.url })`,
										backgroundRepeat: 'no-repeat',
										backgroundSize: 'contain',
										backgroundPosition: 'center center',
									} }
								/>
							) }
						</>
					) }
				</div>

				<div className="storeengine-upload-logo__entry-right">
					<div className="storeengine-flex storeengine-flex-gap-8">
						<Button
							type="button"
							onClick={ ( e ) => LogoUploadHandler( e ) }
							size="sm"
							label={
								Object.keys( attachment ).length > 0
									? __( 'Change', 'storeengine' )
									: __( 'Upload', 'storeengine' )
							}
						/>
						{ Object.keys( attachment ).length > 0 && (
							<Button
								onClick={ removeFeaturedImage }
								type="button"
								preset="transparent"
								border="gray"
								size="sm"
								label={ __( 'Remove', 'storeengine' ) }
							/>
						) }
					</div>

					<div className="storeengine-title-subtitle">
						<p className="storeengine-sub-title-light">
							{ supportedFile }
						</p>
						<p className="storeengine-sub-title-light">
							{ sprintf(
								// translators: %s. Image size text.
								__( 'Recommended size: %s', 'storeengine' ),
								imageSize
							) }
						</p>
					</div>
				</div>
			</div>
		</React.Fragment>
	);
}

LogoUpload.propTypes = propTypes;
