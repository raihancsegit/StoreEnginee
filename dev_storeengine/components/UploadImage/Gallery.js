import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { __ } from '@wordpress/i18n';
import Button from '@Components/Button';
import { API, runUploader } from '@Utils/helper';
import { SortableContainer, SortableElement } from 'react-sortable-hoc';
import { arrayMoveImmutable as arrayMove } from 'array-move';

import './styles/gallery.scss';
const propTypes = {
	name: PropTypes.string,
	value: PropTypes.array,
	saveValueHandler: PropTypes.func,
	featureImage: PropTypes.bool, // Added featureImage prop
};

const SortableItem = SortableElement(
	( { attachment, removeImage, isFeature } ) => (
		<div
			className={ `storeengine-gallery__image ${
				isFeature
					? 'storeengine-gallery__feature-image'
					: 'storeengine-gallery__all-image'
			}` }
		>
			<img src={ attachment.url } alt="" />
			<Button
				type="button"
				icon={
					<span className="storeengine-icon storeengine-icon--close" />
				}
				onClick={ () => removeImage( attachment.id ) }
				suffix="delete"
				size="sm"
				preset="light-red"
			/>
			<span className="storeengine-icon storeengine-icon--drag" />
			{ isFeature && (
				<div className="storeengine-gallery__feature-label">
					{ __( 'Feature Image', 'storeengine' ) }
				</div>
			) }
		</div>
	)
);

const SortableList = SortableContainer(
	( { items, removeImage, uploadImageHandler, featureImage } ) => (
		<div className="storeengine-gallery__list">
			{ items.map( ( attachment, index ) => (
				<SortableItem
					key={ `item-${ index }` }
					index={ index }
					attachment={ attachment }
					removeImage={ removeImage }
					isFeature={ featureImage && index === 0 }
				/>
			) ) }

			<div className="storeengine-gallery__action">
				<Button
					onClick={ uploadImageHandler }
					label={ `${
						items.length === 0
							? __( 'Upload', 'storeengine' )
							: __( 'Add', 'storeengine' )
					}` }
					suffix="uploader"
					preset="white"
				/>
			</div>
		</div>
	)
);

const Gallery = ( props ) => {
	const {
		value,
		name = '',
		saveValueHandler = () => {},
		featureImage = false,
	} = props;
	const [ attachments, setAttachments ] = useState( [] );

	useEffect( () => {
		const fetchAttachments = async () => {
			const fetchedAttachments = await Promise.all(
				value.map( ( id ) => API.get( `wp/v2/media/${ id }` ) )
			);
			setAttachments(
				fetchedAttachments.map( ( res ) => ( {
					id: res.data.id,
					url: res.data.source_url,
				} ) )
			);
		};

		if ( value.length > 0 ) {
			fetchAttachments();
		}
	}, [ value ] );

	const updateGallery = ( galleryItems ) => {
		const attachmentIds = galleryItems.map( ( image ) => image.id );
		let featured_media = 0;

		if ( attachmentIds.length ) {
			featured_media = attachmentIds.shift();
		}
		saveValueHandler( 'featured_media', featured_media );
		saveValueHandler( name, attachmentIds );
	};

	const uploadImageHandler = ( e ) => {
		e.preventDefault();
		runUploader( {}, true ).then( ( res ) => {
			let newImages;

			if ( attachments.length > 0 ) {
				newImages = res
					.filter(
						( image ) =>
							! attachments.some(
								( attachment ) =>
									parseInt( attachment?.id ) ===
									parseInt( image?.id )
							)
					)
					.map( ( image ) => ( {
						id: image.id,
						url: image.url,
					} ) );
			} else {
				newImages = res.map( ( image ) => ( {
					id: image.id,
					url: image.url,
				} ) );
			}

			const updatedAttachments = [ ...attachments, ...newImages ];
			setAttachments( updatedAttachments );
			updateGallery( [ ...updatedAttachments ] );
		} );
	};

	const removeImage = ( id ) => {
		const updatedAttachments = attachments.filter(
			( image ) => image.id !== id
		);
		setAttachments( updatedAttachments );
		updateGallery( [ ...updatedAttachments ] );
	};

	const onSortEnd = ( { oldIndex, newIndex } ) => {
		const sortedAttachments = arrayMove( attachments, oldIndex, newIndex );
		setAttachments( sortedAttachments );
		updateGallery( [ ...sortedAttachments ] );
	};

	return (
		<div className="storeengine-gallery">
			<SortableList
				items={ attachments }
				onSortEnd={ onSortEnd }
				removeImage={ removeImage }
				uploadImageHandler={ uploadImageHandler }
				axis="xy"
				useDragHandle={ false }
				featureImage={ featureImage }
			/>
		</div>
	);
};

Gallery.propTypes = propTypes;
export default Gallery;
