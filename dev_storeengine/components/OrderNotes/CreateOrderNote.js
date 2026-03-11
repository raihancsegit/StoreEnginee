import React from 'react';
import { __ } from '@wordpress/i18n';
import { Formik } from 'formik';
import Select from 'react-select';
import Textarea from '@Components/Formik/Textarea';
import Button from '@Components/Button';
import { makeRequest2 } from '@Utils/helper';
import { showNotification } from '@Redux/Slices/notificationSlice/notificationSlice';
import { useDispatch } from 'react-redux';

const noteOptions = [
	{
		label: __( 'Private Note', 'storeengine' ),
		value: 'admin',
	},
	{
		label: __( 'Note to customer', 'storeengine' ),
		value: 'customer',
	},
];

const validateOrderNote = ( values ) => {
	if ( ! values.content ) {
		throw new Error( __( 'Note content is required.', 'storeengine' ) );
	}

	if ( ! values.note_type ) {
		throw new Error( __( 'Note type is required.', 'storeengine' ) );
	}

	if ( ! [ 'admin', 'customer' ].includes( values.note_type ) ) {
		throw new Error( __( 'Invalid note type.', 'storeengine' ) );
	}
};

const CreateOrderNote = ( { type, id, onCreate } ) => {
	const dispatch = useDispatch();

	const handleSubmit = async ( values, actions ) => {
		actions.setSubmitting( true );

		try {
			validateOrderNote( values );
			const response = await makeRequest2( type + '/add_note', {
				order_id: id,
				note: values.content,
				type: values.note_type,
			} );
			onCreate( response );
			actions.resetForm();
			dispatch(
				showNotification( {
					message:
						'admin' === values.note_type
							? __( 'Order note added.', 'storeengine' )
							: __( 'New customer note added.', 'storeengine' ),
					isShow: true,
					type: 'success',
				} )
			);
		} catch ( e ) {
			dispatch(
				showNotification( { message: e, isShow: true, type: 'error' } )
			);
		}

		actions.setSubmitting( false );
	};

	return (
		<Formik
			enableReinitialize={ true }
			initialValues={ { content: '', note_type: 'admin' } }
			onSubmit={ handleSubmit }
		>
			{ ( { values, setFieldValue, handleSubmit, isSubmitting } ) => {
				return (
					<div
						className="storeengine-flex-column storeengine-flex-align-start storeengine-flex-gap-2 storeengine-pt-6"
						style={ {
							borderTop:
								'1px solid var(--storeengine-border-color)',
						} }
					>
						<Textarea
							title={ __( 'Order Note', 'storeengine' ) }
							tooltip={ __(
								'Add a note for your reference, or add a customer note (the user will be notified).',
								'storeengine'
							) }
							name="content"
							isRequired={ true }
						/>
						<div className="storeengine-flex storeengine-flex-align-center storeengine-flex-gap-12 storeengine-width-full">
							<Select
								className="storeengine-select--full storeengine-width-full"
								classNamePrefix="storeengine-react-select"
								placeholder={ __( 'Note Type', 'storeengine' ) }
								isSearchable={ false }
								isRequired={ true }
								value={
									values.note_type
										? noteOptions.filter(
												( o ) =>
													o.value === values.note_type
										  )
										: noteOptions[ 1 ]
								}
								options={ noteOptions }
								menuPlacement="top"
								onChange={ ( o ) =>
									setFieldValue( 'note_type', o?.value )
								}
							/>
							<Button
								label={ __( 'Add Note', 'storeengine' ) }
								onClick={ handleSubmit }
								isLoading={ isSubmitting }
								suffix='add-notes'
							/>
						</div>
					</div>
				);
			} }
		</Formik>
	);
};

export default CreateOrderNote;
