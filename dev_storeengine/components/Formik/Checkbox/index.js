import React from 'react';
import PropTypes from 'prop-types';
import { Field, useFormikContext } from 'formik';
import { is_pro } from '@Utils/helper';
import SwitchControl from './SwitchControl';
import Label from '@Components/Formik/Label';
import _ from 'lodash';

import './styles.scss';

const propTypes = {
	title: PropTypes.string,
	subtitle: PropTypes.string,
	desc: PropTypes.string,
	name: PropTypes.string,
	suffix: PropTypes.string,
	direction: PropTypes.bool,
	isPro: PropTypes.bool,
	tooltip: PropTypes.string,
};

export default function Checkbox( {
	title,
	subtitle,
	desc,
	name,
	suffix = '',
	isPro = false,
	direction = false,
	tooltip = null,
	isDisabled = false,
	onBlur,
} ) {
	const id = _.uniqueId( name + '_' );
	const isProOption = ! is_pro && isPro;
	const formik = useFormikContext();

	const handleCheckboxChange = ( event ) => {
		const { checked } = event.target;
		formik.setFieldValue( name, checked );
		formik.setFieldTouched( name, true );
		formik.setFieldValue( 'dirty', true );
	};

	const classNames = [ 'storeengine-checkbox' ];

	if ( suffix ) {
		classNames.push( suffix );
	}
	if ( isDisabled ) {
		classNames.push( 'disabled' );
	}

	return (
		<div className={ classNames.join( ' ' ) }>
			<div
				className={ `${
					direction
						? 'storeengine-checkbox-wrap--reverse'
						: 'storeengine-checkbox-wrap'
				}` }
			>
				{ title && (
					<Label
						htmlFor={ id }
						title={ title }
						subtitle={ subtitle }
						tooltip={ tooltip }
						isPro={ isProOption }
					/>
				) }
				<div className="storeengine-radio-container">
					<Field
						id={ id }
						type="checkbox"
						name={ name }
						component={ SwitchControl }
						disabled={ isProOption || isDisabled }
						onChange={ handleCheckboxChange }
						onBlur={ onBlur }
					/>
				</div>
			</div>
			{ desc && <p className="storeengine-checkbox--desc">{ desc }</p> }
		</div>
	);
}

Checkbox.propTypes = propTypes;
