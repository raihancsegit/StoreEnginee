import React, { useEffect, useRef, useState } from 'react';
import PropTypes from 'prop-types';
import { createPortal } from 'react-dom';
import Button from '@Components/Button';
import { Spinner } from '@wordpress/components';
import './styles.scss';

const propTypes = {
	icon: PropTypes.string,
	options: PropTypes.array,
};

const OptionMenu = ( props ) => {
	const [ itemSelected, setItemSelected ] = useState( false );
	const {
		icon = 'menu-light',
		options,
		iconClass,
		isLoading = false,
		suffix,
	} = props;
	const menuItemRef = useRef( null );
	const relativeTo = useRef( null );
	const handleClick = ( e ) => {
		if (
			menuItemRef?.current &&
			! menuItemRef?.current?.contains( e.target ) &&
			! relativeTo.current.contains( e.target )
		) {
			setItemSelected( false );
		}
	};
	const handleMenuToggle = () => {
		setItemSelected( ! itemSelected );
	};

	useEffect( () => {
		document.addEventListener( 'mousedown', handleClick );
		return () => document.removeEventListener( 'mousedown', handleClick );
	}, [] );

	useEffect( () => {
		if ( itemSelected && relativeTo.current ) {
			const rect = relativeTo.current.getBoundingClientRect();
			const x = rect.left + window.pageXOffset;
			const y = rect.top + window.pageYOffset;
			const buttonHeight = relativeTo.current.offsetHeight;
			menuItemRef.current.style.position = 'absolute';
			menuItemRef.current.style.left = `${ x - 155 }px`;
			menuItemRef.current.style.top = `${ y + buttonHeight + 10 }px`;
			document.body.appendChild( menuItemRef.current );
		} else if (
			relativeTo.current &&
			relativeTo.current.parentNode === document.body
		) {
			document.body.removeChild( menuItemRef.current );
		}
	}, [ itemSelected, relativeTo ] );

	return (
		<>
			<button
				className={ `storeengine-dropdown-menu ${
					suffix && 'storeengine-dropdown-menu--' + suffix
				}` }
				type="button"
				ref={ relativeTo }
				onClick={ handleMenuToggle }
			>
				{ isLoading ? (
					<Spinner />
				) : (
					<>
						{ iconClass ? (
							iconClass
						) : (
							<span
								className={ `storeengine-icon storeengine-icon--${ icon }` }
							></span>
						) }
					</>
				) }
			</button>
			{ itemSelected &&
				createPortal(
					<div
						className="storeengine-dropdown-menu__lists"
						ref={ menuItemRef }
					>
						<ul className="storeengine-more-options">
							{ options.map( ( item, itemIndex ) => {
								const handleItemClick = () => {
									setItemSelected( false );
									if ( 'button' === item.type ) {
										return item?.onClick();
									}
									return null;
								};
								return (
									<React.Fragment key={ itemIndex }>
										{ item.action ? (
											<form
												className="storeengine-more-options__item"
												key={ itemIndex }
												action={ item.action }
												method={ item.method }
											>
												<Button
													preset="transparent"
													iconPosition="left"
													{ ...item }
												/>
												{ item.hasBorder && (
													<hr className="storeengine-option-separator" />
												) }
											</form>
										) : (
											<li
												className="storeengine-more-options__item"
												key={ itemIndex }
											>
												<Button
													preset="transparent"
													iconPosition="left"
													{ ...item }
													onClick={ handleItemClick }
												/>
												{ item.hasBorder && (
													<hr className="storeengine-option-separator" />
												) }
											</li>
										) }
									</React.Fragment>
								);
							} ) }
						</ul>
					</div>,
					document.body
				) }
		</>
	);
};

OptionMenu.propTypes = propTypes;
export default OptionMenu;
