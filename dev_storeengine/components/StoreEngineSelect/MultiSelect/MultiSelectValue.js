import React from 'react';
import Button from '@Components/Button';

function MultiSelectValue( { option, index, handleRemoveMultiSelectValue } ) {
	return (
		<div className="storeengine-multi-select--option" key={ index }>
			<span className="storeengine-multi-select--option-label">
				{ option?.label }
			</span>
			<Button
				className={ 'storeengine-remove-option' }
				onClick={ () => handleRemoveMultiSelectValue( option ) }
				icon={
					<span className="storeengine-icon storeengine-icon--close" />
				}
			/>
		</div>
	);
}

export default MultiSelectValue;
