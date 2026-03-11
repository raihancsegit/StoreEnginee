import React from 'react';
import { useFormikContext } from 'formik';
import { __ } from '@wordpress/i18n';
import Select from '@Components/Formik/Select';
import { getFilteredOptions, orderStatusItem } from '../helper';

const PlanStatus = ( { ID } ) => {
	const { values, setFieldValue } = useFormikContext();
	const options = ! ID
		? orderStatusItem
		: getFilteredOptions( orderStatusItem, values?.status, ID );

	return (
		<div className="storeengine-content-section storeengine-content-section--product-organize storeengine-pb-0">
			<p className="storeengine-heading">
				{ __( ' Installment Status', 'storeengine' ) }
			</p>
			<Select
				title={ __( ' Installment Status', 'storeengine' ) }
				options={ options }
				name="status"
				value={
					values?.status
						? orderStatusItem.find(
								( item ) => item.value === values?.status
						  )
						: orderStatusItem[ 0 ]
				}
				onChange={ ( value ) => setFieldValue( 'status', value ) }
			/>
		</div>
	);
};

export default PlanStatus;
