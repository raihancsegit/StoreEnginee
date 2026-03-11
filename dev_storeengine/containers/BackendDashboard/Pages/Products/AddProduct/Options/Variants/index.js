import React, { useEffect, useRef, useState } from 'react';
import { __ } from '@wordpress/i18n';
import Button from '@Components/Button';
import './styles.scss';
import EditVariants from './EditVariants';
import { makeRequest2 } from '@Utils/helper';
import { useDispatch, useSelector } from 'react-redux';
import { fetchAllAttributes } from '@Redux/Slices/attributesSlice/attributesSlice';
import { getAttributeTerm } from '@Redux/Slices/attributesSlice/term';
import { useFormikContext } from 'formik';
import { SortableContainer, SortableElement } from 'react-sortable-hoc';
import { arrayMoveImmutable } from 'array-move';
import DynamicVariant from './DynamicVariant';
import { showNotification } from '@Redux/Slices/notificationSlice/notificationSlice';
import {
	areVariantsEqual,
	generateCombinations,
	syncOldCombinationsWithNew,
} from './helper';
import Tooltip from '@Components/Tooltip';

const SortableItem = SortableElement(
	( {
		variant,
		itemIndex,
		editingVariant,
		setEditingVariant,
		attributes,
		setAttributes,
		currentAttributesTerms,
		setGeneratedVariants,
		generatedVariants,
	} ) => (
		<div
			key={ `variant-${ itemIndex }` }
			className="storeengine-variants__editing-wrapper-child"
		>
			{ editingVariant === variant?.attribute_id ? (
				<EditVariants
					variant={ variant }
					index={ itemIndex }
					setEditingVariant={ setEditingVariant }
					variants={ attributes }
					setVariants={ setAttributes }
					attributesTerms={ currentAttributesTerms }
					setGeneratedVariants={ setGeneratedVariants }
					generatedVariants={ generatedVariants }
				/>
			) : (
				<>
					<div className="storeengine-d-flex">
						<div className="storeengine-variants__drag-icon">
							<span className="storeengine-icon storeengine-icon--drag"></span>
							<span>{ __( variant?.label, 'storeengine' ) }</span>
						</div>
						<Button
							type="button"
							onClick={ () =>
								setEditingVariant( variant?.attribute_id )
							}
							preset="transparent"
							border="gray"
							label={
								variant?.attributes?.length > 0
									? __( 'Edit', 'storeengine' )
									: __( 'Add Value', 'storeengine' )
							}
						/>
					</div>
					{ variant?.attributes?.length > 0 && (
						<div className="storeengine-variants-values">
							{ variant?.attributes?.map(
								( value, valueIndex ) => (
									<span
										key={ valueIndex }
										className="storeengine-variants-values__value"
									>
										{ __( value?.name, 'storeengine' ) }
									</span>
								)
							) }
						</div>
					) }
				</>
			) }
		</div>
	)
);

const SortableList = SortableContainer( ( { children } ) => (
	<div className="storeengine-variants__editing-wrapper">{ children }</div>
) );

const Variants = () => {
	const { values, setFieldValue } = useFormikContext();
	const variantAttributes = useSelector( ( state ) => state.attributes );
	const [ attributes, setAttributes ] = useState( [] );
	const [ editingVariant, setEditingVariant ] = useState( null );
	const [ attributesTerms, setAttributesTerms ] = useState( [] );
	const [ currentAttributesTerms, setCurrentAttributesTerms ] = useState(
		[]
	);
	const [ generatedVariants, setGeneratedVariants ] = useState( [] );
	const [ isLoading, setIsLoading ] = useState( false );
	const [ isAttributes, setIsAttributes ] = useState( false );
	const attributeListRef = useRef( null );
	const prevAttributesRef = useRef( [] );

	const dispatch = useDispatch();
	useEffect( () => {
		if ( ! attributes?.length ) {
			handleVariantsSelect();
		}
	}, [] );

	const handleVariantsSelect = ( isSelect = false ) => {
		setIsLoading( true );
		dispatch( fetchAllAttributes( { per_page: -1 } ) ).then(
			async ( { payload: resAttributes } ) => {
				if ( resAttributes?.data?.length ) {
					if ( isSelect ) {
						setIsAttributes( true );
						setIsLoading( false );
					} else {
						const promises = resAttributes?.data.map(
							async ( element ) => {
								const variantResponse =
									await handleFetchVariants(
										element?.attribute_id
									);
								setAttributesTerms( ( prev ) => [
									...prev,
									{
										attribute_index: element?.attribute_id,
										terms: variantResponse,
									},
								] );
								return variantResponse;
							}
						);

						const results = await Promise.all( promises );
						const newVariants = results.flat().filter( Boolean );

						const variantMap = newVariants.reduce(
							( acc, item ) => {
								acc[ item.id ] = item.label;
								return acc;
							},
							{}
						);

						const currentProduct = { ...values };

						const variantAttributes = currentProduct.attributes.map(
							( attribute ) => {
								const mathchedAttribute =
									resAttributes?.data.find(
										( a ) =>
											a.attribute_name === attribute.label
									);
								return {
									attribute_id:
										mathchedAttribute?.attribute_id,
									label: mathchedAttribute?.attribute_label,
									name: mathchedAttribute?.attribute_name,
									attributes: attribute.ids.map( ( id ) => ( {
										slug:
											newVariants.find(
												( v ) => v.id === id
											)?.slug || '',
										id,
										name: variantMap[ id ] || '',
									} ) ),
								};
							}
						);

						const newGeneratedVariants =
							currentProduct.variants.map( ( variant ) => {
								const nameParts = [];
								for ( const [ _, attrValue ] of Object.entries(
									variant.taxonomies
								) ) {
									if ( variantMap[ attrValue ] ) {
										nameParts.push(
											variantMap[ attrValue ]
										);
									}
								}
								return {
									...variant,
									name: nameParts.join( '/' ),
									price: variant?.price || '',
									sku: variant?.sku,
									featured_image_id:
										variant?.featured_image_id
											? parseInt(
													variant.featured_image_id
											  )
											: 0,
									pricing_id: variant?.pricing_id
										? parseInt( variant?.pricing_id )
										: 0,
									id: variant?.id,
								};
							} );
						setGeneratedVariants( newGeneratedVariants );
						setAttributes( variantAttributes );
						setFieldValue(
							'attributes',
							currentProduct?.attributes
						);
						setIsLoading( false );
					}
				} else {
					setIsLoading( false );
					if ( isSelect ) {
						dispatch(
							showNotification( {
								message: __(
									'No attributes found',
									'storeengine'
								),
								isShow: true,
								type: 'error',
							} )
						);
					}
				}
			}
		);
	};

	useEffect( () => {
		if ( editingVariant !== null ) {
			const terms = attributesTerms.find(
				( item ) => item?.attribute_index === editingVariant
			);
			if ( terms ) {
				setCurrentAttributesTerms( terms?.terms );
			}
		}
	}, [ editingVariant ] );

	const handleFetchVariants = async ( id ) => {
		setIsLoading( true );
		try {
			const { payload } = await dispatch( getAttributeTerm( id ) );
			const attributeMapedValues = payload?.data?.map( ( v ) => ( {
				slug: v?.slug,
				id: v?.term_id,
				label: v?.name,
			} ) );
			setIsLoading( false );
			return attributeMapedValues;
		} catch ( error ) {
			setIsLoading( false );
			return [];
		}
	};

	const handleAddvariants = async ( variant, id ) => {
		const existingVariant =
			attributes &&
			attributes?.find(
				( item ) => item?.name === variant?.attribute_name
			);

		if ( existingVariant ) {
			dispatch(
				showNotification( {
					message: __( 'This variant has already been added' ),
					isShow: true,
					type: 'error',
				} )
			);
			setIsAttributes( false );
			return;
		}
		setIsAttributes( false );

		const attributeVariants = handleFetchVariants( id );
		const newVariant = {
			attribute_id: id,
			label: variant.attribute_label,
			name: variant?.attribute_name,
			attributes: [],
		};

		setAttributes( ( prev ) => [ ...prev, newVariant ] );
		setAttributesTerms( ( prev ) => [
			...prev,
			{ attribute_index: id, terms: attributeVariants },
		] );
	};
	const onSortEnd = ( { oldIndex, newIndex } ) => {
		const sortedData = arrayMoveImmutable( attributes, oldIndex, newIndex );
		const sortedAttributes = sortedData.map( ( item ) => ( {
			label: item?.name,
			ids:
				item?.attributes.length > 0
					? item?.attributes.map( ( attr ) => attr.id )
					: [],
		} ) );
		const hasIds = sortedAttributes.every(
			( item ) => ! item.ids.length === 0
		);
		if ( hasIds ) {
			const generatedNewCombination = generateCombinations( sortedData );
			const syncedCombinations = syncOldCombinationsWithNew(
				generatedVariants,
				generatedNewCombination
			);

			setGeneratedVariants( syncedCombinations );
			setFieldValue( 'attributes', sortedAttributes );
			setAttributes( sortedData );
		} else {
			setFieldValue( 'attributes', sortedAttributes );
			setAttributes( sortedData );
		}
	};

	useEffect( () => {
		const handleClickOutside = ( event ) => {
			if (
				attributeListRef.current &&
				! attributeListRef.current.contains( event.target )
			) {
				setIsAttributes( false );
			}
		};
		if ( isAttributes ) {
			document.addEventListener( 'mousedown', handleClickOutside );
		}
		return () =>
			document.removeEventListener( 'mousedown', handleClickOutside );
	}, [ isAttributes ] );

	useEffect( () => {
		const changes = attributes
			.map( ( attr, index ) => {
				const previousValue = prevAttributesRef.current[ index ];
				if ( previousValue !== attr ) {
					return { index, prev: previousValue, current: attr };
				}
				return null;
			} )
			.filter( ( change ) => change !== null );

		const hasAttributes = changes.every( ( item ) => {
			if ( item.current.attributes.length > 0 ) {
				return true;
			}
			return false;
		} );

		if (
			changes.length > 0 &&
			changes[ 0 ].prev !== undefined &&
			hasAttributes
		) {
			if ( areVariantsEqual( attributes, [ ...attributes ].reverse() ) ) {
				const newCombinations = generateCombinations(
					attributes,
					generatedVariants
				);
				setGeneratedVariants( newCombinations );
			} else {
				const newCombinations = generateCombinations( attributes );
				setGeneratedVariants( newCombinations );
			}
		}
		prevAttributesRef.current = attributes;
	}, [ attributes ] );

	return (
		<div className="storeengine-variants">
			<div className="storeengine-variants__attributes">
				{ isAttributes && (
					<ul
						className="storeengine-variants__attributes__select"
						ref={ attributeListRef }
					>
						{ variantAttributes?.data?.length > 0 &&
							variantAttributes?.data?.map( ( item ) => (
								<li>
									<Button
										label={ item.attribute_name }
										type="button"
										suffix="item-btn"
										preset="white"
										onClick={ () =>
											handleAddvariants(
												item,
												item?.attribute_id
											)
										}
									/>
								</li>
							) ) }
					</ul>
				) }

				{ attributes?.length > 0 && (
					<SortableList
						onSortEnd={ onSortEnd }
						shouldCancelStart={ ( e ) => {
							return ! e.target.closest(
								'.storeengine-variants__drag-icon'
							);
						} }
						axis="y"
					>
						{ attributes.map( ( variant, index ) => (
							<SortableItem
								key={ `variant-${ index }` }
								index={ index }
								itemIndex={ index }
								variant={ variant }
								editingVariant={ editingVariant }
								setEditingVariant={ setEditingVariant }
								attributes={ attributes }
								setAttributes={ setAttributes }
								currentAttributesTerms={
									currentAttributesTerms
								}
								setGeneratedVariants={ setGeneratedVariants }
								generatedVariants={ generatedVariants }
							/>
						) ) }
					</SortableList>
				) }

				<Button
					type="button"
					preset="white"
					border="gray"
					isLoading={ isLoading }
					onClick={ () => handleVariantsSelect( true ) }
					icon={
						<span
							className="storeengine-icon storeengine-icon--add"
							aria-hidden={ true }
						/>
					}
					label={
						attributes?.length
							? __( 'Add Another Attribute', 'storeengine' )
							: __( 'Add Attribute', 'storeengine' )
					}
					suffix="add-variants"
				/>
			</div>
			{ generatedVariants?.length > 0 && (
				<div className="storeengine-variants__header storeengine-mt-6">
					<h1 className="storeengine-variants__header__text variant-width">
						{ __( 'Variant', 'storeengine' ) }
					</h1>
					<h1 className="storeengine-variants__header__text pricing-width">
						{ __( 'Pricing', 'storeengine' ) }
					</h1>
					<h1 className="storeengine-variants__header__text price-width">
						<span className="price-width-text">
							{ __( 'Price', 'storeengine' ) }
						</span>
						<Tooltip>
							{ __(
								"Enter a value to adjust the price. Use positive value to increase and negative value to decrease with selected pricing's price. For unavailability the variation, set price to empty.",
								'storeengine'
							) }
						</Tooltip>
					</h1>
					{ /* <h1 className='storeengine-variants__header__text sku-width'>SKU</h1> */ }
				</div>
			) }
			<div className="storeengine-variants__contents">
				<DynamicVariant
					generatedVariants={ generatedVariants }
					setGeneratedVariants={ setGeneratedVariants }
				/>
			</div>
		</div>
	);
};

export default Variants;
