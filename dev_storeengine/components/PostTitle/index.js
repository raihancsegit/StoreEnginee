import React from 'react';
import PropTypes from 'prop-types';
import ProductSlug from './ProductSlug';
import { decodeHtmlEntities } from '@Utils/helper';

const propTypes = {
	name: PropTypes.string.isRequired,
	postId: PropTypes.number,
	//postId: PropTypes.number.isRequired,
	defaultValue: PropTypes.string.isRequired,
	permalink: PropTypes.string,
	saveValueHandler: PropTypes.func.isRequired,
	onBlurHandler: PropTypes.func,
};

const PostTitle = ( {
	postId,
	id,
	name,
	label,
	defaultValue,
	permalink,
	saveValueHandler,
	onBlurHandler = () => {},
} ) => {
	return (
		<>
			<input
				type="text"
				name={ name }
				id={ id }
				size="30"
				value={ decodeHtmlEntities( defaultValue ) }
				className="storeengine-input"
				onChange={ ( e ) => saveValueHandler( name, e.target.value ) }
				placeholder={ label }
				onBlur={ onBlurHandler }
			/>
			{ permalink && (
				<div className="inside">
					<ProductSlug
						postId={ postId }
						name="slug"
						postTitle={ defaultValue }
						defaultValue={ permalink }
						saveValueHandler={ saveValueHandler }
					/>
				</div>
			) }
		</>
	);
};

PostTitle.propTypes = propTypes;
export default PostTitle;
