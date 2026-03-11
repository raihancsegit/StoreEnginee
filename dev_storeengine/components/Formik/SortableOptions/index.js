import React from 'react';
import { useFormikContext } from 'formik';
import Preloader from '@Components/Loader/Preloader';
import Button from '@Components/Button';
import {
	sortableContainer,
	sortableElement,
	sortableHandle,
} from 'react-sortable-hoc';
import { arrayMoveImmutable } from 'array-move';
import { capitalizeFirstLetter } from '@Utils/helper';

import './styles.scss';

const DragHandle = sortableHandle( () => (
	<span
		className="storeengine-icon storeengine-icon--drag"
		aria-hidden={ true }
	/>
) );

const SortableItem = sortableElement(
	( { field, itemIndex, onClickHandler } ) => {
		const keyName = Object.keys( field )[ 0 ];
		const isChecked = field[ keyName ];

		return (
			<li
				className={ `storeengine-sortable-list__item ${
					isChecked ? 'visible' : 'invisible'
				}` }
				key={ `item-${ itemIndex }` }
			>
				<label
					htmlFor={ keyName }
					className="storeengine-sortable-list__item-label"
				>
					<DragHandle />
					{ capitalizeFirstLetter( keyName ) }
				</label>
				<Button
					className="storeengine-sortable-list__item-control"
					icon={
						isChecked ? (
							<span
								className="storeengine-icon storeengine-icon--checked storeengine-checked-is-true"
								aria-hidden={ true }
							/>
						) : (
							<span
								className="storeengine-icon storeengine-icon--checked"
								aria-hidden={ true }
							/>
						)
					}
					onClick={ () => onClickHandler( [ keyName ] ) }
				/>
			</li>
		);
	}
);

const SortableList = sortableContainer( ( { items, onClickHandler } ) => {
	return (
		<ul className="storeengine-sortable-list">
			{ items.map( ( field, index ) => (
				<SortableItem
					key={ `item-${ index }` }
					index={ index }
					itemIndex={ index }
					field={ field }
					onClickHandler={ onClickHandler }
				/>
			) ) }
		</ul>
	);
} );

const SortableOptions = ( { label, name, value } ) => {
	const { setFieldValue } = useFormikContext();

	const onSortEnd = ( { oldIndex, newIndex } ) => {
		const newValue = arrayMoveImmutable( value, oldIndex, newIndex );
		setFieldValue( name, newValue );
	};

	const onClickHandler = ( key ) => {
		const keyName = key[ 0 ];
		const updatedValue = value.map( ( item ) => {
			const itemKey = Object.keys( item )[ 0 ];
			if ( itemKey === keyName ) {
				return { [ itemKey ]: ! item[ itemKey ] };
			}
			return item;
		} );
		setFieldValue( name, updatedValue );
	};

	return (
		<div className="form-group">
			<div className="form-info">
				<label htmlFor={ name }>{ label }</label>
			</div>
			<div id={ name } className="form-body">
				{ ! Array.isArray( value ) ? (
					<Preloader />
				) : (
					<div className="storeengine-control-field storeengine-control-field--sortable">
						<SortableList
							items={ value }
							onSortEnd={ onSortEnd }
							onClickHandler={ onClickHandler }
							useDragHandle
						/>
					</div>
				) }
			</div>
		</div>
	);
};

export default SortableOptions;
