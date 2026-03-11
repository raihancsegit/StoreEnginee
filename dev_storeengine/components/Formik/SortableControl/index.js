import React, { Component } from 'react';
import { sortableContainer, sortableElement } from 'react-sortable-hoc';
import { arrayMoveImmutable } from 'array-move';

const SortableItem = sortableElement( ( { value } ) => (
	<li className="storeengine-sortable-item">
		<div className="text">
			<span> { value.label } </span>
			<input
				name="sort"
				type="radio"
				defaultChecked={ value.value === true }
			/>
		</div>
		<span className="bars">
			<span></span>
			<span></span>
			<span></span>
		</span>
	</li>
) );

const SortableContainer = sortableContainer( ( { children } ) => {
	return <ul>{ children }</ul>;
} );

class SortableControl extends Component {
	constructor( { options } ) {
		super( options );
		this.state = {
			items: options,
		};
	}

	onSortEnd = ( { oldIndex, newIndex } ) => {
		this.setState( ( { items } ) => ( {
			items: arrayMoveImmutable( items, oldIndex, newIndex ),
		} ) );
	};

	render() {
		const { items } = this.state;
		return (
			<div className="storeengine-sortable-wrapper">
				<SortableContainer onSortEnd={ this.onSortEnd }>
					{ items.map( ( value, index ) => (
						<SortableItem
							key={ `item-${ value }` }
							index={ index }
							value={ value }
						/>
					) ) }
				</SortableContainer>
			</div>
		);
	}
}

export default SortableControl;
