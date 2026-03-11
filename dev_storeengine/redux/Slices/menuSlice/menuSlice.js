import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { admin_menu_lists, makeRequest2 } from '@Utils/helper';
import { showNotification } from '../notificationSlice/notificationSlice';

export const fetchAdminMenuItems = createAsyncThunk(
	'storeengine/fetchAdminMenuItems',
	async ( thunkAPI ) => {
		try {
			const res = await makeRequest2( 'get_admin_menu_items' );
			return JSON.parse( res );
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

const menuSlice = createSlice( {
	name: 'menus',
	initialState: JSON.parse( admin_menu_lists ),
	extraReducers: ( builder ) => {
		builder.addCase( fetchAdminMenuItems.fulfilled, ( state, action ) => {
			return action.payload;
		} );
	},
} );

export default menuSlice.reducer;
