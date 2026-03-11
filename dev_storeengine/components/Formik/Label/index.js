import React from 'react';
import PropTypes from 'prop-types';
import { __ } from '@wordpress/i18n';
import Tooltip from '@Components/Tooltip';
import './styles.scss';

const propTypes = {
	wrapperClassName: PropTypes.string,
	htmlFor: PropTypes.string,
	title: PropTypes.string,
	subtitle: PropTypes.string,
	tooltip: PropTypes.any,
	isRequired: PropTypes.bool,
	isPro: PropTypes.bool,
};

export default function Label( {
	wrapperClassName,
	title,
	subtitle,
	tooltip,
	isRequired = false,
	isPro = false,
	style = {},
	...otherProps
} ) {
	if ( ! title && ! subtitle && ! tooltip ) {
		return null;
	}

	const className = [ 'storeengine-title-container', wrapperClassName ];

	return (
		<div
			className={ className.filter( ( s ) => !! s ).join( ' ' ) }
			style={ style }
		>
			<div className="storeengine-title-subtitle storeengine-mb-2">
				<label className="storeengine-title" { ...otherProps }>
					{ title }
					{ title && ' ' }
					{ title && isRequired && (
						<abbr
							className="storeengine-required"
							title={ __( 'Required', 'storeengine' ) }
						>
							*
						</abbr>
					) }
					{ tooltip && <Tooltip>{ tooltip }</Tooltip> }
				</label>
				{ subtitle && (
					<label
						htmlFor={ otherProps?.htmlFor }
						className="storeengine-sub-title"
					>
						{ subtitle }
					</label>
				) }
			</div>
			{ isPro && (
				<span className="storeengine-pro-label">
					{ __( 'PRO', 'storeengine' ) }
				</span>
			) }
		</div>
	);
}

Label.propTypes = propTypes;
