import { Form, Formik } from 'formik';
import React from 'react';
import Button from '@Components/Button';
import { __ } from '@wordpress/i18n';
import Methods from '../Methods';
import { showNotification } from '@Redux/Slices/notificationSlice/notificationSlice';
import { useDispatch } from 'react-redux';
import SelectTree from '@Components/SelectTree';
import Text from '@Components/Formik/Text';
import {
	updateShippingZone,
	createNewShipping,
} from '@Redux/Slices/settingsSlice/ShippingActions';
import { getInitialShippingData } from '../helper';

const EditZone = ( { formData, setEditZone, zoneData } ) => {
	const dispatch = useDispatch();

	const onRequestClose = () => {
		setEditZone( {
			isEditing: false,
			formData: null,
		} );
	};

	const onSubmitHandler = ( values, actions ) => {
		let updatedValues = { ...values };
		if (
			values?.zone_locations.length > 0 &&
			typeof values?.zone_locations[ 0 ] === 'object'
		) {
			updatedValues = {
				...updatedValues,
				zone_locations: values.zone_locations.map(
					( location ) => `${ location.type }:${ location.code }`
				),
			};
		}

		if ( ! values.zone_name ) {
			dispatch(
				showNotification( {
					message: __( 'Zone name is required', 'storeengine' ),
					isShow: true,
					type: 'error',
				} )
			);
			actions.setSubmitting( false );
		} else if ( formData?.zone_id ) {
			dispatch(
				updateShippingZone( {
					zoneId: formData.zone_id,
					formData: updatedValues,
				} )
			).then( () => {
				actions.resetForm();
				onRequestClose();
			} );
		} else {
			dispatch( createNewShipping( updatedValues ) ).then( () => {
				actions.resetForm();
				onRequestClose();
			} );
		}
	};

	return (
		<Formik
			enableReinitialize={ true }
			initialValues={ getInitialShippingData( formData ) }
			onSubmit={ onSubmitHandler }
		>
			{ ( { values, submitForm, setFieldValue } ) => {
				const zoneLoactionValues = values.zone_locations.map(
					( location ) => `${ location.type }:${ location.code }`
				);
				return (
					<div className="storeengine-shipping-zone-form">
						<Text
							title={ __( 'Zone Name', 'storeengine' ) }
							prefix="zone_name"
							placeholder="Zone Name"
							name="zone_name"
							readOnly={ false }
						/>

						<div className="storeengine-column-items storeengine-mb-6">
							<h4 className="storeengine-title">
								{ __( 'Select Region', 'storeengine' ) }
							</h4>
							<SelectTree
								data={ zoneData }
								onChange={ ( options ) =>
									setFieldValue( 'zone_locations', options )
								}
								value={ zoneLoactionValues }
							/>
						</div>
						<Methods
							zone={ values }
							enableAddOption={ true }
							fieldHander={ setFieldValue }
						/>
						<div className="storeengine-flex storeengine-flex-justify-end storeengine-flex-gap-12 storeengine-mt-6">
							<Button
								type="button"
								border="gray"
								preset="white"
								label={ __( 'Cancel', 'storeengine' ) }
								onClick={ onRequestClose }
							/>

							<Button
								preset="blue"
								label={
									formData?.zone_id
										? __( 'Save', 'storeengine' )
										: __( 'Create', 'storeengine' )
								}
								onClick={ submitForm }
							/>
						</div>
					</div>
				);
			} }
		</Formik>
	);
};

export default EditZone;
