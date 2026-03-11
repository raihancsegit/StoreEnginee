import React from 'react';
import Select from 'react-select';

const DropdownSelectControl = ( { field, form, ...props } ) => {
	return (
		<div>
			<Select { ...props } />
		</div>
	);
};

export default DropdownSelectControl;
