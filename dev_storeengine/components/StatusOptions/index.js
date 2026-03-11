import React, { useEffect, useRef, useState } from 'react';
import PropTypes from 'prop-types';
import { createPortal } from 'react-dom';
import { capitalizeFirstLetter } from '@Utils/helper';
import classNames from 'classnames';

import './styles.scss';

const propTypes = {
	children: PropTypes.object,
	itemStatus: PropTypes.string,
	value: PropTypes.string,
	options: PropTypes.shape( {
		items: PropTypes.arrayOf(
			PropTypes.shape( {
				label: PropTypes.string.isRequired,
				value: PropTypes.oneOfType( [
					PropTypes.string,
					PropTypes.number,
				] ).isRequired,
			} )
		),
	} ),
	onChangeHandler: PropTypes.func,
	isDisabled: PropTypes.bool,
	suffix: PropTypes.string,
};

const StatusOptions = ( props ) => {
	const {
		value = 'pending',
		options = { items: [] },
		onChangeHandler = () => {},
		isDisabled = false,
		suffix = '',
	} = props;

	const [ isOpenDropdown, setOpenDropdown ] = useState( false );

	const menuItemRef = useRef( null );
	const relativeTo = useRef( null );

	const handleClick = ( e ) => {
		if (
			menuItemRef?.current &&
			! menuItemRef?.current?.contains( e.target )
		) {
			setOpenDropdown( false );
		}
	};

	const handleMenuToggle = () => {
		if ( isDisabled ) {
			return;
		}
		setOpenDropdown( ! isOpenDropdown );
	};

	useEffect( () => {
		document.addEventListener( 'mousedown', handleClick );
		return () => document.removeEventListener( 'mousedown', handleClick );
	}, [] );

	useEffect( () => {
		if ( isOpenDropdown && relativeTo.current ) {
			const rect = relativeTo.current.getBoundingClientRect();
			const x = rect.left + window.pageXOffset;
			const y = rect.top + window.pageYOffset;
			const buttonHeight = relativeTo.current.offsetHeight;
			menuItemRef.current.style.position = 'absolute';
			menuItemRef.current.style.left = `${ x - 50 }px`;
			menuItemRef.current.style.top = `${ y + buttonHeight + 5 }px`;
			document.body.appendChild( menuItemRef.current );
		} else if (
			relativeTo.current &&
			relativeTo.current.parentNode === document.body
		) {
			document.body.removeChild( menuItemRef.current );
		}
	}, [ isOpenDropdown, relativeTo ] );

	return (
		<>
			<button
				className={ classNames( {
					'storeengine-dropdown-option': true,
					'storeengine-dropdown-option--disabled': isDisabled,
					'storeengine-status': true,
					[ 'storeengine-status--' + value ]: value,
					'has-border': ! value,
				} ) }
				type="button"
				ref={ relativeTo }
				onClick={ handleMenuToggle }
			>
				<span className="label">
					{ options.items.find( ( i ) => i.value === value )?.label ||
						capitalizeFirstLetter( value ) }
				</span>
				{ ! isDisabled ? (
					<span
						className={ `storeengine-icon storeengine-icon--arrow-down` }
						aria-hidden={ true }
					/>
				) : null }
			</button>
			{ createPortal(
				<div
					className={ classNames( {
						'storeengine-dropdown-option__lists': true,
						show: isOpenDropdown,
						[ 'storeengine-dropdown-option__lists-' + suffix ]:
							suffix,
					} ) }
					ref={ menuItemRef }
				>
					{ isOpenDropdown && (
						<ul className="storeengine-more-status-options">
							{ options.items.map( ( item, index ) => (
								<li
									className={ classNames( {
										'storeengine-more-status-options__item': true,
										[ 'storeengine-more-status-options__item--' +
										item.value ]: item.value,
										active: item.value === value,
										'storeengine-more-status-options__item-disabled':
											item?.disabled || item?.isDisabled,
									} ) }
									role="presentation"
									onClick={ () => {
										onChangeHandler( item.value );
										setOpenDropdown( false );
									} }
									key={ index }
								>
									{ item.label }
								</li>
							) ) }
						</ul>
					) }
				</div>,
				document.body
			) }
		</>
	);
};

StatusOptions.propTypes = propTypes;

export default StatusOptions;
