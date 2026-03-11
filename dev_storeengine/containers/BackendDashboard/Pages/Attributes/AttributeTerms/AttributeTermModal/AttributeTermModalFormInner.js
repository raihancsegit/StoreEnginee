import React from 'react';
import { __ } from '@wordpress/i18n';
import { Field, useFormikContext } from 'formik';
import { generateSlug } from '@Utils/helper';

const AttributeTermModalFormInner = () => {
	const { setFieldValue } = useFormikContext();

	return (
		<div className="storeengine-term__form">
			<div className="storeengine-term-form__item">
				<div className="storeengine-term-form__item--field">
					<label htmlFor="name" className="storeengine-title">
						{ __( 'Name', 'storeengine' ) }
					</label>
					<Field
						id="name"
						name="name"
						placeholder={ __( 'Add tag name here', 'storeengine' ) }
						onBlur={ ( e ) => {
							setFieldValue(
								'slug',
								generateSlug( e.target.value )
							);
						} }
						className="storeengine-input"
					/>
				</div>
				<div className="storeengine-term-form__item--field">
					<label htmlFor="slug" className="storeengine-title">
						{ __( 'Slug', 'storeengine' ) }
					</label>
					<Field
						id="slug"
						name="slug"
						placeholder={ __( 'Add slug here', 'storeengine' ) }
						onBlur={ ( e ) => {
							setFieldValue(
								'slug',
								generateSlug( e.target.value )
							);
						} }
						className="storeengine-input"
					/>
				</div>
			</div>
			<div className="storeengine-term-form__item--field">
				<label htmlFor="description" className="storeengine-title">
					{ __( 'Description', 'storeengine' ) }
				</label>
				<Field
					id="description"
					name="description"
					placeholder={ __( 'Add Description here', 'storeengine' ) }
					as="textarea"
					className="storeengine-input"
				/>
			</div>
		</div>
	);
};

export default AttributeTermModalFormInner;
