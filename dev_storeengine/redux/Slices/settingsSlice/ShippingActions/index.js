import { createAsyncThunk } from '@reduxjs/toolkit';
import { API, namespace } from '@Utils/helper';
import { showNotification } from '../../notificationSlice/notificationSlice';
import { __ } from '@wordpress/i18n';
import { fetchSettings } from '../settingsSlice';

// fetch all shippings zone
export const fetchAllShippings = createAsyncThunk(
	'storeengine/fetchAllShippings',
	async ( thunkAPI ) => {
		try {
			const res = await API.get( `${ namespace }shipping/zones/` );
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

// fetch single shippings zone
export const getSingleShipping = createAsyncThunk(
	'storeengine/getSingleShipping',
	async ( zoneId, thunkAPI ) => {
		try {
			const res = await API.get(
				`${ namespace }shipping/zones/${ parseInt( zoneId ) }`
			);
			thunkAPI.dispatch(
				showNotification( {
					message: __( 'Successfully Created.', 'storeengine' ),
					isShow: true,
					type: 'success',
				} )
			);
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

// create shippings zone
export const createNewShipping = createAsyncThunk(
	'storeengine/createNewShipping',
	async ( formData, thunkAPI ) => {
		try {
			const res = await API.post( `${ namespace }shipping/zones`, {
				...formData,
			} );
			thunkAPI.dispatch(
				showNotification( {
					message: __( 'Successfully Created.', 'storeengine' ),
					isShow: true,
					type: 'success',
				} )
			);
			thunkAPI.dispatch( fetchSettings() );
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

// update shippings zone
export const updateShippingZone = createAsyncThunk(
	'storeengine/updateShippingZone',
	async ( { zoneId, formData }, thunkAPI ) => {
		try {
			const res = await API.post(
				`${ namespace }shipping/zones/${ parseInt( zoneId ) }`,
				{ ...formData }
			);
			thunkAPI.dispatch(
				showNotification( {
					message: __( 'Shipping Zone Updated!', 'storeengine' ),
					isShow: true,
					type: 'success',
				} )
			);
			thunkAPI.dispatch( fetchSettings() );
			return { ...res.data, zone_id: zoneId };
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

// Delete shippings zone
export const deleteShippingZone = createAsyncThunk(
	'storeengine/deleteShippingZone',
	async ( zoneId, thunkAPI ) => {
		try {
			const res = await API.post(
				`${ namespace }shipping/zones/${ parseInt( zoneId ) }`,
				{ force: true },
				{ headers: { 'X-HTTP-Method-Override': 'DELETE' } }
			);

			thunkAPI.dispatch(
				showNotification( {
					message: __( 'Successfully Deleted!', 'storeengine' ),
					isShow: true,
					type: 'success',
				} )
			);
			thunkAPI.dispatch( fetchSettings() );
			return zoneId;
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

// fetch all shipping method depending on zone_id
export const fetchShippingMethodsForZone = createAsyncThunk(
	'storeengine/fetchShippingMethodsForZone',
	async ( zoneId, thunkAPI ) => {
		try {
			const res = await API.get(
				`${ namespace }shipping/zones/${ parseInt( zoneId ) }/methods`
			);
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

// create shipping method depending on zone
export const createNewShippingMethodForZone = createAsyncThunk(
	'storeengine/createNewShippingMethodForZone',
	async ( { zone_id, formData }, thunkAPI ) => {
		try {
			const res = await API.post(
				`${ namespace }shipping/zones/${ zone_id }/methods`,
				{
					...formData,
				}
			);
			thunkAPI.dispatch(
				showNotification( {
					message: __( 'Shipping Method Created.', 'storeengine' ),
					isShow: true,
					type: 'success',
				} )
			);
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

// fetch all shipping method
export const fetchAllShippingMethods = createAsyncThunk(
	'storeengine/fetchAllShippingMethods',
	async ( thunkAPI ) => {
		try {
			const res = await API.get( `${ namespace }shipping//methods` );
			return res;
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

// fetch single shipping method
export const fetchSingleShippingMethod = createAsyncThunk(
	'storeengine/fetchSingleShippingMethod',
	async ( { method_id, instance_id }, thunkAPI ) => {
		try {
			const res = await API.get(
				`${ namespace }shipping/methods/${ method_id }/${ instance_id }`
			);
			return res;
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

// Update shipping method
export const updateShippingMethod = createAsyncThunk(
	'storeengine/updateShippingMethod',
	async ( formData, thunkAPI ) => {
		try {
			const res = await API.post(
				`${ namespace }shipping/methods/${ formData.method_id }/${ formData.instance_id }`,
				{ ...formData }
			);
			thunkAPI.dispatch(
				showNotification( {
					message: __( 'Shipping Method Updated', 'storeengine' ),
					isShow: true,
					type: 'success',
				} )
			);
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

// Delete shipping method
export const deleteShippingMethod = createAsyncThunk(
	'storeengine/deleteShippingMethod',
	async ( { method_id, instance_id, zone }, thunkAPI ) => {
		try {
			const res = await API.post(
				`${ namespace }shipping/methods/${ method_id }/${ instance_id }`,
				{ force: true },
				{ headers: { 'X-HTTP-Method-Override': 'DELETE' } }
			);
			await thunkAPI.dispatch( fetchAllShippings() );
			thunkAPI.dispatch(
				showNotification( {
					message: __( 'Successfully Deleted!', 'storeengine' ),
					isShow: true,
					type: 'success',
				} )
			);
			return { instance_id, zone_id: zone.zone_id };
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
