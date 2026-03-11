import React from 'react';
import PropTypes from 'prop-types';
import { Field, useFormikContext } from 'formik';
import { __ } from '@wordpress/i18n';
import Button from '../../Button';
import Label from '@Components/Formik/Label';

import './styles.scss';

const propTypes = {
	title: PropTypes.string,
	subtitle: PropTypes.string,
	desc: PropTypes.string,
	error: PropTypes.string,
	name: PropTypes.string,
	placeholder: PropTypes.string,
	value: PropTypes.string,
	prefix: PropTypes.string,
	readOnly: PropTypes.bool,
	className: PropTypes.string,
	isRequired: PropTypes.bool,
	autocomplete: PropTypes.string,
	tooltip: PropTypes.string,
};

export default function Password( {
	name,
	value,
	title,
	subtitle,
	desc,
	error,
	placeholder,
	prefix,
	readOnly = false,
	autocomplete = 'off',
	isRequired = false,
	tooltip = '',
} ) {
	const { setFieldValue } = useFormikContext();
	const [ showPassword, setShowPassword ] = React.useState( false );
	return (
		<div
			className={ `storeengine-password${
				prefix ? ' storeengine-password--' + prefix : ''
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
				<div className="storeengine-password-wrapper">
					<Field
						id={ name }
						className="storeengine-input"
						type={ showPassword ? 'text' : 'password' }
						name={ name }
						placeholder={ placeholder }
						// defaultValue={ value ? value : '' }
						onChange={ ( e ) =>
							setFieldValue( name, e.target.value )
						}
						autoComplete={ autocomplete }
						readOnly={ readOnly }
						required={ isRequired }
					/>
					{ showPassword ? (
						<Button
							preset="transparent"
							suffix="password-toggle"
							onClick={ () => setShowPassword( false ) }
							ariaLabel={ __( 'Hide password', 'storeengine' ) }
							icon={
								<span
									className="storeengine-icon storeengine-icon--eye"
									aria-hidden={ true }
								/>
							}
						/>
					) : (
						<Button
							preset="transparent"
							suffix="password-toggle"
							onClick={ () => setShowPassword( true ) }
							ariaLabel={ __( 'Show password', 'storeengine' ) }
							icon={
								<span
									aria-hidden={ true }
									className="storeengine-icon storeengine-icon--eye-alt"
								/>
							}
						/>
					) }
				</div>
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
