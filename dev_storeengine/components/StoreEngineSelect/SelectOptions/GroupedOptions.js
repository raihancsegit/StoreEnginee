import React from 'react';
import Option from './Option';

const GroupedOptions = ( {
	groupItems,
	handleSelectValue,
	searchOptions,
	multiSelectValue,
	isMulti,
} ) => {
	return (
		<div className="storeengine-grouped-items">
			<p className="storeengine-grouped-items--title">
				{ groupItems.label }
			</p>

			{ groupItems.options
				?.filter( ( option ) => {
					const hasItem = isMulti
						? multiSelectValue.filter(
								( item ) => item.value === option.value
						  )
						: ! multiSelectValue.includes( option );

					if ( hasItem.length !== 0 ) {
						return false;
					}
					return true;
				} )
				?.filter( ( option ) => {
					return option?.label
						?.toLowerCase()
						?.includes( searchOptions.toLowerCase() );
				} )
				.map( ( option, index ) => {
					return (
						<Option
							option={ option }
							index={ index }
							key={ index }
							handleSelectValue={ handleSelectValue }
						/>
					);
				} ) }
		</div>
	);
};

export default GroupedOptions;
