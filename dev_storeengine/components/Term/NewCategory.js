import React, { useState } from 'react';
import Button from '@Components/Button';
import PropTypes from 'prop-types';
import TermOption from '@Components/TermForm/TermOption';
import { __ } from '@wordpress/i18n';
import { useDispatch } from 'react-redux';
import { showNotification } from '@Redux/Slices/notificationSlice/notificationSlice';
import { createNewCategory } from '@Redux/Slices/categorySlice/categorySlice';

import './styles.scss';

const propTypes = {
	data: PropTypes.array,
	type: PropTypes.string,
};

const NewCategory = ( props ) => {
	const {
		data = [],
		type = 'storeengine_product_category',
		values,
		saveValueHandler,
		propertyName,
		autoInsert,
	} = props;
	const [ isOpen, setIsOpen ] = useState( false );
	const [ name, setName ] = useState( '' );
	const [ parent, setParent ] = useState( '' );
	const [ isLoading, setIsLoading ] = useState( false );

	const dispatch = useDispatch();

	const onClickHandler = () => {
		if ( name.trim() !== '' ) {
			setIsLoading( true );
			setIsOpen( true );

			const params = { name };
			if ( parent !== '' ) {
				params.parent = parent;
			}

			if ( type === 'product' ) {
				dispatch( createNewCategory( params ) ).then(
					( { payload: data } ) => {
						dispatch(
							showNotification( {
								message: __( 'Category Added', 'storeengine' ),
								isShow: true,
								type: 'success',
							} )
						);
						if ( autoInsert ) {
							saveValueHandler( propertyName, [
								...values,
								data.id,
							] );
						}
						setIsLoading( false );
					}
				);
			}

			setTimeout( () => {
				setName( '' );
				setParent( '' );
				setIsOpen( false );
			}, 500 );
		}
	};

	return (
		<React.Fragment>
			{ ! isOpen ? (
				<Button
					type="button"
					size="sm"
					onClick={ () => setIsOpen( ! isOpen ) }
					label={ __( 'Add New Category', 'storeengine' ) }
					icon={
						<span className="storeengine-icon  storeengine-icon--add"></span>
					}
					preset="transparent"
					suffix="add-new-category"
				/>
			) : (
				<div className="storeengine-create-widget-form">
					<div className="storeengine-create-widget-form__item storeengine-mb-6">
						<label
							htmlFor="newCatName"
							className="storeengine-title storeengine-mb-2"
						>
							{ __( 'New Category Name', 'storeengine' ) }
						</label>
						<input
							type="text"
							className="storeengine-input"
							id="newCatName"
							name="name"
							placeholder=""
							value={ name }
							onChange={ ( e ) => setName( e.target.value ) }
						/>
					</div>

					<div className="storeengine-create-widget-form__item storeengine-mb-6">
						<label
							htmlFor="newCatParentId"
							className="storeengine-title"
						>
							{ __( 'Parent Category', 'storeengine' ) }
						</label>
						<select
							className="editor-post-taxonomies__hierarchical-terms-input"
							id="newCatParentId"
							name="parent"
							onChange={ ( e ) => setParent( e.target.value ) }
						>
							<option
								label={ __(
									'— Parent Category —',
									'storeengine'
								) }
							/>
							{ data.length > 0 &&
								data.map( ( item, index ) => (
									<TermOption item={ item } key={ index } />
								) ) }
						</select>
					</div>

					<div className="storeengine-create-widget-form__item storeengine-create-widget-form__item--button">
						<Button
							type="button"
							onClick={ onClickHandler }
							isLoading={ isLoading }
							label={ __( 'Create', 'storeengine' ) }
							preset="blue"
							size="sm"
						/>
						<Button
							type="button"
							size="sm"
							onClick={ () => setIsOpen( ! isOpen ) }
							label={ __( 'Cancel', 'storeengine' ) }
							preset="light-red"
						/>
					</div>
				</div>
			) }
		</React.Fragment>
	);
};

NewCategory.propTypes = propTypes;
export default NewCategory;
