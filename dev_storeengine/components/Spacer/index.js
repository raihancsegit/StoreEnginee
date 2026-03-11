import React from 'react';
import './styles.scss';

function Spacer( { suffix, width } ) {
	const style = {
		width: `${ width }%`,
	};
	return (
		<div
			className={ `storeengine-spacer-wrapper ${
				suffix && 'storeengine-spacer-wrapper--' + suffix
			}` }
		>
			<div className="storeengine-spacer-inner" style={ style }></div>
		</div>
	);
}

export default Spacer;
