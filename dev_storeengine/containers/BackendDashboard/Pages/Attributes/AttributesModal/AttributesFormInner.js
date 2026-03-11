import React from 'react';
import { __ } from '@wordpress/i18n';
import { Field, useFormikContext } from 'formik';
import Checkbox from '@Components/Formik/Checkbox';
import { generateSlug } from '@Utils/helper';
import Select from 'react-select';
import Tooltip from '@Components/Tooltip';

const attributesOrderByOptions = [
	{ value: 'name', label: __( 'Name', 'storeengine' ) },
	{ value: 'custom-ordering', label: __( 'Custom Ordering', 'storeengine' ) },
	{ value: 'numeric-name', label: __( 'Name ( Numeric )', 'storeengine' ) },
	{ value: 'term_id', label: __( 'Term Id', 'storeengine' ) },
];

const AttributesFormInner = ( { isError } ) => {
	const { values, setFieldValue } = useFormikContext();

	return (
		<div className="storeengine-term__form">
			<div className="storeengine-d-flex storeengine-flex-gap-16 storeengine-mb-6">
				<div className="storeengine-term-form__item--field">
					<label htmlFor="name" className="storeengine-title">
						{ __( 'Name', 'storeengine' ) }
					</label>
					<Field
						id="name"
						name="attribute_label"
						placeholder={ __( 'Attribute Name', 'storeengine' ) }
						onBlur={ ( e ) =>
							setFieldValue(
								'attribute_name',
								generateSlug( e.target.value )
							)
						}
						className="storeengine-input"
					/>
				</div>
				<div className="storeengine-term-form__item--field">
					<label htmlFor="slug" className="storeengine-title">
						{ __( 'Slug', 'storeengine' ) }
					</label>
					<Field
						id="slug"
						name="attribute_name"
						placeholder={ __( 'Attribute Slug', 'storeengine' ) }
						onBlur={ ( e ) =>
							setFieldValue(
								'attribute_name',
								generateSlug( e.target.value )
							)
						}
						className="storeengine-input"
					/>
				</div>
			</div>
			<div className="storeengine-term-form__item--field storeengine-d-flex storeengine-flex-gap-16">
				<label
					htmlFor="is_enable_archive"
					className="storeengine-title"
				>
					{ __( 'Enable Archives', 'storeengine' ) }
					<Tooltip>
						{ __(
							'Enable this if you want this attribute to have product archives in your store.',
							'storeengine'
						) }
					</Tooltip>
				</label>
				<Checkbox
					suffix="create-customer-checkbox"
					name="attribute_public"
				/>
			</div>
			<div className="storeengine-term-form__item--field storeengine-mb-6">
				<h2 className="storeengine-title storeengine-mb-2">
					{ __( 'Default sort order', 'storeengine' ) }
					<abbr className="storeengine-required" title="required">
						*
					</abbr>
				</h2>
				<Select
					name="attribute_orderby"
					menuPlacement="top"
					options={ attributesOrderByOptions }
					value={ attributesOrderByOptions.find(
						( option ) => option.value === values.attribute_orderby
					) }
					required
					className="storeengine-select"
					classNamePrefix="storeengine-react-select"
					onChange={ ( option ) =>
						setFieldValue( 'attribute_orderby', option.value )
					}
				/>
				{ isError && (
					<p>{ __( 'This field is required', 'storeengine' ) }</p>
				) }
			</div>
		</div>
	);
};

export default AttributesFormInner;
