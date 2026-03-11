import { __ } from '@wordpress/i18n';
import Button from '@Components/Button';
import { useFormikContext } from 'formik';
import './styles.scss';

const UpdateSubscriptionsCustomer = () => {
	const {
		values: { customer_email, customer_name },
	} = useFormikContext();
	return (
		<div className="storeengine-content-section">
			<p className="storeengine-heading">
				{ __( 'Customer', 'storeengine' ) }
			</p>

			<p className="storeengine-title">
				{ customer_name ?? __( 'N/A', 'storeengine' ) }
			</p>

			<span className="storeengine-sub-title">
				{ customer_email ?? __( 'N/A', 'storeengine' ) }
			</span>

			{ /* <Button
				type="button"
				preset="blue"
				size="sm"
				label={ __( 'View Customer', 'storeengine' ) }
				suffix="subscriptions-customer"
			/> */ }
		</div>
	);
};

export default UpdateSubscriptionsCustomer;
