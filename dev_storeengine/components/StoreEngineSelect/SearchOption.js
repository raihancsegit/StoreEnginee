import React, { useEffect, useState } from 'react';

function SearchOption( {
	searchOptions,
	setSearchOptions,
	inputValueRef,
	onInputChange,
} ) {
	const [ inputWidth, setInputWidth ] = useState( '4px' );

	useEffect( () => {
		if ( inputValueRef.current && searchOptions !== '' ) {
			setInputWidth( `${ inputValueRef.current.scrollWidth }px` );
		} else if ( searchOptions === '' ) {
			setInputWidth( '4px' );
		}
	}, [ searchOptions ] );

	// onInputChange
	useEffect( () => {
		if ( searchOptions !== '' ) {
			onInputChange( searchOptions );
		}
	}, [ searchOptions ] );

	return (
		<div className="storeengine-custom-select--input-container">
			<input
				className="storeengine-custom-select--search-option"
				type="text"
				value={ searchOptions }
				ref={ inputValueRef }
				onChange={ ( e ) => {
					setSearchOptions( e.target.value );
					onInputChange( e.target.value );
				} }
				style={ { width: inputWidth } }
			/>
		</div>
	);
}

export default SearchOption;
