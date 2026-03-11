import React, { useEffect, useState } from 'react';
import Button from '@Components/Button';
import PropTypes from 'prop-types';
import { __ } from '@wordpress/i18n';
import { makeRequest } from '@Utils/helper';
import './styles.scss';

const propTypes = {
	postId: PropTypes.number.isRequired,
	postTitle: PropTypes.string,
	defaultValue: PropTypes.string,
	saveValueHandler: PropTypes.func.isRequired,
};

export default function ProductSlug( {
	postId,
	defaultValue,
	saveValueHandler,
} ) {
	const [ permalinkArgs, setPermalinkArgs ] = useState( false );
	const [ isOpenEditForm, setOpenEditForm ] = useState( false );
	const [ displayLink, setDisplayLink ] = useState( '' );
	const [ editAblePostName, setEditAblePostName ] = useState( '' );

	useEffect( () => {
		makeRequest( 'get_product_slug', {
			ID: postId,
		} ).then( ( res ) => {
			if ( res.data.data ) {
				setPermalinkArgs( res.data.data );
			}
		} );
	}, [ postId ] );

	const editClickHandler = () => {
		if ( permalinkArgs.display_link && permalinkArgs.editable_postname ) {
			const [ display_link ] = permalinkArgs.display_link.split(
				permalinkArgs.editable_postname
			);
			setDisplayLink( display_link );
			setEditAblePostName( permalinkArgs.editable_postname );
			setPermalinkArgs( { ...permalinkArgs, display_link } );
		}
		setOpenEditForm( true );
	};

	const okClickHandler = () => {
		makeRequest( 'update_product_slug', {
			ID: postId,
			new_title: permalinkArgs.post_name,
			new_slug: editAblePostName,
		} ).then( ( res ) => {
			if ( res.data.data ) {
				setPermalinkArgs( res.data.data );
				if ( res.data.data.post_name ) {
					saveValueHandler( 'slug', res.data.data.post_name );
				}
				setOpenEditForm( false );
			}
		} );
	};

	const cancelClickHandler = () => {
		setPermalinkArgs( { ...permalinkArgs, display_link: displayLink } );
		setOpenEditForm( false );
	};

	return (
		<div
			id="edit-slug-box"
			className="storeengine-product-slug storeengine-parmalink-flex"
		>
			{ permalinkArgs.display_link && (
				<>
					<strong>{ __( 'Permalink:', 'storeengine' ) }</strong>
					<span id="sample-permalink storeengine-parmalink-flex">
						<a
							href={ defaultValue }
							target="_blank"
							rel="noreferrer"
						>
							{ permalinkArgs.display_link }
						</a>
						{ isOpenEditForm && (
							<span id="editable-post-name">
								<input
									type="text"
									id="new-post-slug"
									value={ editAblePostName }
									onChange={ ( e ) =>
										setEditAblePostName( e.target.value )
									}
									className="storeengine-input"
								/>
							</span>
						) }
					</span>
					{ permalinkArgs.change_permalink ? (
						<a
							href={ permalinkArgs.change_permalink }
							target="_blank"
							className="button button-small"
							rel="noreferrer"
						>
							{ __( 'Change Permalink', 'storeengine' ) }
						</a>
					) : (
						<React.Fragment>
							{ isOpenEditForm ? (
								<div className="storeengine-parmalink-btn-flex">
									<Button
										label={ __( 'OK', 'storeengine' ) }
										type="button"
										onClick={ okClickHandler }
										preset="light-blue"
										size="sm"
										suffix="permalink"
									/>
									<Button
										type="button"
										preset="light-red"
										size="sm"
										onClick={ cancelClickHandler }
										label={ __( 'Cancel', 'storeengine' ) }
										suffix="permalink"
									/>
								</div>
							) : (
								<>
									<Button
										label={ __( 'Edit', 'storeengine' ) }
										type="button"
										onClick={ editClickHandler }
										preset="light-blue"
										size="sm"
										suffix="permalink"
									/>
								</>
							) }
						</React.Fragment>
					) }
				</>
			) }
		</div>
	);
}

ProductSlug.propTypes = propTypes;
