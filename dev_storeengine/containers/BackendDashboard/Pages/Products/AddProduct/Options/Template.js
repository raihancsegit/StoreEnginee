import React, { useState } from 'react';
import Text from '@Components/Formik/Text';
import { useFormikContext } from 'formik';
import Button from '@Components/Button';
import { __ } from '@wordpress/i18n';
import ReactModal from '@Components/Modal/ReactModal';
import OptionMenu from '@Components/OptionMenu';
import Select from 'react-select';

const Template = () => {
	const [ openTemplateModal, setOpenTemplateModal ] = useState( false );
	const { values, setFieldValue } = useFormikContext();
	const templateOptions = [
		{ value: '', label: __( 'Select Template', 'storeengine' ) },
		{ value: 'default', label: __( 'Default', 'storeengine' ) },
		{
			value: 'tshirtTemplate',
			label: __( 'Tshirt Template', 'storeengine' ),
		},
		{
			value: 'shirtTemplate',
			label: __( 'Shirt Template', 'storeengine' ),
		},
	];
	const handleRemoveAction = () => {
		setFieldValue( 'storeengine_product_template', [] );
	};
	const handleAddNewTemplate = () => {
		let templateValue = values?.storeengine_new_product_template
			.split( ' ' )
			.join( '' );
		templateValue =
			templateValue.charAt( 0 ).toLowerCase() + templateValue.slice( 1 );
		setFieldValue( 'storeengine_product_template', [ templateValue ] );
	};
	return (
		<>
			{ values?.storeengine_product_template?.length === 0 ? (
				<div
					id="productTemplate"
					className="storeengine-content-section storeengine-content-section__template"
				>
					<p className="storeengine-content-section--title">
						{ __( 'Template', 'storeengine' ) }
					</p>
					<div className="storeengine-content-section__template--form-control">
						<label htmlFor="saved-template">
							{ __( 'Saved Template', 'storeengine' ) }
						</label>
						<Select
							className="storeengine-content-section__template--form-control-select"
							options={ templateOptions }
							value={ templateOptions.filter(
								( item ) =>
									item.value ===
									values.storeengine_product_template[ 0 ]
							) }
							onChange={ ( selectOption ) =>
								setFieldValue( 'storeengine_product_template', [
									selectOption.value,
								] )
							}
						/>
						<Button
							label={ __( '+ Add new template', 'storeengine' ) }
							preset="light-blue"
							size="lg"
							onClick={ () => setOpenTemplateModal( true ) }
							style={ { marginTop: '10px' } }
						/>
						<ReactModal
							title={ __( 'Template Name', 'storeengine' ) }
							isOpen={ openTemplateModal }
							isEnabledHeader={ true }
							onRequestClose={ () =>
								setOpenTemplateModal( false )
							}
							suffix="create-customer"
						>
							<Text
								name={ 'storeengine_new_product_template' }
								placeholder={ 'Exa:- T-shirt Template' }
							/>
							<div className="storeengine-react-modal__footer">
								<Button
									type="button"
									onClick={ () =>
										setOpenTemplateModal( false )
									}
									preset="border-blue"
									label={ __( 'Cancel', 'storeengine' ) }
								/>
								<Button
									type="button"
									label={ __( 'Submit', 'storeengine' ) }
									onClick={ handleAddNewTemplate }
								/>
							</div>
						</ReactModal>
					</div>
				</div>
			) : (
				<div className="storeengine-content-section">
					<div className="storeengine-content-section--heading">
						<h3 className="storeengine-content-section--title">
							{ __( 'Template Name', 'storeengine' ) }
						</h3>
						<OptionMenu
							options={ [
								{
									type: 'button',
									label: __( 'View', 'storeengine' ),
								},
								{
									type: 'button',
									label: __( 'Remove', 'storeengine' ),
									onClick: () => {
										handleRemoveAction();
									},
								},
							] }
						/>
					</div>

					{ values?.storeengine_product_template }
				</div>
			) }
		</>
	);
};

export default Template;
