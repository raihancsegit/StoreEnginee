import React from 'react';
import { useFormikContext } from 'formik';
import { __ } from '@wordpress/i18n';
import Select from '@Components/Formik/Select';

const orderStatus = [
	{
		label: __( 'Active', 'storeengine' ),
		value: 'active',
	},
	{
		label: __( 'Pending', 'storeengine' ),
		value: 'pending',
	},
	{
		label: __( 'On-Hold', 'storeengine' ),
		value: 'on_hold',
	},
	{
		label: __( 'Cancelled', 'storeengine' ),
		value: 'cancelled',
	},
];

const OrderStatus = ( { ID } ) => {
	const { values, setFieldValue } = useFormikContext();

	return (
		<div className="storeengine-content-section storeengine-content-section--product-organize storeengine-pb-0">
			<p className="storeengine-heading">
				{ __( 'Subscription Status', 'storeengine' ) }
			</p>
			<Select
				title={ __( 'Subscription Status', 'storeengine' ) }
				options={ orderStatus }
				name="status"
				value={
					values?.status
						? orderStatus.find(
								( item ) => item.value === values?.status
						  )
						: orderStatus[ 0 ]
				}
				onChange={ ( value ) => setFieldValue( 'status', value ) }
			/>
		</div>
	);
};

export default OrderStatus;
