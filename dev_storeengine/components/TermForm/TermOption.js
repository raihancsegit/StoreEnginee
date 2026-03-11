import React from 'react';

const Option = ( { parentItem, type } ) => {
	const nestedOption = ( parentItem.children || [] ).map( ( item ) => {
		return <Option parentItem={ item } key={ item.id } type="child" />;
	} );
	return (
		<>
			<option
				key={ parentItem.id }
				value={ parentItem.id }
				label={
					type === 'child' ? '-' + parentItem.name : parentItem.name
				}
			/>
			{ nestedOption }
		</>
	);
};

export default function TermOption( { item } ) {
	return (
		<React.Fragment>
			<Option parentItem={ item } />
		</React.Fragment>
	);
}
