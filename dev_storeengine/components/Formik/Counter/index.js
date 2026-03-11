import React from 'react';
import PropTypes from 'prop-types';
import { Field, useFormikContext } from 'formik';
import Button from '@Components/Button';
import { __ } from '@wordpress/i18n';

import './styles.scss';

const propTypes = {
	title: PropTypes.string,
	subtitle: PropTypes.string,
	desc: PropTypes.string,
	name: PropTypes.string,
	placeholder: PropTypes.string,
	suffix: PropTypes.string,
	min: PropTypes.number,
	max: PropTypes.number,
	isRequired: PropTypes.number,
};

export default function Counter( props ) {
	const {
		title = '',
		subtitle = '',
		name = '',
		placeholder = '',
		suffix = '',
		min = 0,
		max,
		isRequired = false,
	} = props;
	const { values, setFieldValue } = useFormikContext();
	const handleDecrement = () => {
		setFieldValue( name, parseInt( values[ name ] - 1 ) );
	};
	const handleIncrement = () => {
		setFieldValue( name, parseInt( values[ name ] + 1 ) );
	};
	return (
		<div
			className={ `storeengine-form-group ${
				suffix && 'storeengine-form-group--' + suffix
			}` }
		>
			<div className="form-info">
				<label htmlFor={ name }>
					{ title }{ ' ' }
					{ isRequired && (
						<abbr
							className="storeengine-required"
							title={ __( 'Required', 'storeengine' ) }
						>
							*
						</abbr>
					) }
				</label>
				{ subtitle && (
					<span className="storeengine-sub-title">{ subtitle }</span>
				) }
			</div>
			<div className="form-body">
				<Button
					type="button"
					className="minus-btn"
					label="-"
					onClick={ handleDecrement }
					ariaLabel={ __( 'Decrease value by 1', 'storeengine' ) }
				/>
				<Field
					id={ name }
					name={ name }
					placeholder={ placeholder }
					min={ min }
					max={ max }
					type="number"
					onChange={ ( e ) =>
						setFieldValue( name, Number( e.target.value ) )
					}
				/>
				<Button
					type="button"
					className="plus-btn"
					label="+"
					onClick={ handleIncrement }
					ariaLabel={ __( 'Increase value by 1', 'storeengine' ) }
				/>
			</div>
		</div>
	);
}

Counter.propTypes = propTypes;
