import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import Button from '@Components/Button';
import { __, sprintf } from '@wordpress/i18n';
import './styles.scss';

const propTypes = {
	totalItems: PropTypes.number.isRequired,
	currentPageNumber: PropTypes.number,
	fetchHandler: PropTypes.func.isRequired,
	rowsPerPage: PropTypes.number.isRequired,
};

const Pagination = ( {
	totalItems = 0,
	currentPageNumber = 1,
	fetchHandler,
	rowsPerPage = 10,
} ) => {
	const [ page, setPage ] = useState( currentPageNumber );
	const totalPages = Math.ceil( totalItems / rowsPerPage ) || 1;

	const showPrevButton = page > 1;
	const showNextButton = page < totalPages;

	useEffect( () => {
		setPage( currentPageNumber );
	}, [ currentPageNumber ] );

	const handlePageChange = ( newPage ) => {
		if ( newPage < 1 || newPage > totalPages ) {
			return;
		}
		setPage( newPage );
		fetchHandler( newPage, rowsPerPage );
	};

	const renderPageNumbers = () => {
		const renderedPages = [];

		if ( totalPages <= 5 ) {
			for ( let i = 1; i <= totalPages; i++ ) {
				renderedPages.push(
					<li
						key={ i }
						className={ `storeengine-pagination-list__item ${
							i === page
								? 'storeengine-pagination-list__item-active'
								: ''
						}` }
						onClick={ () => handlePageChange( i ) }
						role="presentation"
						aria-current={ i === page ? 'page' : false }
					>
						{ i }
					</li>
				);
			}
		} else if ( page <= 3 ) {
			for ( let i = 1; i <= 3; i++ ) {
				renderedPages.push(
					<li
						key={ i }
						className={ `storeengine-pagination-list__item ${
							i === page
								? 'storeengine-pagination-list__item-active'
								: ''
						}` }
						onClick={ () => handlePageChange( i ) }
						role="presentation"
						aria-current={ i === page ? 'page' : false }
					>
						{ i }
					</li>
				);
			}
			renderedPages.push(
				<li
					key="dots"
					className="storeengine-pagination-list__item storeengine-pagination-list__item-dots"
				>
					&hellip;
				</li>,
				<li
					key={ totalPages }
					className="storeengine-pagination-list__item"
					onClick={ () => handlePageChange( totalPages ) }
					role="presentation"
				>
					{ totalPages }
				</li>
			);
		} else if ( page >= totalPages - 2 ) {
			renderedPages.push(
				<li
					key={ 1 }
					className="storeengine-pagination-list__item"
					onClick={ () => handlePageChange( 1 ) }
					role="presentation"
				>
					1
				</li>,
				<li
					key="dots"
					className="storeengine-pagination-list__item storeengine-pagination-list__item-dots"
				>
					&hellip;
				</li>
			);
			for ( let i = totalPages - 2; i <= totalPages; i++ ) {
				renderedPages.push(
					<li
						key={ i }
						className={ `storeengine-pagination-list__item ${
							i === page
								? 'storeengine-pagination-list__item-active'
								: ''
						}` }
						onClick={ () => handlePageChange( i ) }
						role="presentation"
						aria-current={ i === page ? 'page' : false }
					>
						{ i }
					</li>
				);
			}
		} else {
			renderedPages.push(
				<li
					key={ 1 }
					className="storeengine-pagination-list__item"
					onClick={ () => handlePageChange( 1 ) }
					role="presentation"
				>
					1
				</li>,
				<li
					key="dots-start"
					className="storeengine-pagination-list__item storeengine-pagination-list__item-dots"
				>
					&hellip;
				</li>
			);
			for ( let i = page - 1; i <= page + 1; i++ ) {
				renderedPages.push(
					<li
						key={ i }
						className={ `storeengine-pagination-list__item ${
							i === page
								? 'storeengine-pagination-list__item-active'
								: ''
						}` }
						onClick={ () => handlePageChange( i ) }
						role="presentation"
						aria-current={ i === page ? 'page' : false }
					>
						{ i }
					</li>
				);
			}
			renderedPages.push(
				<li
					key="dots-end"
					className="storeengine-pagination-list__item storeengine-pagination-list__item-dots"
				>
					&hellip;
				</li>,
				<li
					key={ totalPages }
					className="storeengine-pagination-list__item"
					onClick={ () => handlePageChange( totalPages ) }
					role="presentation"
				>
					{ totalPages }
				</li>
			);
		}

		return renderedPages;
	};

	return (
		<div className="storeengine-pagination">
			<Button
				isDisabled={ ! showPrevButton }
				icon={
					<span
						className="storeengine-icon storeengine-icon--expand-left"
						aria-hidden={ true }
					/>
				}
				onClick={ () => handlePageChange( 1 ) }
				ariaLabel={ __( 'Goto first page', 'storeengine' ) }
				ariaHidden={ ! showPrevButton }
			/>
			<Button
				isDisabled={ ! showPrevButton }
				icon={
					<span
						className="storeengine-icon storeengine-icon--arrow-left"
						aria-hidden={ true }
					/>
				}
				onClick={ () => handlePageChange( Math.max( 1, page - 1 ) ) }
				ariaLabel={ sprintf(
					// translators: %d: Previous/Next Page Number.
					__( 'Goto page %d', 'storeengine' ),
					Math.max( 1, page - 1 )
				) }
				ariaHidden={ ! showPrevButton }
			/>

			{ totalPages > 1 && (
				<ul className="storeengine-pagination-list">
					{ renderPageNumbers() }
				</ul>
			) }

			<Button
				isDisabled={ ! showNextButton }
				icon={
					<span
						className="storeengine-icon storeengine-icon--arrow-right"
						aria-hidden={ true }
					/>
				}
				onClick={ () =>
					handlePageChange( Math.min( totalPages, page + 1 ) )
				}
				ariaLabel={ sprintf(
					// translators: %d: Previous/Next Page Number.
					__( 'Goto page %d', 'storeengine' ),
					Math.min( totalPages, page + 1 )
				) }
				ariaHidden={ ! showNextButton }
			/>
			<Button
				isDisabled={ ! showNextButton }
				icon={
					<span
						className="storeengine-icon storeengine-icon--expand-right"
						aria-hidden={ true }
					/>
				}
				onClick={ () => handlePageChange( totalPages ) }
				ariaLabel={ __( 'Goto last page', 'storeengine' ) }
				ariaHidden={ ! showNextButton }
			/>
		</div>
	);
};

Pagination.propTypes = propTypes;
export default Pagination;
