import React from 'react';
import { __ } from '@wordpress/i18n';
import Text from '@Components/Formik/Text';

const CustomerDetails = () => {
	return (
		<div className="storeengine-content-section storeengine-pb-0">
			<p className="storeengine-heading">
				{ ' ' }
				{ __( 'Customer Details', 'storeengine' ) }
			</p>

			<div className="storeengine-d-flex">
				<Text
					title={ __( 'First Name', 'storeengine' ) }
					name="first_name"
					placeholder={ 'John' }
					prefix="create-customer"
				/>

				<Text
					title={ __( 'Last Name', 'storeengine' ) }
					name="last_name"
					placeholder={ 'Doe' }
					prefix="create-customer"
				/>
			</div>

			<div className="storeengine-flex">
				<Text
					title={ __( 'Email', 'storeengine' ) }
					name="email"
					placeholder={ 'johndoe@kodzen.com' }
					prefix="create-customer"
				/>
			</div>
		</div>
	);
};

export default CustomerDetails;
