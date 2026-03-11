import React from 'react';
import PropTypes from 'prop-types';
import { Field, useFormikContext } from 'formik';
import Label from '@Components/Formik/Label';

import './styles.scss';

const propTypes = {
	className: PropTypes.string,
	title: PropTypes.string,
	subtitle: PropTypes.string,
	name: PropTypes.string,
	type: PropTypes.string,
	placeholder: PropTypes.string,
	prefix: PropTypes.string,
	readOnly: PropTypes.bool,
	isRequired: PropTypes.bool,
	onBlur: PropTypes.func,
	onFocus: PropTypes.func,
	onClick: PropTypes.func,
	autocomplete: PropTypes.string,
	isDisabled: PropTypes.bool,
	desc: PropTypes.node,
	error: PropTypes.string,
	tooltip: PropTypes.string,
};

export default function Text( {
	name,
	type = 'text',
	title,
	subtitle,
	desc,
	error,
	placeholder,
	prefix,
	readOnly = false,
	autocomplete = '',
	isRequired = false,
	tooltip = null,
	isDisabled = false,
	...otherProps
} ) {
	const { setFieldValue } = useFormikContext();
	return (
		<div
			className={ `storeengine-text${
				prefix ? ' storeengine-text--' + prefix : ''
			}` }
		>
			<Label
				htmlFor={ name }
				title={ title }
				subtitle={ subtitle }
				isRequired={ isRequired }
				tooltip={ tooltip }
			/>
			<div className="storeengine-column-items">
				<Field
					id={ name }
					className="storeengine-input"
					type={ type }
					name={ name }
					placeholder={ placeholder }
					// defaultValue={ value ? value : '' }
					onChange={ ( e ) => setFieldValue( name, e.target.value ) }
					readOnly={ readOnly }
					required={ isRequired }
					disabled={ isDisabled }
					{ ...otherProps }
					autoComplete={ autocomplete }
				/>
				{ desc && <span className="desc">{ desc }</span> }
				{ error && (
					<label htmlFor={ name } className="error">
						{ error }
					</label>
				) }
			</div>
		</div>
	);
}

Text.propTypes = propTypes;
