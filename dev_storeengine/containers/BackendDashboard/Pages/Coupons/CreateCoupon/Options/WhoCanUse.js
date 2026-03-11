import React from 'react';
import { __ } from '@wordpress/i18n';
import { useFormikContext } from 'formik';
import StoreEngineSelect from '@Components/StoreEngineSelect';
import Select from 'react-select';
import SpecificCustomers from './SpecificCustomers';

const users = [
	{
		label: __( 'All Customers', 'storeengine' ),
		value: 'allCustomer',
	},
	{
		label: __( 'New Customers Only', 'storeengine' ),
		value: 'newCustomer',
	},
	{
		label: __( 'Current Customers Only', 'storeengine' ),
		value: 'currentCustomer',
	},
	{
		label: __( 'Specific Customers Only', 'storeengine' ),
		value: 'specificCustomer',
	},
];

const WhoCanUse = () => {
	const { values, setFieldValue } = useFormikContext();

	return (
		<div
			id="whoCanUse"
			className="storeengine-content-section storeengine-content-section__who-can-use"
		>
			<p className="storeengine-heading">
				{ __( 'Who can use', 'storeengine' ) }
			</p>

			<div className="storeengine-tab-content___who-can-use--body">
				<Select
					id="meta._storeengine_coupon_who_can_use"
					name="meta._storeengine_coupon_who_can_use"
					className="storeengine-select storeengine-select__width-full storeengine-mt-4"
					classNamePrefix="storeengine-react-select"
					options={ users }
					value={
						values.meta._storeengine_coupon_who_can_use
							? users.find(
									( option ) =>
										option.value ===
										values.meta
											._storeengine_coupon_who_can_use
							  )
							: users[ 0 ]
					}
					onChange={ ( option ) => {
						setFieldValue(
							'meta._storeengine_coupon_who_can_use',
							option.value
						);
					} }
				/>
				{ values.meta._storeengine_coupon_who_can_use ===
					'specificCustomer' && <SpecificCustomers /> }
			</div>
		</div>
	);
};

export default WhoCanUse;
