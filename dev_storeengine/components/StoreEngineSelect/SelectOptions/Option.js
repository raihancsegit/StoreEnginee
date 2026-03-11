import React from 'react';

const Option = ( { option, index, suffix, handleSelectValue } ) => {
	return (
		<span
			role="presentation"
			key={ index }
			className={ `storeengine-custom-select--option ${
				suffix && suffix
			}` }
			onClick={ () => handleSelectValue( option ) }
			onKeyDown={ () => {} }
		>
			{ option?.label }
		</span>
	);
};

export default Option;
