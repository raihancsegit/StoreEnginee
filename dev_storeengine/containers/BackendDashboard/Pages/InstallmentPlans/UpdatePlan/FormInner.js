import { Form, useFormikContext } from 'formik';
import Customer from './Customer';
import Product from './Product';
import { __ } from '@wordpress/i18n';
import SubTopBar from '@Components/SubTopBar';
import PlanStatus from './PlanStatus';
import OrderNotes from '@Components/OrderNotes';
import CustomerAddress from '@Components/CustomerAddress';
import Invoice from './Invoice';
import RelatedOrders from './RelatedOrders';
import Schedule from './Schedule';
import React from 'react';

const FormInner = ( { heading } ) => {
	const { values } = useFormikContext();
	return (
		<div className="storeengine-page-content">
			<SubTopBar heading={ heading } status={ values.paid_status } />
			<Form className="storeengine-page-content--order">
				<div className="storeengine-page-content__left">
					<Product />
					<RelatedOrders />
				</div>
				<div className="storeengine-page-content__right">
					<PlanStatus />
					<Customer />
					<Schedule />
					<Invoice order_id={ values?.ID } />
					{ /* <Shipping /> */ }
					<CustomerAddress
						label={ __( 'Billing Address', 'storeengine' ) }
						type={ 'billing' }
					/>
					<CustomerAddress
						label={ __( 'Shipping Address', 'storeengine' ) }
						type={ 'shipping' }
					/>
					<OrderNotes
						label={ __( ' Installment Notes', 'storeengine' ) }
						order_id={ values?.ID }
						notes={ values?.notes || [] }
					/>
				</div>
			</Form>
		</div>
	);
};

export default FormInner;
