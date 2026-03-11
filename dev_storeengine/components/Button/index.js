import React, { useRef, useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { Spinner } from '@wordpress/components';
import { __ } from '@wordpress/i18n';

const propTypes = {
	label: PropTypes.oneOfType( [ PropTypes.string, PropTypes.element ] ),
	size: PropTypes.string,
	className: PropTypes.string,
	preset: PropTypes.string,
	bg: PropTypes.string,
	onClick: PropTypes.func,
	type: PropTypes.string,
	link: PropTypes.string,
	isLoading: PropTypes.bool,
	loadingLabel: PropTypes.string,
	loadingStatus: PropTypes.string,
	icon: PropTypes.any,
	iconPosition: PropTypes.string,
	border: PropTypes.string,
	borderRadius: PropTypes.string,
	isCircle: PropTypes.bool,
	isDisabled: PropTypes.bool,
	style: PropTypes.object,
	suffix: PropTypes.string,
	target: PropTypes.string,
	isPRo: PropTypes.bool,
	ariaLabel: PropTypes.string,
	ariaHidden: PropTypes.bool,
};

const Button = ( {
	label = '',
	size = 'md',
	preset = 'blue',
	className = '',
	onClick = () => {},
	type = 'button',
	isLoading = false,
	loadingLabel = null,
	icon = null,
	iconPosition = null,
	isCircle = false,
	border = null,
	isDisabled = false,
	borderRadius = null,
	style = {},
	link = '#',
	suffix = '',
	target = '',
	isPro = true,
	ariaLabel = '',
	ariaHidden = false,
} ) => {
	const [ btnWidth, setBtnWidth ] = useState( null );
	const btnRef = useRef( null );

	useEffect( () => {
		if ( btnRef.current && ! isLoading && ! btnWidth ) {
			setBtnWidth( btnRef.current.offsetWidth );
		}
	}, [ btnWidth, isLoading ] );

	const btnStyles = {
		...style,
		...( isLoading && btnWidth ? { width: `${ btnWidth }px` } : {} ),
	};

	ariaLabel = ariaLabel ? { 'aria-label': ariaLabel } : {};
	ariaHidden = ariaHidden ? { 'aria-hidden': ariaHidden } : {};
	const buttonClasses = [ `storeengine-btn storeengine-btn--${ size }` ];

	if ( preset ) {
		buttonClasses.push( 'storeengine-btn--preset-' + preset );
	}
	if ( iconPosition ) {
		buttonClasses.push( 'storeengine-btn--icon-' + iconPosition );
	}
	if ( isCircle ) {
		buttonClasses.push( 'storeengine-btn--circle' );
	}
	if ( border ) {
		buttonClasses.push( 'storeengine-btn--border-' + border );
	}
	if ( borderRadius ) {
		buttonClasses.push( 'storeengine-btn--border-' + borderRadius );
	}
	if ( isDisabled ) {
		buttonClasses.push( 'storeengine-btn--disabled' );
	}
	if ( suffix ) {
		buttonClasses.push( 'storeengine-btn--' + suffix );
	}

	if ( 'link' === type ) {
		const targetAttribute = target ? { target } : {};
		return (
			<a
				ref={ btnRef }
				href={ link }
				className={ className ? className : buttonClasses.join( ' ' ) }
				type={ type }
				onClick={ onClick }
				disabled={ isDisabled || isLoading }
				style={ btnStyles }
				rel="noreferrer"
				{ ...targetAttribute }
				{ ...ariaLabel }
				{ ...ariaHidden }
			>
				{ iconPosition !== 'right' && icon }
				{ isLoading ? (
					<>
						<Spinner />
						{ loadingLabel && (
							<span className="storeengine-btn--label">
								{ loadingLabel }
							</span>
						) }
					</>
				) : (
					<>
						{ label && (
							<span className="storeengine-btn--label">
								{ label }
							</span>
						) }
					</>
				) }
				{ iconPosition === 'right' && icon }
				{ ! isPro && (
					<span className="storeengine-pro-badge">
						{ __( 'PRO', 'storeengine' ) }
					</span>
				) }
			</a>
		);
	}

	return (
		<button
			ref={ btnRef }
			className={ className ? className : buttonClasses.join( ' ' ) }
			type={ type }
			onClick={ onClick }
			disabled={ isDisabled || isLoading }
			style={ btnStyles }
			{ ...ariaLabel }
			{ ...ariaHidden }
		>
			{ iconPosition !== 'right' && ! isLoading && icon }

			{ isLoading ? (
				<>
					<Spinner />
					{ loadingLabel && (
						<span className="storeengine-btn--label">
							{ loadingLabel }
						</span>
					) }
				</>
			) : (
				<>
					{ label && (
						<span className="storeengine-btn--label">
							{ label }
						</span>
					) }
				</>
			) }
			{ iconPosition === 'right' && ! isLoading && icon }
			{ ! isPro && (
				<span className="storeengine-pro-badge">
					{ __( 'PRO', 'storeengine' ) }
				</span>
			) }
		</button>
	);
};

Button.propTypes = propTypes;
export default Button;
