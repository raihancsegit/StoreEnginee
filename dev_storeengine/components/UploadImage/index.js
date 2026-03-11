import React, { useEffect, useState } from 'react';
import { API, plugin_root_url, runUploader, sliceString } from '@Utils/helper';
import Button from '../Button';
import PropTypes from 'prop-types';
import { __ } from '@wordpress/i18n';

import './styles/styles.scss';

const propTypes = {
	name: PropTypes.string,
	value: PropTypes.oneOfType( [
		PropTypes.number,
		PropTypes.arrayOf( PropTypes.number ),
	] ),
	saveValueHandler: PropTypes.func,
	imageSize: PropTypes.string,
	supportedFile: PropTypes.string,
	isMulti: PropTypes.bool,
	isSingle: PropTypes.bool,
};

export default function UploadImage( props ) {
	const {
		value = [],
		name = '',
		saveValueHandler = () => {},
		imageSize = '700x430 pixels',
		supportedFile = '.jpg, .jpeg, .gif, .png',
		isMulti = false,
		isSingle = false,
		uploadBtnLabel = '',
		isButtonLabelBlank = false,
	} = props;
	const [ attachment, setAttachment ] = useState( [] );

	const uploadedAttachment = plugin_root_url + 'assets/images/importFile.svg';

	useEffect( () => {
		const handleImageResponse = async () => {
			if ( isSingle && value ) {
				const imageResponse = await API.get( `wp/v2/media/${ value }` );
				if ( imageResponse.data || imageResponse.data.length ) {
					const image = {
						id: imageResponse.data.id,
						url:
							imageResponse.data.media_type === 'image'
								? imageResponse.data.source_url
								: uploadedAttachment,
						name: sliceString(
							imageResponse.data.title.rendered,
							15
						),
						size: formatFileSize(
							imageResponse.data.media_details.filesize || 0
						),
					};
					setAttachment( image );
				}
			} else if ( value.length > 0 ) {
				Promise.all(
					value.map( ( id ) => API.get( `wp/v2/media/${ id }` ) )
				).then( ( responses ) => {
					const images = responses.map( ( res ) => ( {
						id: res.data.id,
						url:
							res.data.media_type === 'image'
								? res.data.source_url
								: uploadedAttachment,
						name: sliceString( res.data.title.rendered, 15 ),
						size: formatFileSize(
							res.data.media_details.filesize || 0
						),
					} ) );
					setAttachment( images );
				} );
			} else {
				setAttachment( [] );
			}
		};
		handleImageResponse();
	}, [ value, isSingle ] );

	const uploadImageHandler = ( e ) => {
		e.preventDefault();
		runUploader( {}, isMulti ).then( ( res ) => {
			if ( isMulti ) {
				const newImages = res.map( ( image ) => ( {
					id: image.id,
					url:
						image.media_type === 'image'
							? image.url
							: uploadedAttachment,
					name: sliceString( image.name, 15 ),
					size: formatFileSize( image.size || 0 ),
				} ) );
				const updatedAttachments = [ ...attachment, ...newImages ];
				const updatedIds = [
					...value,
					...newImages.map( ( image ) => image.id ),
				];
				saveValueHandler( name, updatedIds );
				setAttachment( updatedAttachments );
			} else if ( isSingle ) {
				const newImage = {
					id: res.id,
					url:
						res.media_type === 'image'
							? res.url
							: uploadedAttachment,
					name: sliceString( res.name, 15 ),
					size: formatFileSize( res.size || 0 ),
				};
				saveValueHandler( name, res.id );
				setAttachment( newImage );
			} else {
				const newImage = {
					id: res.id,
					url:
						res.media_type === 'image'
							? res.url
							: uploadedAttachment,
					name: sliceString( res.name, 15 ),
					size: formatFileSize( res.size || 0 ),
				};
				saveValueHandler( name, [ res.id ] );
				setAttachment( [ newImage ] );
			}
		} );
	};

	const removeImageHandler = ( id ) => {
		if ( isSingle ) {
			saveValueHandler( name, 0 );
			setAttachment( [] );
			return;
		}
		const updatedAttachments = attachment.filter(
			( image ) => image.id !== id
		);
		const updatedIds = updatedAttachments.map( ( image ) => image.id );
		saveValueHandler( name, updatedIds );
		setAttachment( updatedAttachments );
	};

	const formatFileSize = ( size ) =>
		( size / 1024 ).toFixed( size >= 1024 * 1024 ? 2 : 0 ) +
		( size >= 1024 * 1024 ? ' MB' : ' KB' );

	const dynamicLabel =
		isMulti && attachment.length > 0
			? __( 'Add More Files', 'storeengine' )
			: attachment.length > 0
			? __( 'Replace Downloads', 'storeengine' )
			: __( 'Add Downloads', 'storeengine' );

	const newAttachment = Array.isArray( attachment )
		? attachment[ 0 ]
		: attachment;
	return (
		<React.Fragment>
			<div className="storeengine-upload-image">
				<div className="storeengine-upload-image__entry-top">
					<div className="storeengine-multi-upload-container">
						{ isMulti ? (
							attachment &&
							attachment.map( ( attachment ) => (
								<div
									className="storeengine-multi-upload-container__item storeengine-flex storeengine-pb-6"
									key={ attachment.id }
								>
									<div className="storeengine-multi-upload-container__item__details">
										<div
											className="storeengine-upload-image-wrap"
											style={ {
												backgroundImage: `url(${ attachment.url })`,
												backgroundRepeat: 'no-repeat',
												backgroundSize: 'contain',
												backgroundPosition:
													'center center',
											} }
										></div>
										<div className="storeengine-title-subtitle">
											<span className="storeengine-title">
												{ attachment.name }
											</span>
											<span className="storeengine-sub-title">
												{ attachment.size }
											</span>
										</div>
									</div>

									<Button
										onClick={ () =>
											removeImageHandler( attachment.id )
										}
										type="button"
										icon={
											<span className="storeengine-icon storeengine-icon--trash"></span>
										}
										preset="transparent"
										suffix="delete"
									/>
								</div>
							) )
						) : attachment.length === 0 ? (
							<div className="storeengine-upload-image__entry-left-empty">
								<div className="storeengine-upload-empty-image-wrap">
									<img
										src={
											plugin_root_url +
											'assets/images/imagePlaceHolder.svg'
										}
										alt="upload"
									/>
									<span>
										{ __( 'Upload Image', 'storeengine' ) }
									</span>
								</div>
							</div>
						) : (
							<div
								className="storeengine-upload-image-wrap"
								style={ {
									backgroundImage: `url(${ newAttachment.url })`,
									backgroundRepeat: 'no-repeat',
									backgroundSize: 'contain',
									backgroundPosition: 'center center',
								} }
							>
								<div className="storeengine-title-subtitle">
									<span className="storeengine-title">
										{ newAttachment.name }
									</span>
									<span className="storeengine-sub-title">
										{ newAttachment.size }
									</span>
								</div>
								<Button
									onClick={ () =>
										removeImageHandler( newAttachment.id )
									}
									type="button"
									icon={
										<span className="storeengine-icon storeengine-icon--trash"></span>
									}
								/>
							</div>
						) }
					</div>
				</div>

				<div
					className={ `${
						isButtonLabelBlank
							? `storeengine-upload-image__entry-bottom--blank`
							: 'storeengine-upload-image__entry-bottom'
					} storeengine-mt-4` }
				>
					<Button
						type="button"
						onClick={ ( e ) => uploadImageHandler( e ) }
						preset="light-blue"
						size="sm"
						label={ uploadBtnLabel ? uploadBtnLabel : dynamicLabel }
					/>
				</div>
			</div>
		</React.Fragment>
	);
}

UploadImage.propTypes = propTypes;
