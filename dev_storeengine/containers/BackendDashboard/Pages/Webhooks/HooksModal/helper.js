import { current_user_id, webhooks } from '@Utils/helper';
import { __ } from '@wordpress/i18n';

export const webhookStatus = [
	{
		label: __( 'Active', 'storeengine' ),
		value: 'publish',
	},
	{
		label: __( 'Paused', 'storeengine' ),
		value: 'draft',
	},
	{
		label: __( 'Disabled', 'storeengine' ),
		value: 'pending',
	},
];

export const webhookEvents = webhooks || [];

export const getWebhookInitialValues = ( data = null ) => {
	if ( data ) {
		const {
			status,
			author,
			title,
			meta: {
				_storeengine_webhook_delivery_url,
				_storeengine_webhook_secret,
				_storeengine_webhook_events,
			},
		} = data;

		return {
			title: title?.raw,
			author,
			status,
			meta: {
				_storeengine_webhook_delivery_url:
					_storeengine_webhook_delivery_url || '',
				_storeengine_webhook_secret: _storeengine_webhook_secret || '',
				_storeengine_webhook_events: _storeengine_webhook_events || [],
			},
		};
	}

	return {
		title: '',
		author: current_user_id,
		status: 'pending',
		meta: {
			_storeengine_webhook_delivery_url: '',
			_storeengine_webhook_secret: '',
			_storeengine_webhook_events: [],
		},
	};
};
