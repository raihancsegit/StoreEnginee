import React from 'react';
import StoreEngineSelect from '@Components/StoreEngineSelect';
import Text from '@Components/Formik/Text';
import { __ } from '@wordpress/i18n';
import { useFormikContext } from 'formik';
import StoreEngineEditor from '@Components/StoreEngineEditor/QuillEditor';
import { useSelector } from 'react-redux';

import StoreEngineSeparator from '@Components/StoreEngineSeparator';
// options
import OrderConfirmationAdmin from './Options/OrderConfirmation/OrderConfirmationAdmin';
import OrderConfirmationCustomer from './Options/OrderConfirmation/OrderConfirmationCustomer';
import OrderInvoiceCustomer from './Options/OrderInvoice/OrderInvoiceCustomer';
import OrderNoteCustomer from './Options/OrderNote/OrderNoteCustomer';
import OrderRefundCustomer from './Options/OrderRefund/OrderRefundCustomer';
import OrderStatusCustomer from './Options/OrderStatus/OrderStatusCustomer';

import './styles.scss';
import NewUserNotification from '@Containers/BackendDashboard/Pages/Settings/Tabs/Email/Options/NewUserNotification/NewUserNotification';
import AbandonedCheckoutFirst from '@Containers/BackendDashboard/Pages/Settings/Tabs/Email/Options/AbandonedCheckoutFirst';
import AbandonedCheckoutSecond from '@Containers/BackendDashboard/Pages/Settings/Tabs/Email/Options/AbandonedCheckoutSecond';
import AbandonedCheckoutThird from '@Containers/BackendDashboard/Pages/Settings/Tabs/Email/Options/AbandonedCheckoutThird';

// @TODO implement both (html with text alt body)
const contentTypeOptions = [
	{ value: 'plainText', label: 'Plain Text' },
	{ value: 'html', label: 'HTML' },
];

const Email = () => {
	const { values, setFieldValue } = useFormikContext();
	const { email } = values;
	const addonsSavedData = useSelector( ( state ) => state.addons );
	const isActiveInvoice = addonsSavedData?.invoice;

	return (
		<div className="storeengine-content-section storeengine-content-section--email">
			<div className="storeengine-settings-tab-content__email">
				<h2 className="storeengine-heading">
					{ __( 'General', 'storeengine' ) }
				</h2>
				<h4 className="storeengine-title">
					{ __(
						'For all outgoing StoreEngine notification emails.',
						'storeengine'
					) }
				</h4>
				<Text
					name="email.form_name"
					title={ __( 'Name', 'storeengine' ) }
					subtitle={ __(
						'The common name for all the outgoing emails.',
						'storeengine'
					) }
					placeholder={ __( 'Sender Name', 'storeengine' ) }
					value={ email?.form_name }
					setFieldValue={ setFieldValue }
					prefix="email-name"
				/>
				<Text
					name="email.email_address"
					title={ __( 'E-Mail Address', 'storeengine' ) }
					subtitle={ __(
						'All emails will be send from this email address.',
						'storeengine'
					) }
					placeholder={ __( 'Sender E-Mail', 'storeengine' ) }
					value={ email?.email_address }
					setFieldValue={ setFieldValue }
					prefix="email-address"
				/>
				<h4 className="storeengine-heading">
					{ __( 'Email Template', 'storeengine' ) }
				</h4>
				<div className="storeengine-flex storeengine-mb-6">
					<div className="storeengine-title-subtitle">
						<span className="storeengine-title">
							{ __( 'Content Type', 'storeengine' ) }
						</span>
						<span className="storeengine-sub-title">
							{ __( 'Select content type', 'storeengine' ) }
						</span>
					</div>
					<StoreEngineSelect
						name="email.email_content_type"
						className="storeengine-select storeengine-select--email "
						suffix="content-type"
						options={ contentTypeOptions }
						value={ contentTypeOptions.find(
							( item ) => item.value === email?.email_content_type
						) }
						onChangeHandler={ ( options ) =>
							setFieldValue( 'email.email_content_type', options )
						}
					/>
				</div>
				<StoreEngineSeparator />
				<div className="form-group form-group--footer-text">
					<div className="form-info">
						<label htmlFor="email_content_type">
							{ __( 'Footer Text', 'storeengine' ) }
						</label>
					</div>
					<div className="form-body">
						<StoreEngineEditor
							id="footer_text"
							suffix="footer_text"
							name="email.footer_text"
							defaultValue={ email?.footer_text }
							saveValueHandler={ setFieldValue }
							allowPDFEmbedder={ false }
							isPdf={ false }
							isAudio={ false }
							isVideo={ false }
							enableBuilder={ false }
						/>
					</div>
				</div>
			</div>

			<OrderConfirmationCustomer />

			<OrderConfirmationAdmin />

			<StoreEngineSeparator />
			{ isActiveInvoice && (
				<>
					<OrderInvoiceCustomer />
					<StoreEngineSeparator />
				</>
			) }

			<OrderNoteCustomer />

			<StoreEngineSeparator />

			<OrderRefundCustomer />

			<StoreEngineSeparator />

			<OrderStatusCustomer />

			<NewUserNotification />

			<AbandonedCheckoutFirst />

			<AbandonedCheckoutSecond />

			<AbandonedCheckoutThird />

			{ /* <StoreEngineSeparator /> */ }

			{ /* <EmailVerify /> */ }
		</div>
	);
};
export default Email;
