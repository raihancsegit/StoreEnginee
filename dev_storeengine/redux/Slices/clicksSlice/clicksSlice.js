import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import {
	API,
	current_user_can,
	current_user_id,
	namespace,
	is_admin,
	makeRequest,
	makeRequest2,
} from '@Utils/helper';
import { __ } from '@wordpress/i18n';
import { showNotification } from '../notificationSlice/notificationSlice';

export const createNewClick = createAsyncThunk(
	'storeengine/createNewClick',
	async ( formData, thunkAPI ) => {
		try {
			const data = await makeRequest2( 'get_a_click', { ...formData } );
			return data;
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

export const addNewClick = createAsyncThunk(
	'storeengine/addNewClick',
	async ( id, thunkAPI ) => {
		try {
			const data = await makeRequest2( 'get_a_click_by_id', {
				user_id: id,
			} );
			return data;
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

export const getClick = createAsyncThunk(
	'storeengine/getClick',
	async ( id, thunkAPI ) => {
		try {
			const data = await makeRequest2( 'get_a_referral_clicks', {
				referral_id: id,
			} );
			return data;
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

export const updateClick = createAsyncThunk(
	'storeengine/updateClick',
	async ( { id, formData }, thunkAPI ) => {
		try {
			const response = await API.post(
				`${ namespace }storeengine_product/${ parseInt( id ) }`,
				{ ...formData }
			);
			thunkAPI.dispatch(
				showNotification( {
					message: __( `Click Updated!`, 'storeengine' ),
					isShow: true,
					type: 'success',
				} )
			);
			return response.data;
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

export const deleteClick = createAsyncThunk(
	'storeengine/deleteClick',
	async ( { ID }, thunkAPI ) => {
		try {
			const response = await API.delete(
				`${ namespace }storeengine_product/${ parseInt( ID ) }`
			);
			thunkAPI.dispatch(
				showNotification( {
					message: __( `Click deleted!`, 'storeengine' ),
					isShow: true,
					type: 'success',
				} )
			);
			return response.data;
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

export const restoreClick = createAsyncThunk(
	'storeengine/restoreClick',
	async ( formData, thunkAPI ) => {
		const updatedFormData = {
			...formData,
			product_content: formData?.product_content?.raw ?? '',
		};
		try {
			const response = await API.post(
				`${ namespace }storeengine_product/${ parseInt(
					formData.ID
				) }`,
				updatedFormData
			);
			thunkAPI.dispatch(
				showNotification( {
					message: __( `Click Restored!`, 'storeengine' ),
					isShow: true,
					type: 'success',
				} )
			);
			return response.data;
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

export const fetchAllClicks = createAsyncThunk(
	'storeengine/fetchAllClicks',
	async (
		{ status = 'publish', page = 1, per_page = 10, search = '' },
		thunkAPI
	) => {
		let params = {
			status: status === 'all' ? 'any' : status,
			page,
			per_page,
			context: 'edit',
		};
		if ( ! is_admin || current_user_can.manage_options === false ) {
			params = { ...params, author: current_user_id };
		}

		if ( search ) {
			params = { ...params, search };
		}

		try {
			const response = await makeRequest( 'get_all_clicks' );
			return {
				data: response.data.data,
				totalItems: parseInt( response.headers[ 'x-wp-total' ] ),
			};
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

const clicksSlice = createSlice( {
	name: 'clicks',
	initialState: {
		data: [],
		loading: false,
	},
	extraReducers: ( builder ) => {
		builder
			// fetch clicks
			.addCase( fetchAllClicks.pending, ( state ) => {
				state.loading = true;
			} )
			.addCase( fetchAllClicks.fulfilled, ( state, action ) => {
				state.loading = false;
				state.data = action.payload.data;
				state.totalItems = action.payload.totalItems;
			} )
			.addCase( fetchAllClicks.rejected, ( state ) => {
				state.loading = false;
			} )
			// create a new click
			.addCase( createNewClick.pending, ( state ) => {
				state.loading = true;
			} )
			.addCase( createNewClick.fulfilled, ( state, action ) => {
				state.loading = false;
				state.data = [ action.payload, ...state.data ];
			} )
			.addCase( createNewClick.rejected, ( state ) => {
				state.loading = false;
			} )
			// add new click
			.addCase( addNewClick.pending, ( state ) => {
				state.loading = true;
			} )
			.addCase( addNewClick.fulfilled, ( state, action ) => {
				state.loading = false;
				state.data = [ action.payload, ...state.data ];
			} )
			.addCase( addNewClick.rejected, ( state ) => {
				state.loading = false;
			} )
			// get click
			.addCase( getClick.pending, ( state ) => {
				state.loading = true;
			} )
			.addCase( getClick.fulfilled, ( state, action ) => {
				state.loading = false;
				if ( ! action.payload ) {
					return;
				}
				state.data = action.payload;
			} )
			.addCase( getClick.rejected, ( state ) => {
				state.loading = false;
			} )
			// update click
			.addCase( updateClick.pending, ( state ) => {
				state.loading = true;
			} )
			.addCase( updateClick.fulfilled, ( state, action ) => {
				state.loading = false;
				state.data = state.data.map( ( item ) => {
					if (
						parseInt( item.affiliate_id ) ===
						parseInt( action.payload.affiliate_id )
					) {
						return { ...item, ...action.payload };
					}
					return item;
				} );
			} )
			.addCase( updateClick.rejected, ( state ) => {
				state.loading = false;
			} )
			// delete click
			.addCase( deleteClick.pending, ( state ) => {
				state.loading = true;
			} )
			.addCase( deleteClick.fulfilled, ( state, action ) => {
				state.loading = false;
				state.data = [
					...state.data.filter(
						( item ) =>
							parseInt( item.affiliate_id ) !==
							parseInt( action.payload.affiliate_id )
					),
				];
			} )
			.addCase( deleteClick.rejected, ( state ) => {
				state.loading = false;
			} )
			// restore click
			.addCase( restoreClick.pending, ( state ) => {
				state.loading = true;
			} )
			.addCase( restoreClick.fulfilled, ( state, action ) => {
				state.loading = false;
				state.data = [
					...state.data.map( ( item ) => {
						if (
							parseInt( item.affiliate_id ) ===
							parseInt( action.payload.affiliate_id )
						) {
							return {
								...item,
								...action.payload,
							};
						}
						return item;
					} ),
				];
			} )
			.addCase( restoreClick.rejected, ( state ) => {
				state.loading = false;
			} );
	},
} );

export default clicksSlice.reducer;
