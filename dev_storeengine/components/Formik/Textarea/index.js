import React from 'react';
import PropTypes, { elementType } from 'prop-types';
import { Field, useFormikContext } from 'formik';
import Label from '@Components/Formik/Label';

import './styles.scss';

const propTypes = {
	title: PropTypes.string,
	subtitle: PropTypes.string,
	desc: PropTypes.oneOfType( [ PropTypes.string, PropTypes.element ] ),
	error: PropTypes.string,
	name: PropTypes.string,
	value: PropTypes.string,
	isRequired: PropTypes.bool,
	cols: PropTypes.number,
	rows: PropTypes.number,
	tooltip: PropTypes.string,
};

export default function Textarea( {
	title,
	name,
	subtitle,
	desc,
	error,
	placeholder,
	suffix,
	isRequired = false,
	cols = 55,
	rows = 10,
	tooltip = null,
} ) {
	const { setFieldValue } = useFormikContext();

	return (
		<div
			className={ `storeengine-textarea-wrap${
				suffix ? ' storeengine-textarea--' + suffix : ''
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
					component="textarea"
					cols={ cols }
					rows={ rows }
					id={ name }
					name={ name }
					onChange={ ( e ) => setFieldValue( name, e.target.value ) }
					placeholder={ placeholder }
					className="storeengine-textarea"
					required={ isRequired }
				/>
				{ desc && (
					<span className="storeengine-subtitle">{ desc }</span>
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

Textarea.propTypes = propTypes;
