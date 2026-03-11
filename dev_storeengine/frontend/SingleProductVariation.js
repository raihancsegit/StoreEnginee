/*global StoreEngineProductVariations */

import { renderCurrencyWithPrice } from '@Utils/helper';

export default function () {
	( function ( $ ) {
		const variationElement = $( '.storeengine-single-product-variations' );

		if ( ! variationElement.length ) {
			return;
		}

		const {
			taxonomies: allTaxonomies,
			variations: allVariations,
			pricing: allPricing,
		} = window?.StoreEngineProductVariations;

		function resetVariation() {
			$( '#storeengine_product_variation_id' ).val( '' );
			allTaxonomies.forEach( ( taxonomy ) => {
				$( `input[name="${ taxonomy }"]` ).prop( 'checked', false );
			} );
		}

		// update price
		function updatePrice() {
			const selectedPriceId =
				1 === Object.values( allPricing ).length
					? $( 'input[name="price_id"]' ).val()
					: $( 'input[name="price_id"]:checked' ).val();
			const selectedVariationId = parseInt(
				$( '#storeengine_product_variation_id' ).val()
			);

			if ( selectedPriceId && selectedVariationId > 0 ) {
				const variation = allVariations.find(
					( v ) => v.id === selectedVariationId
				);
				const basePrice = allPricing[ selectedPriceId ] || 0;
				const variationPrice = variation ? variation.price : 0;

				$( '#storeengine-price-placeholder' ).html(
					renderCurrencyWithPrice( basePrice + variationPrice )
				);
			}
		}

		// Handle Price Selection Change
		$( 'input[name="price_id"]' ).on( 'change', function () {
			const selectedPriceId = $( this ).val();
			resetVariation();

			// Select variations based on pricing_id
			const matched = allVariations.find(
				( v ) => v.pricing_id === selectedPriceId
			);
			if ( matched ) {
				// Select variation if pricing_id matches
				$( '#storeengine_product_variation_id' ).val( matched.id );
				// Select related taxonomies based on the variation attributes
				for ( const taxonomy of allTaxonomies ) {
					const value = matched.attributes[ taxonomy ];
					$( `input[name="${ taxonomy }"][value="${ value }"]` ).prop(
						'checked',
						true
					);
				}
			}

			// Update price based on selected price and variation
			updatePrice();
		} );

		// Variation Selection
		$( '.storeengine-single-product-variation-item__radio' ).on(
			'change',
			function () {
				const selectedValues = {};
				let filteredVariations = allVariations;

				// Get selected values for each taxonomy
				allTaxonomies.forEach( ( taxonomy ) => {
					const value = $(
						`input[name="${ taxonomy }"]:checked`
					).val();
					if ( value !== undefined ) {
						selectedValues[ taxonomy ] = value;
					}
				} );

				// Reset dependent selections if the first taxonomy selection changes
				const isFirstSelectionChanged =
					$( this ).attr( 'name' ) === allTaxonomies[ 0 ];
				if ( isFirstSelectionChanged ) {
					// Reset filtered variations after the first selection
					if ( filteredVariations.length < allVariations.length ) {
						filteredVariations = allVariations;
					}

					// Deselect all other taxonomies after the first one is selected
					allTaxonomies.slice( 1 ).forEach( ( taxonomy ) => {
						$( `input[name="${ taxonomy }"]` ).prop(
							'checked',
							false
						);
					} );
				}

				// Filter variations based on selected values
				allTaxonomies.forEach( ( taxonomy, index ) => {
					if ( selectedValues[ taxonomy ] ) {
						filteredVariations = filteredVariations.filter(
							( variation ) => {
								return (
									variation.attributes[ taxonomy ] ===
									selectedValues[ taxonomy ]
								);
							}
						);
					}

					// If not the last taxonomy, update the next taxonomies based on filtered variations
					if ( allTaxonomies.length ) {
						const nextTaxonomy = allTaxonomies[ index + 1 ];
						const availableOptions = new Set();

						// Collect the available options for the next taxonomy
						filteredVariations.forEach( ( variation ) => {
							availableOptions.add(
								variation.attributes[ nextTaxonomy ]
							);
						} );

						// Update available options for the next taxonomy
						$( `input[name="${ nextTaxonomy }"]` ).each(
							function () {
								const value = $( this ).val();
								if ( availableOptions.has( value ) ) {
									$( this ).parent().show();
								} else {
									$( this ).parent().hide();
									$( this ).prop( 'checked', false );
								}
							}
						);
					}
				} );

				// Automatically select the first available option for each taxonomy
				allTaxonomies.forEach( ( taxonomy, index ) => {
					const firstAvailableValue =
						filteredVariations[ 0 ]?.attributes[ taxonomy ];
					if ( firstAvailableValue ) {
						$(
							`input[name="${ taxonomy }"][value="${ firstAvailableValue }"]`
						).prop( 'checked', true );
					}
				} );

				// Find the matching variation based on selected values
				const matched = filteredVariations.find( ( v ) =>
					Object.keys( selectedValues ).every(
						( key ) => v.attributes[ key ] === selectedValues[ key ]
					)
				);

				// Ensure a valid variation is selected
				if ( matched ) {
					$( '#storeengine_product_variation_id' ).val( matched.id );
				} else {
					// Reset invalid selections
					allTaxonomies.slice( 1 ).forEach( ( taxonomy ) => {
						$( `input[name="${ taxonomy }"]` )
							.prop( 'checked', false )
							.parent()
							.show();
					} );
				}

				updatePrice();
			}
		);

		// Select default if there's any default variation
		const defaultMaterial = $(
			'input[name="se_pa_material"]:checked'
		).val();
		if ( defaultMaterial ) {
			$(
				'.storeengine-single-product-variation-item__radio[name="se_pa_material"]'
			).trigger( 'change' );
		}

		updatePrice();
	} )( jQuery );
}
