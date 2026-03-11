import React from 'react';
import PropTypes from 'prop-types';
import './styles.scss';

const propTypes = {
	isTop: PropTypes.bool,
	isBottom: PropTypes.bool,
};

const StoreEngineSeparator = ( { isTop = false, isBottom = false } ) => {
	const storeengineSeparator = `storeengine-separator ${
		isTop && 'storeengine-separator--top'
	} ${ isBottom && 'storeengine-separator--bottom' }`;

	return <div className={ storeengineSeparator }></div>;
};

export default StoreEngineSeparator;
StoreEngineSeparator.propTypes = propTypes;
