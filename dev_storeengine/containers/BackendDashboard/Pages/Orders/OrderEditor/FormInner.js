import { Form, useFormikContext } from 'formik';
import Customer from './Customer';
import Product from './Product';
import { __ } from '@wordpress/i18n';
import SubTopBar from '@Components/SubTopBar';
import OrderNotes from '@Components/OrderNotes';
import OrderStatus from './OrderStatus';

import CustomerAddress from '@Components/CustomerAddress';
import Invoice from './Invoice';

const orderStatus = [
	{
		label: __( 'All', 'storeengine' ),
		value: 'all',
	},
	{
		label: __( 'Completed', 'storeengine' ),
		value: 'completed',
	},
	{
		label: __( 'Pending Payment', 'storeengine' ),
		value: 'pending_payment',
	},
	{
		label: __( 'Payment Confirmed', 'storeengine' ),
		value: 'payment_confirmed',
	},
	{
		label: __( 'Processing', 'storeengine' ),
		value: 'processing',
	},
	{
		label: __( 'Cancelled', 'storeengine' ),
		value: 'cancelled',
	},
];

const FormInner = ( { heading } ) => {
	const { values } = useFormikContext();
	return (
		<div className="storeengine-page-content">
			<SubTopBar heading={ heading } status={ values.paid_status } />
			<Form className="storeengine-page-content--order">
				<div className="storeengine-page-content__left">
					<Product />
				</div>
				<div className="storeengine-page-content__right">
					<OrderStatus />
					<Customer />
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
						order_id={ values?.ID }
						notes={ values?.notes || [] }
					/>
				</div>
			</Form>
		</div>
	);
};

export default FormInner;
