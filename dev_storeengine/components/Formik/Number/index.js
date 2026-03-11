import React from 'react';
import PropTypes from 'prop-types';
import { Field, useFormikContext } from 'formik';
import Label from '@Components/Formik/Label';

import './styles.scss';

const propTypes = {
	title: PropTypes.string,
	subtitle: PropTypes.string,
	desc: PropTypes.string,
	error: PropTypes.string,
	name: PropTypes.string,
	value: PropTypes.number,
	currency: PropTypes.oneOfType( [ PropTypes.string, PropTypes.bool ] ),
	isDisabled: PropTypes.bool,
	readOnly: PropTypes.bool,
	isRequired: PropTypes.bool,
	tooltip: PropTypes.string,
};

export default function Number( props ) {
	const {
		title = '',
		name = '',
		subtitle = '',
		desc = '',
		error = '',
		currency = null,
		readOnly = false,
		isRequired = false,
		isDisabled = false,
		percentage,
		placeholder,
		suffix,
		unit,
		tooltip = '',
		max = null,
		min = null,
		step = null,
		onBlur,
	} = props;

	const { setFieldValue } = useFormikContext();
	const fieldValue = ! currency || ! percentage || ! desc || ! unit;

	const wrapperClassNames = [
		'storeengine-mb-6 storeengine-width-full storeengine-number-field',
	];

	if ( suffix ) {
		wrapperClassNames.push( 'storeengine-form-group--' + suffix );
	}
	const fieldWrapperClassNames = [ 'storeengine-number-field--items' ];
	if ( currency || percentage || unit ) {
		fieldWrapperClassNames.push( 'storeengine-price-input' );
	}
	if ( percentage ) {
		fieldWrapperClassNames.push( 'storeengine-input-percentage' );
	}
	if ( unit ) {
		fieldWrapperClassNames.push( 'storeengine-input-unit' );
	}

	return (
		<div className={ wrapperClassNames.join( ' ' ) }>
			{ title && (
				<Label
					htmlFor={ name }
					title={ title }
					subtitle={ subtitle }
					isRequired={ isRequired }
					tooltip={ tooltip }
				/>
			) }
			<div className={ fieldWrapperClassNames.join( ' ' ) }>
				<Field
					className={ `store-number-field${
						fieldValue ? ' storeengine-input' : ''
					} ${
						suffix === 'short-field' ? 'custom-short-field' : ''
					}` }
					id={ name }
					type="number"
					name={ name }
					placeholder={ placeholder }
					max={ max }
					min={ min }
					step={ step }
					onChange={ ( e ) =>
						setFieldValue( name, parseFloat( e.target.value ) )
					}
					readOnly={ readOnly }
					required={ isRequired }
					disabled={ isDisabled }
					onBlur={ onBlur }
				/>
				{ currency && (
					<div
						className="storeengine-currency-field"
						dangerouslySetInnerHTML={ {
							__html:
								true === currency
									? window.StoreEngineGlobal.currency_options
											.currency
									: currency,
						} }
					/>
				) }
				{ percentage && (
					<div className="storeengine-currency-field">%</div>
				) }
				{ unit && (
					<span className="storeengine-unit-field">{ unit }</span>
				) }
				{ desc && (
					<span className="storeengine-desc-field">{ desc }</span>
				) }
				{ error && (
					<label htmlFor={ name } className="error">
						{ error }
					</label>
				) }
			</div>
		</div>
	);
}

Number.propTypes = propTypes;
