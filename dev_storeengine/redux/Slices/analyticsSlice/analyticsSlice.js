import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { API, makeRequest2, namespace } from '@Utils/helper';
import { __ } from '@wordpress/i18n';
import { gmdate } from '@wordpress/date';
import { showNotification } from '../notificationSlice/notificationSlice';

export const getAnalytics = createAsyncThunk(
	'storeengine/getAnalytics',
	async ( { from, to, compare }, thunkAPI ) => {
		try {
			const { data } = await API.get( `${ namespace }analytics`, {
				params: { context: 'view', from, to, compare },
			} );
			return data;
		} catch ( error ) {
			thunkAPI.dispatch(
				showNotification( {
					message: error,
					isShow: true,
					type: 'error',
				} )
			);
		}
		// try {
		// 	const response = await API.get(`${namespace}analytics`, {
		// 		params: {
		// 			context: 'edit',
		// 			start_date: gmdate('Y-m-d H:i', start),
		// 			end_date: gmdate('Y-m-d H:i', end),
		// 		},
		// 	});
		// 	return response.data;
		// } catch (error) {
		// 	thunkAPI.dispatch(
		// 		showNotification({
		// 			message: error?.response?.data?.message ?? error?.message,
		// 			isShow: true,
		// 			type: 'error',
		// 		})
		// 	);
		// }
	}
);

export const getTopProducts = createAsyncThunk(
	'storeengine/getTopProducts',
	async ( thunkAPI ) => {
		try {
			return await makeRequest2( 'top_products' );
		} catch ( error ) {
			thunkAPI.dispatch(
				showNotification( {
					message: error?.response?.data?.message ?? error?.message,
					isShow: true,
					type: 'error',
				} )
			);
		}
	}
);

export const getTopCustomers = createAsyncThunk(
	'storeengine/getTopCustomers',
	async ( thunkAPI ) => {
		try {
			return await makeRequest2( 'top_customers' );
		} catch ( error ) {
			thunkAPI.dispatch(
				showNotification( {
					message: error?.response?.data?.message ?? error?.message,
					isShow: true,
					type: 'error',
				} )
			);
		}
	}
);

const analyticsSlice = createSlice( {
	name: 'analytics',
	initialState: {
		data: null,
		loading: false,
	},
	extraReducers: ( builder ) => {
		builder
			// get all analytics
			.addCase( getAnalytics.fulfilled, ( state, action ) => {
				state.loading = false;
				state.data = action.payload;
			} )
			// get top products
			.addCase( getTopProducts.fulfilled, ( state, action ) => {
				state.loading = false;
				state.topProducts = action.payload;
			} )
			// get top customers
			.addCase( getTopCustomers.fulfilled, ( state, action ) => {
				state.loading = false;
				state.topCustomers = action.payload;
			} );
	},
} );

export default analyticsSlice.reducer;
