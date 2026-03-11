import { createAsyncThunk } from '@reduxjs/toolkit';
import { API, namespace } from '@Utils/helper';
import { showNotification } from '../../notificationSlice/notificationSlice';
import { __ } from '@wordpress/i18n';

export const fetchAllTax = createAsyncThunk(
	'storeengine/fetchAllTax',
	async ( { page = 1, per_page = 10 }, thunkAPI ) => {
		try {
			const res = await API.get( namespace + 'taxes', {
				params: { page, per_page },
			} );
			return {
				data: res.data,
				totalItems: parseInt( res.headers[ 'x-wp-total' ] ),
				per_page,
				currentPage: page,
			};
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

export const createNewTax = createAsyncThunk(
	'storeengine/createNewTax',
	async ( values, thunkAPI ) => {
		try {
			const res = await API.post( namespace + 'taxes', values );
			thunkAPI.dispatch(
				showNotification( {
					message: __( 'Tax Rate Added!', 'storeengine' ),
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

export const updateTax = createAsyncThunk(
	'storeengine/updateTax',
	async ( formData, thunkAPI ) => {
		try {
			const res = await API.post(
				namespace + 'taxes/' + formData.id,
				formData
			);
			thunkAPI.dispatch(
				showNotification( {
					message: __( 'Tax Rate Updated', 'storeengine' ),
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

export const deleteTax = createAsyncThunk(
	'storeengine/deleteTax',
	async ( id, thunkAPI ) => {
		try {
			const res = await API.delete( namespace + 'taxes/' + id, {
				data: { force: true },
			} );
			thunkAPI.dispatch(
				showNotification( {
					message: __( 'Tax Rate Deleted!', 'storeengine' ),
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
