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

export default function ProductSlugV2( {
	postId,
	defaultValue,
	saveValueHandler,
	label = __( 'Permalink:', 'storeengine' ),
	linkPreview = true,
} ) {
	const [ permalinkArgs, setPermalinkArgs ] = useState( false );
	const [ isOpenEditForm, setOpenEditForm ] = useState( false );
	const [ displayLink, setDisplayLink ] = useState( '' );
	const [ editAblePostName, setEditAblePostName ] = useState( '' );
	const [ loading, setLoading ] = useState( false );

	useEffect( () => {
		makeRequest( 'get_product_slug', {
			ID: postId,
		} ).then( ( res ) => {
			if ( res.data.data ) {
				setPermalinkArgs( res.data.data );
			}
		} );
	}, [ postId ] );

	const onBlurHandler = async () => {
		setLoading( true );
		try {
			if ( permalinkArgs.editable_postname === editAblePostName ) {
				return;
			}
			await makeRequest( 'update_product_slug', {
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
					setEditAblePostName( '' );
				}
			} );
		} catch ( error ) {
			console.warn( error );
		} finally {
			setLoading( false );
		}
	};

	return (
		<div
			id="edit-slug-box"
			className="storeengine-product-slug-v2 storeengine-parmalink-flex"
		>
			<div
				className="sample-permalink"
				id="sample-permalink storeengine-parmalink-flex"
			>
				<div className="sample-permalink--details storeengine-flex storeengine-flex-gap-8">
					<span className="sample-permalink--details-title">
						{ label }
					</span>
					{ /* <a href={defaultValue} target="_blank" rel="noreferrer">
            <span className='storeengine-icon storeengine-icon--go-on'></span>
          </a> */ }
				</div>
				<>
					{ editAblePostName ? (
						<span
							className="editable-post-name storeengine-flex storeengine-flex-gap-8 storeengine-product-slug-title"
							id="editable-post-name"
						>
							<input
								type="text"
								id="new-post-slug"
								value={ editAblePostName }
								onChange={ ( e ) =>
									setEditAblePostName( e.target.value )
								}
								className="storeengine-input"
							/>
							<Button
								preset="transparent"
								icon={
									<span className="storeengine-icon storeengine-icon--check" />
								}
								onClick={ () => onBlurHandler() }
								suffix="edit-permalink"
								size="md"
								isLoading={ loading }
							/>
							<Button
								preset="transparent"
								icon={
									<span className="storeengine-icon storeengine-icon--close" />
								}
								onClick={ () => setEditAblePostName( '' ) }
								suffix="edit-permalink"
								size="md"
							/>
						</span>
					) : (
						<div className="storeengine-flex storeengine-flex-gap-8 storeengine-product-slug-title">
							<span
								className="editable-post-text-name"
								id="editable-post-text-name"
							>
								{ permalinkArgs?.editable_postname }
							</span>
							{ permalinkArgs?.editable_postname && (
								<Button
									preset="transparent"
									icon={
										<span className="storeengine-icon storeengine-icon--edit" />
									}
									onClick={ () =>
										setEditAblePostName(
											permalinkArgs.editable_postname
										)
									}
									suffix="edit-permalink"
									size="sm"
								/>
							) }
						</div>
					) }
				</>
			</div>
		</div>
	);
}

ProductSlugV2.propTypes = propTypes;
