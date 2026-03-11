import React, { useState, useEffect } from 'react';
import Button from '@Components/Button';
import { __ } from '@wordpress/i18n';
import { sortableContainer, sortableElement } from 'react-sortable-hoc';
import { arrayMoveImmutable } from 'array-move';
import ReactModal from '@Components/Modal/ReactModal';

const SortableColumnItem = sortableElement(
	( { copyColumn, itemIndex, checkedChange } ) => {
		return (
			<div
				className="kzui-table__filter-checked-item"
				key={ `column-${ itemIndex }` }
			>
				<span className="kzui-table-filter-item-left">
					<span className="storeengine-icon storeengine-icon--drag" />
					<span className="kzui-table-filter-item-title">
						{ copyColumn.name }
					</span>
				</span>
				<input
					id={ copyColumn.name }
					type="checkbox"
					checked={ copyColumn.visible }
					onChange={ ( event ) =>
						checkedChange( {
							id: copyColumn.id,
							visible: event.target.checked,
						} )
					}
				/>
			</div>
		);
	}
);

const SortableColumnItemContainer = sortableContainer( ( props ) => {
	return <ul className="kzui-table__filter-items">{ props.children }</ul>;
} );

const SortableColumns = ( {
	setTempCopyColumns,
	tempCopyColumns,
	showColumnFilter,
	checkedChange,
	setCopyColumns,
	copyColumns,
	suffix,
} ) => {
	const [ modalOpen, isModalOpen ] = useState( false );
	const [ defaultColumns, setDefaultColumns ] = useState( [] );

	useEffect( () => {
		setDefaultColumns( [ ...tempCopyColumns ] );
	}, [] );

	const onRequestClose = () => {
		isModalOpen( false );
	};

	const onSortEnd = ( { oldIndex, newIndex } ) => {
		const sortedColumn = arrayMoveImmutable(
			tempCopyColumns,
			oldIndex,
			newIndex
		);
		setTempCopyColumns( sortedColumn );
	};

	const handleToggle = () => {
		isModalOpen( ! modalOpen );
	};

	const handleReset = () => {
		setTempCopyColumns( [ ...defaultColumns ] );
	};

	return (
		<React.Fragment>
			<div className="kzui-table__sub-header-filter-icon">
				<Button
					icon={
						<span className="storeengine-icon storeengine-icon--columns" />
					}
					onClick={ handleToggle }
					preset="transparent"
					border="gray"
					size="sm"
					suffix="table-column"
				/>
			</div>

			<ReactModal
				isOpen={ modalOpen }
				onRequestClose={ onRequestClose }
				title={ __( 'Columns', 'storeengine' ) }
				suffix="email"
				size="small"
			>
				<div className="kzui-table__filter-modal">
					<div className="kzui-table__filter-modal__top-bar">
						<span>{ __( 'Columns', 'storeengine' ) }</span>
						<Button
							label={ __( 'Reset', 'storeengine' ) }
							onClick={ handleReset }
							preset="transparent"
							size="sm"
							type="button"
							suffix="reset-all"
						/>
					</div>

					{ showColumnFilter && (
						<SortableColumnItemContainer onSortEnd={ onSortEnd }>
							{ tempCopyColumns?.map( ( item, index ) => (
								<SortableColumnItem
									key={ `column-${ index }` }
									index={ index }
									copyColumn={ item }
									itemIndex={ index }
									checkedChange={ checkedChange }
								/>
							) ) }
						</SortableColumnItemContainer>
					) }

					<div className="kzui-table__filter-modal__footer">
						<Button
							label={ __( 'Cancel', 'storeengine' ) }
							onClick={ () => {
								setTempCopyColumns( [ ...copyColumns ] );
								isModalOpen( false );
							} }
							preset="transparent"
							size="sm"
							type="button"
							suffix="cancel"
							border="gray"
						/>

						<Button
							label={ __( 'Apply', 'storeengine' ) }
							onClick={ () => {
								setCopyColumns( tempCopyColumns );
								localStorage.setItem(
									suffix,
									JSON.stringify( tempCopyColumns )
								);
								isModalOpen( false );
							} }
							size="sm"
						/>
					</div>
				</div>
			</ReactModal>
		</React.Fragment>
	);
};

export default SortableColumns;
