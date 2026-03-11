import React from 'react';
import { Field, useFormikContext } from 'formik';
import DropdownSelectControl from '@Components/Formik/Select/DropdownSelectControl';
import { __ } from '@wordpress/i18n';
import PropTypes from 'prop-types';

import './styles.scss';
import Label from '@Components/Formik/Label';

const propTypes = {
	title: PropTypes.string,
	subtitle: PropTypes.string,
	desc: PropTypes.string,
	error: PropTypes.string,
	name: PropTypes.string,
	placeholder: PropTypes.string,
	options: PropTypes.array,
	isRequired: PropTypes.bool,
	tooltip: PropTypes.string,
};

export default function Select( {
	title,
	name,
	subtitle,
	desc,
	error,
	options,
	placeholder,
	suffix,
	isDisabled = false,
	isRequired = false,
	tooltip = '',
	width = 'full',
	marginBottom = true,
} ) {
	const { values, setFieldValue } = useFormikContext();

	return (
		<div
			className={ `storeengine-form-group storeengine-width-${ width } ${
				marginBottom && 'storeengine-mb-6'
			} ${ suffix && 'form-group--' + suffix }` }
		>
			{ title && (
				<Label
					htmlFor={ name }
					title={ title }
					subtitle={ subtitle }
					isRequired={ isRequired }
					isDisabled={ isDisabled }
					tooltip={ tooltip }
				/>
			) }
			<div className="form-body">
				<Field
					id={ name }
					name={ name }
					className="storeengine-select"
					classNamePrefix="storeengine-react-select"
					placeholder={ placeholder }
					component={ DropdownSelectControl }
					value={ options?.filter(
						( item ) => item?.value === values[ name ]
					) }
					options={ options }
					onChange={ ( option ) =>
						setFieldValue( name, option.value )
					}
					required={ isRequired }
					disabled={ isDisabled }
					isDisabled={ isDisabled }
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

Select.propTypes = propTypes;
