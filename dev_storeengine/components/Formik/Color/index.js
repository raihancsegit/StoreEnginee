import React, { useMemo, memo } from 'react';
import { Field, useFormikContext } from 'formik';
import Button from '@Components/Button';
import PropTypes from 'prop-types';
import _ from 'lodash';
import { __, sprintf } from '@wordpress/i18n';
import './styles.scss';

const propTypes = {
	title: PropTypes.string,
	subtitle: PropTypes.string,
	desc: PropTypes.string,
	error: PropTypes.string,
	name: PropTypes.string,
	resetValue: PropTypes.string,
	value: PropTypes.string,
	readOnly: PropTypes.bool,
	isRequired: PropTypes.bool,
};

function Color( {
	title,
	name,
	subtitle,
	desc,
	error,
	resetValue = '',
	value = '',
	readOnly = false,
	isRequired = false,
} ) {
	const id = useMemo( () => _.uniqueId( name + '_' ), [ name ] );
	const { setFieldValue } = useFormikContext();

	// @FIXME 2x-rendering when color picker focus off or value changes.

	return (
		<div className="form-group form-group__color">
			{ title && (
				<div className="form-info">
					<div className="form-info__title">
						<label htmlFor={ `${ id }-picker` }>
							{ title }{ ' ' }
							{ title && isRequired && (
								<abbr
									className="storeengine-required"
									title={ __( 'Required', 'storeengine' ) }
								>
									*
								</abbr>
							) }
						</label>
					</div>
					{ subtitle && (
						<span className="sub-title">{ subtitle }</span>
					) }
				</div>
			) }
			<div className="form-body form-body__color">
				<Field
					className="color-text-field"
					id={ `${ id }-input` }
					type="text"
					name={ name }
					onChange={ ( e ) => setFieldValue( name, e.target.value ) }
					readOnly={ readOnly }
					required={ isRequired }
				/>
				<Field
					className="color-field"
					id={ `${ id }-picker` }
					type="color"
					name={ name }
					onChange={ ( e ) => setFieldValue( name, e.target.value ) }
					readOnly={ readOnly }
					required={ isRequired }
				/>
				{ resetValue && (
					<Button
						ariaLabel={ sprintf(
							// translators: %s. Button (label) being reset.
							__( 'Reset %s', 'storeengine' ),
							title
						) }
						preset="transparent"
						onClick={ () => setFieldValue( name, resetValue ) }
						icon={
							<span
								className="storeengine-icon storeengine-icon--reset"
								aria-hidden={ true }
							/>
						}
						suffix="reset"
					/>
				) }
				{ desc && <span className="desc">{ desc }</span> }
				{ error && (
					<label htmlFor={ `${ id }-picker` } className="error">
						{ error }
					</label>
				) }
			</div>
		</div>
	);
}

Color.propTypes = propTypes;

export default memo( Color );
