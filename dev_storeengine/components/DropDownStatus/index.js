import React, { useEffect, useRef, useState } from 'react';
import PropTypes from 'prop-types';
import { createPortal } from 'react-dom';
import { __ } from '@wordpress/i18n';
import classNames from 'classnames';

import './styles.scss';

const propTypes = {
	children: PropTypes.object,
	itemStatus: PropTypes.string,
	value: PropTypes.string,
	options: PropTypes.object,
	onChangeHandler: PropTypes.func,
	suffix: PropTypes.string,
};

const DropDownStatus = ( props ) => {
	const {
		value = 'pending',
		options = {},
		onChangeHandler = () => {},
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
					'storeengine-dropdown-status-option': true,
					'storeengine-status': true,
					[ 'storeengine-status--' + value ]: value,
					'has-border': ! value,
				} ) }
				type="button"
				ref={ relativeTo }
				onClick={ handleMenuToggle }
			>
				{ value ? (
					<span className="label">{ value }</span>
				) : (
					<span className="storeengine-default-label">
						{ __( 'Select…', 'storeengine' ) }
					</span>
				) }
				<span
					className={ `storeengine-icon storeengine-icon--arrow-down` }
					aria-hidden={ true }
				/>
			</button>
			{ createPortal(
				<div
					className={ classNames( {
						'storeengine-dropdown-status-option__lists': true,
						show: isOpenDropdown,
						[ 'storeengine-dropdown-status-option--lists-' +
						suffix ]: suffix,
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
										'storeengine-disabled': item.isDisabled,
									} ) }
									role="presentation"
									onClick={ () => {
										if ( ! item.isDisabled ) {
											onChangeHandler( item.value );
											setOpenDropdown( false );
										}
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

DropDownStatus.propTypes = propTypes;
export default DropDownStatus;
