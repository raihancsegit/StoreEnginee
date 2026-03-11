import PropTypes from 'prop-types';
import React from 'react';

import './styles.scss';

const propTypes = {
	type: PropTypes.string,
	icon: PropTypes.string,
};

export default function Tooltip( {
	children,
	className = '',
	style = {},
	type = 'info',
	icon = '',
} ) {
	className = [
		'storeengine-tooltip storeengine-pointer-painted',
		className,
	];
	icon = icon ? icon : 'pro' === type ? 'lock-light' : type;
	return (
		<>
			<div
				className={ className.filter( ( s ) => !! s ).join( ' ' ) }
				style={ style }
			>
				<span
					className={ `storeengine-icon storeengine-flex storeengine-icon--${ icon }` }
					aria-hidden={ true }
				/>
				<span className="storeengine-tooltip__text">{ children }</span>
			</div>
		</>
	);
}

Tooltip.propTypes = propTypes;
