import React, { useState, useRef, useEffect } from 'react';
import PropTypes from 'prop-types';
import { __ } from '@wordpress/i18n';
import Button from '@Components/Button';
import Preloader from '@Components/Loader/Preloader';
// pages
import MultiSelectValue from './MultiSelect/MultiSelectValue';
import SearchOption from './SearchOption';
import SelectOptions from './SelectOptions';

import './styles.scss';
import Label from '@Components/Formik/Label';

const propTypes = {
	label: PropTypes.string,
	title: PropTypes.string,
	subtitle: PropTypes.string,
	desc: PropTypes.string,
	placeholder: PropTypes.string,
	value: PropTypes.oneOfType( [
		PropTypes.string,
		PropTypes.shape( {
			label: PropTypes.string.isRequired,
			value: PropTypes.oneOfType( [ PropTypes.string, PropTypes.number ] )
				.isRequired,
		} ),
	] ),
	suffix: PropTypes.string,
	isSearchable: PropTypes.bool,
	isRequired: PropTypes.bool,
	isDisabled: PropTypes.bool,
	isClearable: PropTypes.bool,
	isGrouped: PropTypes.bool,
	options: PropTypes.oneOfType( [
		PropTypes.arrayOf(
			PropTypes.shape( {
				label: PropTypes.string.isRequired,
				value: PropTypes.oneOfType( [
					PropTypes.string,
					PropTypes.number,
				] ).isRequired,
			} )
		),
		PropTypes.arrayOf(
			PropTypes.shape( {
				label: PropTypes.string.isRequired,
				options: PropTypes.arrayOf(
					PropTypes.shape( {
						label: PropTypes.string.isRequired,
						value: PropTypes.oneOfType( [
							PropTypes.string,
							PropTypes.number,
						] ).isRequired,
					} )
				),
			} )
		),
	] ),
	options_x: PropTypes.arrayOf(
		PropTypes.shape( {
			label: PropTypes.string.isRequired,
			value: PropTypes.oneOfType( [ PropTypes.string, PropTypes.number ] )
				.isRequired,
		} )
	),
	onChangeHandler: PropTypes.func,
	isMulti: PropTypes.bool,
	isLoading: PropTypes.bool,
	onMenuOpen: PropTypes.func,
	onInputChange: PropTypes.func,
	positionTop: PropTypes.string,
};

const StoreEngineSelect = ( {
	label = '',
	title,
	subtitle,
	desc,
	placeholder = __( 'Select…', 'storeengine' ),
	value = null,
	suffix = '',
	isSearchable = false,
	isClearable = false,
	isGrouped = false,
	options = [],
	onChangeHandler = () => {},
	isMulti = false,
	isLoading = false,
	onMenuOpen = () => {},
	onInputChange = () => {},
	isRequired = false,
	tooltip = null,
	isDisabled = false,
	positionTop = '100%',
} ) => {
	const inputRef = useRef( null );
	const inputValueRef = useRef( null );
	const optionsRef = useRef( null );

	const [ isToggle, setIsToggle ] = useState( false );
	const [ searchOptions, setSearchOptions ] = useState( '' );
	const [ multiSelectValue, setMultiSelectValue ] = useState(
		isMulti && value?.length ? [ ...value ] : []
	);

	// onMenuOpen
	useEffect( () => {
		if ( isToggle && searchOptions !== '' ) {
			onMenuOpen( searchOptions );
		}
	}, [ isToggle, searchOptions ] );

	// Focus on the input field when the parent is clicked
	const handleInputFocus = () => {
		inputValueRef?.current?.focus();
	};

	const handleSelectValue = ( option ) => {
		if ( isMulti ) {
			const updatedData = [];
			const existingItem = multiSelectValue.find(
				( item ) => item.value === option.value
			);
			if ( ! existingItem ) {
				updatedData.push( option );
				setMultiSelectValue( [ ...multiSelectValue, ...updatedData ] );
				onChangeHandler( [ ...multiSelectValue, ...updatedData ] );
			}
		} else {
			onChangeHandler( option.value );
		}
		setSearchOptions( '' );
	};

	const handleRemoveMultiSelectValue = ( option ) => {
		let updatedData = [ ...multiSelectValue ];
		updatedData = updatedData.filter(
			( item ) => item.value !== option.value
		);
		onChangeHandler( updatedData );
		setMultiSelectValue( updatedData );
	};

	const handleRemoveSingleSelectValue = () => {
		onChangeHandler( '' );
		setSearchOptions( '' );
	};

	useEffect( () => {
		const handleClick = ( e ) => {
			if (
				inputRef?.current &&
				! inputRef?.current?.contains( e.target )
			) {
				setIsToggle( false );
			}
		};

		document.addEventListener( 'mousedown', handleClick );

		if ( optionsRef.current ) {
			const optionsHeight = optionsRef.current.offsetHeight;
			const inputRect = inputRef.current.getBoundingClientRect();
			const spaceBelow = window.innerHeight - inputRect.bottom;
			const spaceAbove = inputRect.top;

			if ( spaceBelow < optionsHeight && spaceAbove > spaceBelow ) {
				optionsRef.current.style.top = `-${ optionsHeight + 12 }px`;
			} else {
				optionsRef.current.style.top = positionTop;
			}
		}

		return () => document.removeEventListener( 'mousedown', handleClick );
	}, [ isToggle, searchOptions, options ] );

	const renderLabel = ( option ) => {
		let optionLabel = '';
		if ( value?.value ) {
			optionLabel = options?.find(
				( optionItem ) => optionItem.value === value.value
			)?.label;
		} else {
			optionLabel = options?.find(
				( optionItem ) => optionItem.value === value
			)?.label;
		}

		if ( optionLabel ) {
			return (
				<div className="storeengine-select-single-label">
					<span>{ optionLabel }</span>
					{ isClearable && (
						<Button
							className="storeengine-remove-option"
							onClick={ () => {
								handleRemoveSingleSelectValue( option );
								optionLabel = '';
							} }
							icon={
								<span
									className="storeengine-icon storeengine-icon--close"
									aria-hidden={ true }
								/>
							}
						/>
					) }
				</div>
			);
		}
		return placeholder;
	};

	const classNames = [ 'storeengine-control', 'storeengine-custom-select' ];
	if ( suffix ) {
		classNames.push( 'storeengine-custom-select--' + suffix );
	}

	if ( isDisabled ) {
		classNames.push( 'storeengine-custom-select--disabled' );
	}

	if ( ! title && label ) {
		title = label;
	}

	// {/* eslint jsx-a11y/label-has-associated-control: 0 */}
	// {/*{label && ( <label className="storeengine-title">{label}</label> )}*/}

	return (
		<div
			role="presentation"
			className={ classNames.join( ' ' ) }
			onClick={ handleInputFocus }
		>
			{ title && (
				<Label
					title={ title }
					subtitle={ subtitle }
					isRequired={ isRequired }
					tooltip={ tooltip }
				/>
			) }
			<div
				className="storeengine-custom-select--container"
				ref={ inputRef }
			>
				{ /* input box content  */ }
				<div
					role="presentation"
					className="storeengine-custom-select--inner-content"
					onClick={ () => setIsToggle( ! isToggle ) }
				>
					{ /* Input and value content area  */ }
					<div className="storeengine-custom-select--box">
						{ isMulti ? (
							<div className="storeengine-custom-select--multi-value">
								{ multiSelectValue?.length > 0 ? (
									multiSelectValue.map( ( option, index ) => (
										<MultiSelectValue
											option={ option }
											index={ index }
											key={ index }
											handleRemoveMultiSelectValue={
												handleRemoveMultiSelectValue
											}
										/>
									) )
								) : (
									<span className="storeengine-select-default-text">
										{ placeholder }
									</span>
								) }
								{ isSearchable && (
									<SearchOption
										searchOptions={ searchOptions }
										setSearchOptions={ setSearchOptions }
										inputValueRef={ inputValueRef }
										onInputChange={ onInputChange }
									/>
								) }
							</div>
						) : (
							<div className="storeengine-custom-select--single-value">
								{ isSearchable && searchOptions?.length > 0
									? ''
									: renderLabel( value?.value ) }
								{ isSearchable && (
									<SearchOption
										searchOptions={ searchOptions }
										setSearchOptions={ setSearchOptions }
										inputValueRef={ inputValueRef }
										onInputChange={ onInputChange }
									/>
								) }
							</div>
						) }
					</div>
					{ /* Right side arrow SVG icon  */ }
					<div className="storeengine-custom-select--indicator">
						<span
							className="storeengine-icon storeengine-icon--arrow-down"
							aria-hidden={ true }
						/>
					</div>
				</div>
				{ /* dropdown options  */ }
				<div
					role="presentation"
					className={ `storeengine-custom-select--options${
						isToggle
							? ' storeengine-custom-select--options--toggle'
							: ''
					}` }
					onClick={ () => setIsToggle( ! isToggle ) }
					ref={ optionsRef }
				>
					{ isLoading ? (
						<Preloader />
					) : (
						<SelectOptions
							isGrouped={ isGrouped }
							options={ options }
							isMulti={ isMulti }
							multiSelectValue={ multiSelectValue }
							searchOptions={ searchOptions }
							handleSelectValue={ handleSelectValue }
							value={ value }
						/>
					) }
				</div>
			</div>
			{ desc && <span className="desc">{ desc }</span> }
		</div>
	);
};

StoreEngineSelect.propTypes = propTypes;
export default StoreEngineSelect;
