import React, { useEffect } from 'react';
import { __ } from '@wordpress/i18n';
import SubTopBar from '@Components/SubTopBar';
import CustomerOrders from './CustomerOrders';
import CustomerSubscriptions from './CustomerSubscriptions';
import CustomerPaymentMethods from './CustomerPaymentMethods';
import CustomerDetails from './CustomerDetails';
import CustomerPurchases from './CustomerPurchases';
import CustomerAddress from '@Components/CustomerAddress';
import Checkbox from '@Components/Formik/Checkbox';
import { getAddonActiveStatus } from '@Utils/helper';
import { useSelector } from 'react-redux';

import './styles.scss';

const CustomerFormInner = () => {
	const allAddons = useSelector( ( state ) => state.addons );

	return (
		<div className="storeengine-page-content">
			<SubTopBar heading={ __( 'Customer', 'storeengine' ) } />

			<div className="storeengine-page-content--customer">
				<div className="storeengine-page-content__left">
					<CustomerDetails />
					<CustomerOrders />
					{ getAddonActiveStatus( allAddons, 'subscription' ) && (
						<CustomerSubscriptions />
					) }
					{ /* <CustomerPaymentMethods /> */ }
				</div>

				<div className="storeengine-page-content__right">
					<CustomerPurchases />
					<CustomerAddress
						label={ __( 'Billing Address', 'storeengine' ) }
						type={ 'billing' }
					/>
					<CustomerAddress
						label={ __( 'Shipping Address', 'storeengine' ) }
						type={ 'shipping' }
					/>

					<div className="storeengine-content-section storeengine-pb-0">
						<p className="storeengine-heading">
							{ __( 'Stay Connected', 'storeengine' ) }
						</p>
						<Checkbox
							name={ `subscribe_to_email` }
							title={ __( 'Subscribe to emails', 'storeengine' ) }
						/>
					</div>
				</div>
			</div>
		</div>
	);
};

export default CustomerFormInner;
