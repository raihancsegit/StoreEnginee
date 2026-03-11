import React from 'react';
import PostTitle from '@Components/PostTitle';
import Text from '@Components/Formik/Text';
import { __ } from '@wordpress/i18n';
import { useFormikContext } from 'formik';
import Select from 'react-select';
import { webhookStatus, webhookEvents } from './helper';

const HooksFormInner = () => {
	const { values, setFieldValue } = useFormikContext();

	return (
		<div className="storeengine-hook-form">
			<div className="storeengine-hook-form__title storeengine-mb-6">
				<label htmlFor="webhook-title" className="storeengine-title">
					{ __( 'Webhook Name', 'storeengine' ) }
					<abbr
						className="storeengine-required"
						title={ __( 'Required', 'storeengine' ) }
					>
						*
					</abbr>
				</label>
				<PostTitle
					id="webhook-title"
					name="title"
					label={ __( 'Add hooks title here', 'storeengine' ) }
					defaultValue={ values.title }
					saveValueHandler={ setFieldValue }
				/>
			</div>

			<div className="storeengine-hook-form--event storeengine-mb-6">
				<div className="storeengine-title-subtitle">
					<label
						htmlFor="webhook-events"
						className="storeengine-title storeengine-mb-2"
					>
						{ __( 'Events Type', 'storeengine' ) }
						<abbr
							className="storeengine-required"
							title={ __( 'Required', 'storeengine' ) }
						>
							*
						</abbr>
					</label>
				</div>
				<Select
					id="webhook-events"
					placeholder={ __( 'Select Event', 'storeengine' ) }
					options={ webhookEvents }
					value={ webhookEvents.filter( ( item ) =>
						values?.meta?._storeengine_webhook_events?.includes(
							item.value
						)
					) }
					onChange={ ( options ) =>
						setFieldValue(
							'meta._storeengine_webhook_events',
							options.map( ( item ) => item.value )
						)
					}
					isMulti={ true }
					required={ true }
				/>
			</div>

			<div className="storeengine-hook-form--delivery">
				<Text
					title={ __( 'Delivery URL', 'storeengine' ) }
					name="meta._storeengine_webhook_delivery_url"
					type="url"
					placeholder={ __( 'Add url here', 'storeengine' ) }
					defaultValue={
						values?.meta?._storeengine_webhook_delivery_url
					}
					saveValueHandler={ setFieldValue }
					isRequired={ true }
				/>
			</div>
			<div className="storeengine-hook-form__flex-item storeengine-mb-6">
				<div className="storeengine-title-subtitle">
					<label
						htmlFor="webhook-status"
						className="storeengine-title"
					>
						{ __( 'Status', 'storeengine' ) }
						<abbr
							className="storeengine-required"
							title={ __( 'Required', 'storeengine' ) }
						>
							*
						</abbr>
					</label>
					<span className="storeengine-sub-title">
						{ __(
							'Only publish webhooks will trigger selected events.',
							'storeengine'
						) }
					</span>
				</div>
				<div className="storeengine-column-items">
					<Select
						id="webhook-status"
						options={ webhookStatus }
						value={ webhookStatus.find(
							( item ) => item.value === values.status
						) }
						onChange={ ( option ) =>
							setFieldValue( 'status', option.value )
						}
						isMulti={ false }
						required={ true }
					/>
				</div>
			</div>
			<div className="storeengine-hook-form__secret">
				<Text
					title={ __( 'Secret (optional)', 'storeengine' ) }
					name="meta._storeengine_webhook_secret"
					placeholder={ __( 'Add secret here', 'storeengine' ) }
					defaultValue={ values?.meta?._storeengine_webhook_secret }
					saveValueHandler={ setFieldValue }
				/>
			</div>
		</div>
	);
};

export default HooksFormInner;
