import React, { useState } from 'react';
import { __ } from '@wordpress/i18n';
import Button from '@Components/Button';
import Select from 'react-select';
import { SortableContainer, SortableElement } from 'react-sortable-hoc';
import { arrayMoveImmutable } from 'array-move';
import { useFormikContext } from 'formik';
import { useDispatch } from 'react-redux';
import { showNotification } from '@Redux/Slices/notificationSlice/notificationSlice';
import {
	generateCombinations,
	syncOldCombinationsWithNew,
	updateCombinationNames,
} from './helper';
import './styles.scss';

const SortableVariantItem = SortableElement(
	( { editingValue, itemIndex, handleDelete } ) => (
		<div
			key={ `variant-${ itemIndex }` }
			className="storeengine-variants-edit__value-list-item"
		>
			<span className="dragble-variant-options">
				<span className="storeengine-icon storeengine-icon--drag"></span>
			</span>
			<input
				type="text"
				className="storeengine-input"
				aria-label={ __( 'Attribute Term Label', 'storeengine' ) }
				value={ editingValue?.name }
				readOnly
				disabled
			/>
			<Button
				icon={
					<span className="storeengine-icon storeengine-icon--trash"></span>
				}
				preset="transparent"
				suffix="value-list-item-btn"
				onClick={ () => handleDelete( editingValue.id ) }
			/>
		</div>
	)
);

const SortableVariantList = SortableContainer( ( { children } ) => (
	<div className="storeengine-variants-edit__value-list-parrent">
		{ children }
	</div>
) );

const EditVariants = ( {
	variant = { attributes: [] },
	index,
	setEditingVariant,
	variants,
	setVariants,
	attributesTerms,
	setGeneratedVariants,
	generatedVariants,
} ) => {
	const { setFieldValue } = useFormikContext();
	const [ editedValues, setEditedValues ] = useState( [
		...variant?.attributes,
	] );
	const [ selectedValue, setSelectedValue ] = useState( '' );
	const dispatch = useDispatch();

	const handleDelete = ( id ) => {
		const newVariant = { ...variant };
		newVariant.attributes = newVariant.attributes.filter(
			( item ) => parseInt( item.id ) !== parseInt( id )
		);
		const newVariants = variants.map( ( variantItem ) => {
			if ( variantItem.name === newVariant.name ) {
				return newVariant;
			}
			return variantItem;
		} );
		setVariants( newVariants );

		const syncNewGeneratedVariants = syncOldCombinationsWithNew(
			generatedVariants,
			generateCombinations( newVariants )
		);
		setGeneratedVariants( syncNewGeneratedVariants );
		setEditedValues( newVariant.attributes );
		setFieldValue( 'attributes', handleManageAttributes( newVariants ) );
	};

	const handleSaveChanges = ( newValue ) => {
		if ( ! newValue.name.trim() ) {
			return;
		}

		const updatedValues = [ ...editedValues ];

		if ( newValue ) {
			updatedValues.push( newValue );
		}

		const newVariants = [ ...variants ];
		newVariants[ index ] = {
			...newVariants[ index ],
			attributes: updatedValues,
		};

		setGeneratedVariants( generateCombinations( newVariants ) );
		const newAttribues = handleManageAttributes( newVariants );

		setVariants( newVariants );
		setEditedValues( updatedValues );
		setFieldValue( 'attributes', newAttribues );
		setSelectedValue( '' );
	};

	const selectableVariantOptions = attributesTerms
		?.filter(
			( item ) =>
				! editedValues.some( ( edited ) => edited.id === item.id )
		)
		.map( ( item ) => ( {
			label: item?.label,
			value: item?.id,
		} ) );

	const onSortEnd = ( { oldIndex, newIndex } ) => {
		const sortedValues = arrayMoveImmutable(
			editedValues,
			oldIndex,
			newIndex
		);
		const newVariant = { ...variant };
		newVariant.attributes = sortedValues;
		const newVariants = variants.map( ( variantItem ) => {
			if ( variantItem.name === newVariant.name ) {
				return newVariant;
			}
			return variantItem;
		} );
		const sortedAttributes = newVariants.map( ( item ) => ( {
			label: item.name,
			ids: item.attributes.map( ( attr ) => attr.id ),
		} ) );
		const generatedNewCombination = generateCombinations( newVariants );
		const syncedCombinations = syncOldCombinationsWithNew(
			generatedVariants,
			generatedNewCombination
		);
		setVariants( newVariants );
		setEditedValues( sortedValues );
		setGeneratedVariants( syncedCombinations );
		setFieldValue( `attributes`, sortedAttributes );
	};

	const handleManageAttributes = ( variants ) => {
		return variants.map( ( item ) => ( {
			label: item.name,
			ids: item.attributes.map( ( attr ) => attr.id ),
		} ) );
	};

	const handleDeleteAttribute = () => {
		const newVariants = [ ...variants ];
		const updatedAttributes = newVariants.filter(
			( v ) => v?.name !== variant?.name
		);
		const newAttribues = handleManageAttributes( updatedAttributes );
		setVariants( updatedAttributes );
		setFieldValue( 'attributes', newAttribues );
		setGeneratedVariants( generateCombinations( updatedAttributes ) );
		dispatch(
			showNotification( {
				message: __( 'Successfully deleted attributes', 'storeengine' ),
				isShow: true,
				type: 'success',
			} )
		);
	};

	const handleAddAllVariants = () => {
		const updatedValues = [ ...editedValues ];

		const newValues = selectableVariantOptions.map( ( item ) => ( {
			name: item.label,
			id: item.value,
		} ) );
		updatedValues.push( ...newValues );

		const newVariants = [ ...variants ];
		newVariants[ index ] = {
			...newVariants[ index ],
			attributes: updatedValues,
		};

		setGeneratedVariants( generateCombinations( newVariants ) );
		const newAttribues = handleManageAttributes( newVariants );

		setVariants( newVariants );
		setEditedValues( updatedValues );
		setFieldValue( 'attributes', newAttribues );
	};

	return (
		<div className="storeengine-variants-edit">
			<div className="storeengine-variants-edit__header">
				<div className="storeengine-variants__drag-icon">
					<span className="storeengine-icon storeengine-icon--drag"></span>
					<span>{ variant.label }</span>
				</div>
			</div>

			<div className="storeengine-variants-edit__value-list">
				<div className="storeengine-variants-edit__value-list-label">
					<span className="storeengine-variants-edit__value-list-label-text">
						{ __( 'Option Value', 'storeengine' ) }
					</span>
					<Button
						type="button"
						preset="transparent"
						border="gray"
						suffix="value-list-label-btn"
						onClick={ handleAddAllVariants }
						label={ __( 'Add All Value', 'storeengine' ) }
					/>
				</div>
				{ editedValues.length > 0 && (
					<SortableVariantList
						onSortEnd={ onSortEnd }
						shouldCancelStart={ ( e ) =>
							! e.target.closest( '.dragble-variant-options' )
						}
						axis="xy"
					>
						{ editedValues.map( ( editingValue, editedIndex ) => (
							<SortableVariantItem
								key={ `variant-${ editedIndex }` }
								index={ editedIndex }
								itemIndex={ editedIndex }
								editingValue={ editingValue }
								handleDelete={ handleDelete }
							/>
						) ) }
					</SortableVariantList>
				) }
				<Select
					key={ `variant-select-${ index }-${ selectedValue }` }
					className="storeengine-select varinats-select storeengine-width-full"
					classNamePrefix="storeengine-react-select"
					options={ selectableVariantOptions }
					value={
						selectedValue
							? {
									label: selectedValue,
									value: selectedValue.toLowerCase(),
							  }
							: null
					}
					onChange={ ( option ) => {
						setSelectedValue( option.label );
						handleSaveChanges( {
							name: option.label,
							id: option.value,
						} );
					} }
				/>
			</div>

			<div className="storeengine-d-flex">
				<Button
					type="button"
					preset="transparent"
					border="gray"
					label={ __( 'Delete', 'storeengine' ) }
					onClick={ handleDeleteAttribute }
				/>
				<Button
					type="button"
					preset="blue"
					isDisabled={ !! selectedValue }
					label={ __( 'Done', 'storeengine' ) }
					onClick={ () => {
						setSelectedValue( '' );
						setEditingVariant( null );
					} }
				/>
			</div>
		</div>
	);
};

export default EditVariants;
