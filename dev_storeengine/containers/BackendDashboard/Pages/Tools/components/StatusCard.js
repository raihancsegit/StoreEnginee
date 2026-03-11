import React from 'react';
import PropTypes from 'prop-types';
import Tooltip from '@Components/Tooltip';

const propTypes = {
	title: PropTypes.string,
	value: PropTypes.string || PropTypes.bool,
	hint: PropTypes.string,
};

function StatusCard( { title, value, hint = null } ) {
	return (
		<>
			<div className="status-item">
				<div className="item-label">
					{ title }
					<span>:</span>
					{ hint && <Tooltip>{ hint }</Tooltip> }
				</div>
				<div className="item-data">
					{ true === value ? (
						<span
							className="storeengine-icon storeengine-icon--custom-check"
							aria-hidden={ true }
						/>
					) : false === value ? (
						<span
							className="storeengine-icon storeengine-icon--close"
							aria-hidden={ true }
						/>
					) : (
						value
					) }
				</div>
			</div>
		</>
	);
}

StatusCard.propTypes = propTypes;

export default React.memo( StatusCard );
