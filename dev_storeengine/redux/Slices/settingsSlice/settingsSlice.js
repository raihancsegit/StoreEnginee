import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import {
	API,
	namespace,
	makeRequest,
	currencies,
	makeRequest2,
} from '@Utils/helper';
import { showNotification } from '../notificationSlice/notificationSlice';
import { addAdminNotices } from '../adminNoticeSlice/adminNoticeSlice';
import { __ } from '@wordpress/i18n';
import {
	createNewShipping,
	createNewShippingMethodForZone,
	deleteShippingMethod,
	deleteShippingZone,
	fetchAllShippings,
	fetchShippingMethodsForZone,
	updateShippingMethod,
	updateShippingZone,
} from './ShippingActions';
import { createNewTax, deleteTax, fetchAllTax, updateTax } from './taxActions';

const formValueTransform = ( values ) => {
	return Object.entries( values ).reduce( ( acc, [ key, value ] ) => {
		if ( value !== undefined && value !== 'undefined' ) {
			acc[ key ] = value;
		}
		return acc;
	}, {} );
};

export const fetchSettings = createAsyncThunk(
	'storeengine/fetchSettings',
	async ( args = {}, thunkAPI ) => {
		try {
			const { is_setup = false } = args;
			const res = await API.get( namespace + 'settings', {
				params: { is_setup },
			} );
			if ( res.data.admin_notices ) {
				thunkAPI.dispatch(
					addAdminNotices( res?.data?.admin_notices || [] )
				);
				delete res.data.admin_notices;
			}
			return res.data;
		} catch ( e ) {
			thunkAPI.dispatch(
				showNotification( {
					message: e,
					isShow: true,
					type: 'error',
				} )
			);
		}
	}
);

export const updateSettings = createAsyncThunk(
	'storeengine/updateSettings',
	async (
		{ values, action = 'update_base_settings', childObjectKey = '' },
		thunkAPI
	) => {
		try {
			const formValues = formValueTransform( values );

			const res = await makeRequest2( action, { ...formValues } );

			if ( action === 'update_base_settings' ) {
				window.StoreEngineGlobal.currency_options = {
					...window.StoreEngineGlobal.currency_options,
					currency: formValues?.store_currency,
					currency_position: formValues?.store_currency_position,
					currency_thousand_separator:
						formValues?.store_currency_thousand_separator,
					currency_decimal_separator:
						formValues?.store_currency_decimal_separator,
					currency_decimal_limit:
						formValues?.store_currency_decimal_limit,
					currency_symbol:
						currencies.find(
							( item ) => item.code === formValues?.store_currency
						)?.symbol ?? '',
				};
			}
			return res;
		} catch ( e ) {
			thunkAPI.dispatch(
				showNotification( {
					message: e?.response?.data?.message ?? e?.message,
					isShow: true,
					type: 'error',
				} )
			);
		}
	}
);

export const updateEmailSettings = createAsyncThunk(
	'storeengine/updateEmailSettings',
	async (
		{ values, action = 'update_email_settings', childObjectKey = '' },
		thunkAPI
	) => {
		try {
			const formValues = formValueTransform( values );
			const res = await makeRequest(
				action,
				{ ...formValues },
				false,
				'_email'
			);
			thunkAPI.dispatch(
				showNotification( {
					message: __( 'Settings Saved!', 'storeengine' ),
					isShow: true,
					type: 'success',
				} )
			);
			return res.data.data;
		} catch ( e ) {
			thunkAPI.dispatch(
				showNotification( {
					message: e,
					isShow: true,
					type: 'error',
				} )
			);
		}
	}
);
export const updateInvoiceSettings = createAsyncThunk(
	'storeengine/updateInvoiceSettings',
	async (
		{ values, action = 'update_invoice_settings', childObjectKey = '' },
		thunkAPI
	) => {
		try {
			const formValues = formValueTransform( values );
			const res = await makeRequest(
				action,
				{ ...formValues },
				false,
				'_invoice'
			);
			thunkAPI.dispatch(
				showNotification( {
					message: __( 'Settings Saved!', 'storeengine' ),
					isShow: true,
					type: 'success',
				} )
			);
			return res.data.data;
		} catch ( e ) {
			thunkAPI.dispatch(
				showNotification( {
					message: e,
					isShow: true,
					type: 'error',
				} )
			);
		}
	}
);

export const updatePaymentsSettings = createAsyncThunk(
	'storeengine/updatePaymentsSettings',
	async ( payments, thunkAPI ) => {
		try {
			const response = await API.post(
				namespace + 'settings/payment-gateways',
				{ config: payments }
			);

			thunkAPI.dispatch( fetchSettings() );
			thunkAPI.dispatch(
				showNotification( {
					message: __( 'Settings Saved!', 'storeengine' ),
					isShow: true,
					type: 'success',
				} )
			);
			return response?.data;
		} catch ( e ) {
			thunkAPI.dispatch(
				showNotification( {
					message: e,
					isShow: true,
					type: 'error',
				} )
			);
		}
	}
);

export const updateAffiliateSettings = createAsyncThunk(
	'storeengine/updateAffiliateSettings',
	async ( formData, thunkAPI ) => {
		try {
			const res = await makeRequest2( 'update_affiliate_settings', {
				...formData,
			} );
			thunkAPI.dispatch(
				showNotification( {
					message: __( 'Affiliate Settings Saved!', 'storeengine' ),
					isShow: true,
					type: 'success',
				} )
			);
			return formData;
		} catch ( e ) {
			thunkAPI.dispatch(
				showNotification( {
					message: e,
					isShow: true,
					type: 'error',
				} )
			);
		}
	}
);

const settingsSlice = createSlice( {
	name: 'settings',
	initialState: {
		data: false,
		loading: true,
	},
	reducers: {
		updateCurrentTaxPage: ( state, action ) => {
			state.taxes.currentPage = action.payload;
		},
		updateTaxItemPerPage: ( state, action ) => {
			state.taxes.itemPerPage = action.payload;
		},
	},
	extraReducers: ( builder ) => {
		builder
			.addCase( fetchSettings.pending, ( state ) => {
				state.loading = true;
			} )
			.addCase( fetchSettings.fulfilled, ( state, action ) => {
				state.loading = false;
				state.data = action.payload;
			} )
			.addCase( fetchSettings.rejected, ( state ) => {
				state.loading = false;
			} )
			//updated settings
			.addCase( updateSettings.fulfilled, ( state, action ) => {
				state.loading = false;
				state.data = {
					...state.data,
					...action.payload,
				};
			} )
			//updated Emaiil Settings
			.addCase( updateEmailSettings.fulfilled, ( state, action ) => {
				state.loading = false;
				state.data = {
					...state.data,
					email: action.payload,
				};
			} )
			//updated invoice Settings
			.addCase( updateInvoiceSettings.fulfilled, ( state, action ) => {
				state.loading = false;
				state.data = {
					...state.data,
					invoice: action.payload,
				};
			} )
			//updated Payment Settings
			.addCase( updatePaymentsSettings.fulfilled, ( state, action ) => {
				state.loading = false;
				state.data = {
					...state.data,
					...action.payload,
				};
			} )
			//updated Affiliate Settings
			.addCase( updateAffiliateSettings.fulfilled, ( state, action ) => {
				state.loading = false;
				state.data = {
					...state.data,
					affiliate: action.payload,
				};
			} )
			//Create Shiping
			.addCase( createNewShipping.fulfilled, ( state, action ) => {
				state.loading = false;
				if ( state.shippingZones ) {
					state.shippingZones = [
						...state.shippingZones,
						action.payload,
					];
					return;
				}

				state.shippingZones = [ action.payload ];
			} )
			//fetch Shipings
			.addCase( fetchAllShippings.fulfilled, ( state, action ) => {
				state.loading = false;
				state.shippingZones = [ ...action.payload ];
			} )
			//update Shiping
			.addCase( updateShippingZone.fulfilled, ( state, action ) => {
				state.loading = false;
				state.shippingZones = state.shippingZones.map( ( item ) => {
					if (
						parseInt( item.zone_id ) ===
						parseInt( action.payload.zone_id )
					) {
						return { ...item, ...action.payload };
					}
					return item;
				} );
			} )
			//delete Shiping
			.addCase( deleteShippingZone.fulfilled, ( state, action ) => {
				state.loading = false;
				state.shippingZones = state.shippingZones.filter(
					( item ) =>
						parseInt( item.zone_id ) !== parseInt( action.payload )
				);
			} )
			// fetchShippingMethodsForZone
			.addCase(
				fetchShippingMethodsForZone.fulfilled,
				( state, action ) => {
					state.loading = false;
					state.shippingMethods = action.payload;
				}
			)
			// createNewShippingMethodForZone
			.addCase(
				createNewShippingMethodForZone.fulfilled,
				( state, action ) => {
					state.loading = false;
				}
			)
			//update Shipingmethod
			.addCase( updateShippingMethod.fulfilled, ( state, action ) => {
				state.loading = false;
			} )
			//delete Shipingmethod
			.addCase( deleteShippingMethod.fulfilled, ( state, action ) => {
				state.loading = false;
				state.shippingZones = state.shippingZones.map( ( item ) => {
					if (
						parseInt( item.zone_id ) !==
						parseInt( action.payload.zone_id )
					) {
						return {
							...item,
							shipping_methods: item.shipping_methods.filter(
								( method ) =>
									parseInt( method.instance_id ) !==
									parseInt( action.payload.instance_id )
							),
						};
					}
					return item;
				} );
			} )
			//fetch tax
			.addCase( fetchAllTax.fulfilled, ( state, action ) => {
				state.loading = false;
				state.taxes = {
					data: action.payload?.data,
					itemPerPage: action.payload?.per_page || 10,
					currentPage: action.payload?.currentPage || 1,
					totalItems: action.payload?.totalItems || 0,
				};
			} )
			//create tax
			.addCase( createNewTax.fulfilled, ( state, action ) => {
				state.loading = false;
				state.taxes = {
					...( state?.taxes || {
						itemPerPage: 10,
						currentPage: 1,
						totalItems: 0,
					} ),
					data: [ action.payload, ...state.taxes.data ],
				};
			} )
			//update tax
			.addCase( updateTax.fulfilled, ( state, action ) => {
				state.loading = false;
				state.taxes.data = state.taxes.data.map( ( item ) =>
					item.id === action.payload.id
						? { ...item, ...action.payload }
						: item
				);
			} )
			//delete tax
			.addCase( deleteTax.fulfilled, ( state, action ) => {
				state.loading = false;
				state.taxes.data = state.taxes.data.filter(
					( item ) => item.id !== action.payload.id
				);
			} );
	},
} );

export const { updateTaxItemPerPage, updateCurrentTaxPage } =
	settingsSlice.actions;
export default settingsSlice.reducer;
