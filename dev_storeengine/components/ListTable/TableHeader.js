import React from 'react';

const TableHeader = ( {
	visibleColumn,
	isCheckboxColumnVisible,
	copyDataArr,
	selectAllRow,
	data,
	headerRef,
} ) => {
	const isCheckboxChecked = data.length > 0 && copyDataArr;

	return (
		<div className="kzui-table__head" ref={ headerRef }>
			<div className="kzui-table__head-row">
				{ isCheckboxColumnVisible && (
					<div className="kzui-table__row-cell kzui-table__row-cell-checkbox">
						<input
							checked={
								isCheckboxChecked &&
								copyDataArr?.every( ( row ) => row.select )
							}
							type="checkbox"
							onChange={ selectAllRow }
						/>
					</div>
				) }

				{ visibleColumn?.map( ( column, index ) => (
					<div
						className={ `kzui-table__row-cell kzui-table__header-row-cell ${
							column.isLabelWidth
								? 'kzui-table__row-cell--isLabelWidth'
								: ''
						} ${ column.className ?? '' } ${
							column.suffix
								? `kzui-table__header-row-cell--${ column.suffix }`
								: ''
						}` }
						key={ index }
						style={ { width: column.width } }
					>
						{ column.name }
					</div>
				) ) }
			</div>
		</div>
	);
};

export default TableHeader;
