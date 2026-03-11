import React, { useState, useEffect, useRef } from 'react';
import { __ } from '@wordpress/i18n';
import PropTypes from 'prop-types';
// component
import TableSubHeader from './TableSubHeader';
import TableHeader from './TableHeader';
import TableBody from './TableBody';
import TableFooter from './TableFooter';
import _ from 'lodash';
import Preloader from '../Loader/Preloader';
import CustomTableMessage from '@Components/Oops/CustomTableMessage';

const propTypes = {
	columns: PropTypes.array,
	data: PropTypes.array,
	isRowSelectable: PropTypes.bool,
	getSelectRowValue: PropTypes.func,
	showSubHeader: PropTypes.bool,
	subHeaderComponent: PropTypes.any,
	showColumnFilter: PropTypes.bool,
	showPagination: PropTypes.bool,
	onChangePage: PropTypes.func,
	onChangeItemsPerPage: PropTypes.func,
	suffix: PropTypes.string,
	noDataText: PropTypes.string,
	currentPageNumber: PropTypes.number,
	totalItems: PropTypes.number,
	dataFetchingStatus: PropTypes.bool,
	resetSelected: PropTypes.bool,
	rowsPerPage: PropTypes.number,
};

const ListTable = ( props ) => {
	const {
		columns = [],
		data = [],
		isRowSelectable = true,
		getSelectRowValue,
		showSubHeader = true,
		subHeaderComponent,
		showColumnFilter = true,
		showPagination = false,
		onChangePage,
		onChangeItemsPerPage,
		suffix = '',
		noDataText = __(
			'Please, create data to see the available list here.',
			'storeengine'
		),
		totalItems = 0,
		dataFetchingStatus = false,
		resetSelected = false,
		currentPageNumber = 1,
		rowsPerPage = 10,
	} = props;
	const bodyRef = useRef( null );
	const headerRef = useRef( null );

	// ListTable state
	// eslint-disable-next-line
	const [ isRowsPerPage, setIsRowsPerPage ] = useState( '10' );
	const [ loadingHeight, setLoadingHeight ] = useState( '300px' );
	const [ headerHeight, setHeaderHeight ] = useState( 0 );
	const [ copyDataArr, setCopyDataArr ] = useState( false );
	const [ copyColumns, setCopyColumns ] = useState(
		columns?.map( ( copyColumn, index ) => ( {
			...copyColumn,
			visible: true,
			id: `column-${ index }`,
		} ) )
	);
	const shouldRerender = _.isEqual( data, copyDataArr );

	const [ visibleColumn, setVisibleColumn ] = useState(
		copyColumns?.filter( ( copyColumn ) => copyColumn.visible )
	);
	const [ tempCopyColumns, setTempCopyColumns ] = useState( [
		...copyColumns,
	] );
	const [ showSlider, setShowSlider ] = useState( false );

	const isCheckboxColumnVisible = visibleColumn.length > 0 && isRowSelectable;

	const selectRowChange = ( { row, select } ) => {
		const updatedDataArr = copyDataArr.map( ( dataItem ) => {
			if ( dataItem.rowId === row.rowId ) {
				return { ...dataItem, select };
			}
			return dataItem;
		} );
		setCopyDataArr( updatedDataArr );
	};

	const selectAllRow = ( event ) =>
		setCopyDataArr( ( prev ) =>
			prev.map( ( prevData ) => ( {
				...prevData,
				select: event.target.checked,
			} ) )
		);

	const checkedChange = ( { id, visible } ) => {
		let updatedColumns;

		if ( id === 'reset' ) {
			updatedColumns = tempCopyColumns.map( ( column ) => ( {
				...column,
				visible: true,
			} ) );
		} else {
			updatedColumns = tempCopyColumns.map( ( column ) => {
				if ( column.id === id ) {
					return { ...column, visible };
				}
				return column;
			} );
		}

		setTempCopyColumns( updatedColumns );
	};

	const paginationPerPageChange = ( option ) => {
		setIsRowsPerPage( option );
		setLoadingHeight( `${ bodyRef.current.offsetHeight }px` );
		onChangeItemsPerPage( parseInt( option ), 1 );
	};

	// Reset copyDataArr if shouldRerender is false
	useEffect( () => {
		if ( ! shouldRerender ) {
			setCopyDataArr(
				data?.map( ( row, index ) => ( {
					...row,
					rowId: `row-${ index }`,
					select: false,
				} ) )
			);
		}
	}, [ shouldRerender, data ] );

	//side effect
	useEffect( () => {
		setCopyDataArr(
			data &&
				data?.map( ( row, index ) => ( {
					...row,
					rowId: `row-${ index }`,
					select: false,
				} ) )
		);
	}, [ data?.length ] );

	useEffect( () => {
		if ( 0 === data.length || false === data ) {
			setLoadingHeight( '300px' );
		} else if ( bodyRef.current.offsetHeight < 100 ) {
			setLoadingHeight( `100px` );
		} else {
			setLoadingHeight( `${ bodyRef.current.offsetHeight - 20 }px` );
		}
		
		if ( headerRef.current ) {
			setHeaderHeight( headerRef.current.offsetHeight - 20 );
		}

	}, [ data?.length, bodyRef, headerRef, rowsPerPage ] );

	useEffect( () => {
		const visibleColumns = copyColumns.filter(
			( item ) => item.visible === true
		);

		function handleResponsiveScroll() {
			const contentContainer = document.querySelector(
				'.storeengine-content-section'
			);
			const contentWidth = contentContainer
				? contentContainer.scrollWidth
				: 0;
			const containerWidth = contentContainer
				? contentContainer.offsetWidth
				: 0;

			if (
				window.innerWidth < 1280 ||
				visibleColumns.length > 6 ||
				contentWidth > containerWidth ||
				contentWidth < 860
			) {
				setShowSlider( true );
			} else {
				setShowSlider( false );
			}
		}

		// Add event listener for window resize
		window.addEventListener( 'resize', handleResponsiveScroll );

		// Initial check on component mount
		handleResponsiveScroll();

		// Clean up the event listener when the component unmounts
		return () => {
			window.removeEventListener( 'resize', handleResponsiveScroll );
		};
	}, [ window.innerWidth, copyColumns ] );

	useEffect( () => {
		setVisibleColumn(
			copyColumns?.filter( ( copyColumn ) => copyColumn.visible )
		);
	}, [ copyColumns ] );

	// get Local storage data every time page refresh
	useEffect( () => {
		const localColumns = JSON.parse( localStorage.getItem( suffix ) );
		if ( localColumns ) {
			const mergeColumns = copyColumns.reduce( ( acc, column ) => {
				localColumns.forEach( ( item ) => {
					if ( item.id === column.id ) {
						acc.push( { ...item, cell: column.cell } );
					}
				} );
				return acc;
			}, [] );

			const sortColumn = localColumns.reduce( ( acc, column ) => {
				mergeColumns.forEach( ( item ) => {
					if ( column.id === item.id ) {
						acc.push( { ...item } );
					}
				} );
				return acc;
			}, [] );
			setTempCopyColumns( sortColumn );
			setCopyColumns( sortColumn );
		}
	}, [] );

	// current select row
	useEffect( () => {
		if ( typeof getSelectRowValue === 'function' ) {
			getSelectRowValue(
				copyDataArr &&
					copyDataArr?.filter( ( copyRow ) => copyRow.select )
			);
		}
	}, [ copyDataArr ] );

	// reset selected
	useEffect( () => {
		if ( resetSelected && copyDataArr ) {
			setCopyDataArr(
				copyDataArr &&
					copyDataArr?.map( ( row ) => ( { ...row, select: false } ) )
			);
		}
	}, [ resetSelected ] );

	const showPaginationData = showPagination && copyDataArr?.length > 0;

	return (
		<div className={ `kzui-table ${ suffix && 'kzui-table--' + suffix }` }>
			<div className="kzui-table__container">
				{ showSubHeader && (
					<TableSubHeader
						subHeaderComponent={ subHeaderComponent }
						setTempCopyColumns={ setTempCopyColumns }
						tempCopyColumns={ tempCopyColumns }
						showColumnFilter={ showColumnFilter }
						checkedChange={ checkedChange }
						setCopyColumns={ setCopyColumns }
						copyColumns={ copyColumns }
						suffix={ suffix }
					/>
				) }

				<div
					className="kzui-table__loading-wrapper"
					style={ { minHeight: dataFetchingStatus ? loadingHeight : 'auto' } }
				>
					{ dataFetchingStatus && (
						<div
							className="kzui-table__loader"
							style={ { top: headerHeight } }
						>
							<Preloader />
						</div>
					) }
					<div
						className={ `kzui-table__table ${
							showSlider && 'kzui-table--has-slider'
						}` }
					>
						<TableHeader
							data={ data }
							headerRef={ headerRef }
							visibleColumn={ visibleColumn }
							copyDataArr={ copyDataArr }
							selectAllRow={ selectAllRow }
							isCheckboxColumnVisible={ isCheckboxColumnVisible }
						/>
						<TableBody
							dataFetchingStatus={ dataFetchingStatus }
							copyDataArr={ copyDataArr }
							visibleColumn={ visibleColumn }
							isCheckboxColumnVisible={ isCheckboxColumnVisible }
							selectRowChange={ selectRowChange }
							noDataText={ noDataText }
							bodyRef={ bodyRef }
						/>
					</div>
					{ ( ! dataFetchingStatus && ( ! copyDataArr || copyDataArr?.length === 0 ) ) && (
						<div className="kzui-table__empty">
							<CustomTableMessage title={ noDataText } />
						</div>
					) }
				</div>

				{ showPaginationData && (
					<TableFooter
						data={ data }
						totalItems={ totalItems }
						paginationPerPageChange={ paginationPerPageChange }
						rowsPerPage={ rowsPerPage }
						onChangePage={ onChangePage }
						currentPageNumber={ currentPageNumber }
					/>
				) }
			</div>
		</div>
	);
};

ListTable.propTypes = propTypes;
export default ListTable;
