import React, { useState, useEffect } from 'react';
import Checkbox from '@Components/Formik/Checkbox';
import Preloader from '@Components/Loader/Preloader';
import Preview from './../Preview';
import TestMail from './../TestMail';
import Text from '@Components/Formik/Text';
import { __ } from '@wordpress/i18n';
import { useFormikContext } from 'formik';
import './styles.scss';
import AutoSave from '@Components/Formik/AutoSave';
import StoreEngineEditor from '@Components/StoreEngineEditor/QuillEditor';
import { useSelector } from 'react-redux';

const UserForm = ( { index, subIndex, recipients, description } ) => {
	const { values, setFieldValue } = useFormikContext();
	const { email } = values;
	const addonsSavedData = useSelector( ( state ) => state.addons );
	const isActiveInvoiceAddon = addonsSavedData?.invoice;
	const invoice = isActiveInvoiceAddon ? '{invoice_button}' : '';
	const [ isContentLoading, setContentLoading ] = useState( true );
	const subjectVariable = {
		order_confirmation_admin:
			'{user_display_name} {order_id} {site_title} {site_url}',
		order_confirmation_customer:
			'{user_display_name} {order_id} {site_title} {site_url}',
		order_invoice_customer:
			'{user_display_name} {order_id} {site_title} {site_url}',
		order_note_customer:
			'{user_display_name} {order_id} {site_title} {site_url}',
		order_refund_customer:
			'{user_display_name} {order_id} {site_title} {site_url}',
		order_status_customer:
			'{user_display_name} {order_id} {site_title} {site_url}',
		new_user_notification:
			'{user_display_name} {site_title} {site_url} {store_name}',
		abandoned_cart_first_customer:
			'{user_display_name} {customer_first_name} {customer_last_name} {site_title} {site_url}',
		abandoned_cart_second_customer:
			'{user_display_name} {customer_first_name} {customer_last_name} {site_title} {site_url}',
		abandoned_cart_third_customer:
			'{user_display_name} {customer_first_name} {customer_last_name} {site_title} {site_url}',
	};
	const descriptionVariable = {
		order_confirmation_admin: `{user_display_name} {user_email} {order_id} {order_created_date} {order_payment_method} {order_totals} {order_items} ${ invoice }`,
		order_confirmation_customer: `{user_display_name} {user_email} {order_id} {order_created_date} {order_payment_method} {order_totals} {order_items} ${ invoice }`,
		order_invoice_customer: `{user_display_name} {user_email} {order_id} {order_created_date} {order_payment_method} {order_totals} {order_items} ${ invoice }`,
		order_note_customer: `{user_display_name} {user_email} {order_id} {order_created_date} {order_payment_method} {order_totals} {order_items} ${ invoice }`,
		order_refund_customer: `{user_display_name} {user_email} {order_id} {order_created_date} {order_payment_method} {order_totals} {order_items} ${ invoice }`,
		order_status_customer: `{user_display_name} {user_email} {order_id} {order_created_date} {order_payment_method} {order_totals} {order_items} ${ invoice }`,
		new_user_notification: `{user_display_name} {user_email} {user_password} {user_first_name} {user_last_name} {store_name} {sign_in_url}`,
		abandoned_cart_first_customer: `{user_display_name} {customer_first_name} {customer_last_name} {customer_email} {abandoned_cart_discount} {abandoned_cart_discount_code} {abandoned_cart_discount_expired_in} {abandoned_cart_button} {cart_items} {cart_totals}`,
		abandoned_cart_second_customer: `{user_display_name} {customer_first_name} {customer_last_name} {customer_email} {abandoned_cart_discount} {abandoned_cart_discount_code} {abandoned_cart_discount_expired_in} {abandoned_cart_button} {cart_items} {cart_totals}`,
		abandoned_cart_third_customer: `{user_display_name} {customer_first_name} {customer_last_name} {customer_email} {abandoned_cart_discount} {abandoned_cart_discount_code} {abandoned_cart_discount_expired_in} {abandoned_cart_button} {cart_items} {cart_totals}`,
	};

	useEffect( () => {
		if ( index && subIndex ) {
			setContentLoading( true );
			setTimeout( () => {
				setContentLoading( false );
			}, 2000 );
		}
	}, [ index, subIndex ] );

	return (
		<div className="storeengine-email-setting-wrap">
			{ ! isContentLoading ? (
				<>
					<AutoSave />
					<div className="storeengine-email-settings-control">
						<TestMail
							templateName={ index }
							templateSubName={ subIndex }
						/>
						<Checkbox
							name={ `email.${ index }.${ subIndex }.is_enable` }
							title={ __( 'Enable/Disable', 'storeengine' ) }
							subtitle={ description }
							value={ email[ index ][ subIndex ]?.is_enable }
							setFieldValue={ setFieldValue }
							suffix="email-checkbox"
						/>

						{ recipients === true && (
							<Text
								name={ `email.${ index }.${ subIndex }.email_recipient` }
								title={ __( 'Recipients(s)', 'storeengine' ) }
								value={
									email[ index ][ subIndex ]?.email_recipient
								}
								setFieldValue={ setFieldValue }
								prefix="email-text-field"
							/>
						) }

						<Text
							name={ `email.${ index }.${ subIndex }.email_subject` }
							title={ __( 'Subject', 'storeengine' ) }
							subtitle={ `Variables: ${
								subjectVariable[
									`${
										subIndex
											? index + '_' + subIndex
											: index
									}`
								]
							}` }
							value={ email[ index ][ subIndex ]?.email_subject }
							setFieldValue={ setFieldValue }
							prefix="email-text-field"
						/>

						<Text
							name={ `email.${ index }.${ subIndex }.email_heading` }
							title={ __( 'Email Heading', 'storeengine' ) }
							value={ email[ index ][ subIndex ]?.email_heading }
							setFieldValue={ setFieldValue }
							prefix="email-text-field"
						/>
						<div className="form-group form-group--additional-content">
							<div className="form-info">
								<label
									htmlFor={ `${ index }.${ subIndex }.email_content` }
								>
									{ __(
										'Additional Content',
										'storeengine'
									) }
								</label>
							</div>
							<div className="form-body">
								<StoreEngineEditor
									suffix={ `email-${ index }-${ subIndex }-email_content` }
									name={ `email.${ index }.${ subIndex }.email_content` }
									defaultValue={
										email[ index ][ subIndex ]
											?.email_content
									}
									saveValueHandler={ setFieldValue }
									allowPDFEmbedder={ false }
									isPdf={ false }
									isAudio={ false }
									isVideo={ false }
									enableBuilder={ false }
								/>
								<span className="desc">
									<strong>
										{ __( 'Variables:', 'storeengine' ) }
									</strong>
									{
										descriptionVariable[
											`${ index }_${ subIndex }`
										]
									}
								</span>
							</div>
						</div>
					</div>
					<Preview
						templateName={ index }
						templateSubName={ subIndex }
					/>
				</>
			) : (
				<Preloader />
			) }
		</div>
	);
};

export default UserForm;
