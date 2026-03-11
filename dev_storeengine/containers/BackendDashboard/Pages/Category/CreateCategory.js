import React from 'react';
import { Field, useFormikContext } from 'formik';
import TermOption from '@Components/TermForm/TermOption';
import Tooltip from '@Components/Tooltip';
import { __ } from '@wordpress/i18n';
import { useSelector } from 'react-redux';
import { generateSlug, prepare_term_data } from '@Utils/helper';

import './styles.scss';

export default function CreateCategory() {
	const { values, setFieldValue } = useFormikContext();
	const category = useSelector( ( state ) => state.categories );
	const data = prepare_term_data( category.data );

	return (
		<React.Fragment>
			<div className="storeengine-category-field storeengine-mb-6">
				<label htmlFor="name" className="storeengine-title">
					{ __( 'Name', 'storeengine' ) }
				</label>
				<Field
					id="name"
					name="name"
					placeholder={ __(
						'Add category name here',
						'storeengine'
					) }
					onBlur={ ( e ) => {
						if ( parseInt( values.id ) === 0 ) {
							setFieldValue(
								'slug',
								generateSlug( e.target.value )
							);
						}
					} }
					className="storeengine-input"
				/>
			</div>

			<div className="storeengine-category-field storeengine-mb-6">
				<label htmlFor="slug" className="storeengine-title">
					{ __( 'Slug', 'storeengine' ) }
				</label>
				<Field
					id="slug"
					name="slug"
					placeholder={ __( 'Add slug here', 'storeengine' ) }
					onBlur={ ( e ) => {
						if ( parseInt( values.id ) === 0 ) {
							setFieldValue(
								'slug',
								generateSlug( e.target.value )
							);
						}
					} }
					className="storeengine-input"
				/>
			</div>
			<div className="storeengine-category-parent storeengine-mb-6">
				<label htmlFor="parent">
					<span className="storeengine-title">
						{ __( 'Parent Category', 'storeengine' ) }
					</span>
					<Tooltip>
						{ __(
							'Assign a parent term to create a hierarchy. The term Jazz, for example, would be the parent of Bebop and Big Band',
							'storeengine'
						) }
					</Tooltip>
				</label>
				<Field
					className="storeengine-term-select"
					id="parent"
					name="parent"
					as="select"
				>
					<option
						value="0"
						label={ __( '— Parent Category —', 'storeengine' ) }
					/>
					{ data.length > 0 &&
						data.map( ( item, index ) => (
							<TermOption item={ item } key={ index } />
						) ) }
				</Field>
			</div>

			<div className="storeengine-term__item--description">
				<label htmlFor="description" className="storeengine-title">
					{ __( 'Description', 'storeengine' ) }
				</label>
				<Field
					id="description"
					placeholder={ __(
						'Add category description here',
						'storeengine'
					) }
					name="description"
					as="textarea"
					className="storeengine-textarea storeengine-mt-2"
				/>
			</div>
		</React.Fragment>
	);
}
