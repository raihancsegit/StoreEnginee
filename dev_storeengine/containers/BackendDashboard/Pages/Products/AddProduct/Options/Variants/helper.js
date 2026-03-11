export const generateCombinations = (
	variants = [],
	generatedVariants = []
) => {
	if ( variants.length === 0 ) {
		return [];
	}
	const attributes = variants
		.filter( ( v ) => v.attributes && v.attributes.length > 0 )
		.map( ( v ) => v.attributes );

	// if (attributes.length <= 1) {
	//   return [];
	// }

	const combine = ( arrays, prefix = [] ) => {
		// Recursive function to generate all combinations
		if ( ! arrays.length ) {
			return [ prefix ];
		}
		const [ first, ...rest ] = arrays;
		return first.flatMap( ( item ) =>
			combine( rest, [ ...prefix, item ] )
		);
	};

	return combine( attributes ).map( ( combination, index ) => {
		const generatedName = combination
			.map( ( attr ) => attr.name )
			.join( '/' );
		if ( generatedVariants?.length > 0 ) {
			const matchedVariant = generatedVariants.find( ( item ) => {
				const distructuredName = item.name.split( '/' );
				return isFullyMatched( distructuredName, combination );
			} );

			if ( matchedVariant ) {
				return { ...matchedVariant, name: generatedName };
			}
		} else {
			return {
				variant_id: index,
				name: generatedName,
				price: '',
				sku: '',
				taxonomies: handleGetTaxonomies( combination, variants ),
				featured_image_id: 0,
				pricing_id: 0,
			};
		}
	} );
};

export const syncOldCombinationsWithNew = (
	oldCombinations,
	newCombinations
) => {
	return newCombinations.map( ( newCombo ) => {
		const match = oldCombinations.find( ( oldCombo ) => {
			return Object.keys( newCombo.taxonomies ).every(
				( key ) =>
					newCombo.taxonomies[ key ] === oldCombo.taxonomies[ key ]
			);
		} );

		if ( match ) {
			return {
				...newCombo,
				price: match.price || '',
				sku: match.sku,
				pricing_id: match.pricing_id || 0,
				featured_image_id: match.featured_image_id || 0,
			};
		}

		return newCombo;
	} );
};

export const updateCombinationNames = ( {
	oldCombinations,
	attributeName, // e.g., 'size'
	updatedValues,
	valueIndex,
	newValue,
} ) => {
	const updatedAttribute = updatedValues[ valueIndex ];

	return oldCombinations.map( ( combination ) => {
		const taxonomyId = combination.taxonomies[ attributeName ];

		if ( taxonomyId === updatedAttribute.id ) {
			const nameParts = combination.name.split( '/' );

			const attributeIndex = 0;

			nameParts[ attributeIndex ] = newValue;

			const updatedName = nameParts.join( '/' );

			return {
				...combination,
				name: updatedName,
			};
		}

		return combination;
	} );
};

function isFullyMatched( stringArray, objectArray ) {
	const stringSet = new Set( stringArray );
	const objectSet = new Set( objectArray.map( ( obj ) => obj.name ) );

	return (
		stringSet.size === objectSet.size &&
		[ ...stringSet ].every( ( name ) => objectSet.has( name ) )
	);
}

const handleGetTaxonomies = ( combination, variants ) => {
	const taxonomies = {};
	combination.forEach( ( attr ) => {
		const variant = variants.find( ( v ) =>
			v.attributes.some( ( a ) => a.id === attr.id )
		);
		if ( variant ) {
			taxonomies[ variant.name ] = attr.id;
		}
	} );
	return taxonomies;
};

export const areVariantsEqual = ( arr1, arr2 ) => {
	if ( arr1.length !== arr2.length ) {
		return false;
	}
	const sortedArr1 = arr1.map( ( v ) => JSON.stringify( v ) ).sort();
	const sortedArr2 = arr2.map( ( v ) => JSON.stringify( v ) ).sort();
	return JSON.stringify( sortedArr1 ) === JSON.stringify( sortedArr2 );
};
