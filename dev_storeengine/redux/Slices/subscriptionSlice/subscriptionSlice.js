import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import {
	API,
	current_user_can,
	current_user_id,
	namespace,
	is_admin,
	makeRequest2,
} from '@Utils/helper';
import { __ } from '@wordpress/i18n';
import { showNotification } from '../notificationSlice/notificationSlice';

export const createNewSubscription = createAsyncThunk(
	'storeengine/createNewSubscription',
	async ( formData, thunkAPI ) => {
		try {
			const response = await API.post(
				namespace + 'subscription',
				formData
			);
			return response.data;
		} catch ( error ) {
			thunkAPI.dispatch(
				showNotification( {
					message: error,
					isShow: true,
					type: 'error',
				} )
			);
		}
	}
);

export const getSubscription = createAsyncThunk(
	'storeengine/getSubscription',
	async ( ID, thunkAPI ) => {
		try {
			const response = await API.get(
				`${ namespace }subscription/${ parseInt( ID ) }`,
				{ params: { context: 'edit' } }
			);
			return response.data;
		} catch ( error ) {
			thunkAPI.dispatch(
				showNotification( {
					message: error,
					isShow: true,
					type: 'error',
				} )
			);
		}
	}
);

export const updateSubscription = createAsyncThunk(
	'storeengine/updateSubscription',
	async ( { id, formData }, thunkAPI ) => {
		try {
			const response = await API.post(
				`${ namespace }subscription/${ parseInt( id ) }`,
				{ ...formData }
			);
			thunkAPI.dispatch(
				showNotification( {
					message: __(
						'Subscription Updated Successfully',
						'storeengine'
					),
					isShow: true,
					type: 'success',
				} )
			);
			return response.data;
		} catch ( error ) {
			thunkAPI.dispatch(
				showNotification( {
					message: error,
					isShow: true,
					type: 'error',
				} )
			);
		}
	}
);

export const updateSubscriptionStatus = createAsyncThunk(
	'storeengine/updateSubscriptionStatus',
	async ( { id, formData }, thunkAPI ) => {
		try {
			await makeRequest2( 'change_subscription_status', {
				subscription_id: formData.id,
				status: formData.status,
			} );
			thunkAPI.dispatch(
				showNotification( {
					message: __( 'Updated Status Successfully', 'storeengine' ),
					isShow: true,
					type: 'success',
				} )
			);
			return {
				id,
				data: formData,
			};
		} catch ( error ) {
			thunkAPI.dispatch(
				showNotification( {
					message: error,
					isShow: true,
					type: 'error',
				} )
			);
		}
	}
);

export const restoreSubscription = createAsyncThunk(
	'storeengine/restoreSubscription',
	async ( formData, thunkAPI ) => {
		try {
			const updatedFormData = {
				...formData,
				subscription_content: formData?.subscription_content?.raw ?? '',
			};
			const response = await API.post(
				`${ namespace }subscription/${ parseInt( formData.id ) }`,
				updatedFormData
			);
			thunkAPI.dispatch(
				showNotification( {
					message: __( 'Subscription Restored!', 'storeengine' ),
					isShow: true,
					type: 'success',
				} )
			);
			return response.data;
		} catch ( error ) {
			thunkAPI.dispatch(
				showNotification( {
					message: error,
					isShow: true,
					type: 'error',
				} )
			);
		}
	}
);

export const moveSubscriptionToTrash = createAsyncThunk(
	'storeengine/moveSubscriptionToTrash',
	async ( params, thunkAPI ) => {
		try {
			const response = await API.post(
				`${ namespace }subscription/${ parseInt( params.id ) }`,
				{ force: false },
				{ headers: { 'X-HTTP-Method-Override': 'DELETE' } }
			);
			thunkAPI.dispatch(
				showNotification( {
					message: __( `Moved to Trash!`, 'storeengine' ),
					isShow: true,
					type: 'success',
				} )
			);
			return response.data;
		} catch ( error ) {
			thunkAPI.dispatch(
				showNotification( {
					message: error,
					isShow: true,
					type: 'error',
				} )
			);
		}
	}
);

export const deleteSubscription = createAsyncThunk(
	'storeengine/deleteSubscription',
	async ( params, thunkAPI ) => {
		try {
			const response = await API.post(
				`${ namespace }subscription/${ parseInt( params.id ) }`,
				{ force: true },
				{ headers: { 'X-HTTP-Method-Override': 'DELETE' } }
			);
			thunkAPI.dispatch(
				showNotification( {
					message: __( `Subscription deleted`, 'storeengine' ),
					isShow: true,
					type: 'success',
				} )
			);
			return response.data;
		} catch ( error ) {
			thunkAPI.dispatch(
				showNotification( {
					message: error,
					isShow: true,
					type: 'error',
				} )
			);
		}
	}
);

export const fetchAllSubscriptions = createAsyncThunk(
	'storeengine/fetchAllSubscriptions',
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
			const response = await API.get( namespace + 'subscription', {
				params,
			} );
			return {
				data: response.data,
				totalItems: parseInt( response.headers[ 'x-wp-total' ] ),
				rowsPerPage: per_page,
				page,
				status,
				search,
			};
		} catch ( error ) {
			thunkAPI.dispatch(
				showNotification( {
					message: error,
					isShow: true,
					type: 'error',
				} )
			);
		}
	}
);

const subscriptionsSlice = createSlice( {
	name: 'subscriptions',
	initialState: {
		data: [],
		page: 1,
		rowsPerPage: 10,
		status: 'all',
		search: '',
		loading: false,
	},
	reducers: {
		updateCurrentPage: ( state, action ) => {
			state.page = action.payload;
		},
		updateItemPerPage: ( state, action ) => {
			state.rowsPerPage = action.payload;
		},
	},
	extraReducers: ( builder ) => {
		builder
			// create access groups
			.addCase( fetchAllSubscriptions.fulfilled, ( state, action ) => {
				state.loading = false;
				state.data = action.payload.data;
				state.totalItems = action.payload.totalItems;
				state.rowsPerPage = action.payload.rowsPerPage;
				state.page = action.payload.page;
				state.status = action.payload.status;
				state.search = action.payload.search;
			} )

			// create subscriptions
			.addCase( createNewSubscription.fulfilled, ( state, action ) => {
				state.loading = false;
				state.data = [ action.payload, ...state.data ];
			} )

			// get subscriptions
			.addCase( getSubscription.fulfilled, ( state, action ) => {
				state.loading = false;
				if ( ! action.payload ) {
					return;
				}
				state.data = [ action.payload ];
			} )

			// update subscriptions
			.addCase( updateSubscription.fulfilled, ( state, action ) => {
				state.loading = false;
				state.data = state.data.map( ( item ) => {
					if (
						parseInt( item.id ) === parseInt( action.payload.id )
					) {
						return { ...item, ...action.payload };
					}
					return item;
				} );
			} )

			// update subscriptions status
			.addCase( updateSubscriptionStatus.fulfilled, ( state, action ) => {
				state.loading = false;
				state.data = state.data.map( ( item ) => {
					if (
						parseInt( item.id ) === parseInt( action.payload.id )
					) {
						return { ...item, ...action.payload.data };
					}
					return item;
				} );
			} )

			// restore subscriptions
			.addCase( restoreSubscription.fulfilled, ( state, action ) => {
				state.loading = false;
				state.data = [
					...state.data.map( ( item ) => {
						if (
							parseInt( item.ID ) ===
							parseInt( action.payload.ID )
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

			// move subscriptions to trash
			.addCase( moveSubscriptionToTrash.fulfilled, ( state, action ) => {
				state.loading = false;
				state.data = [
					...state.data.map( ( item ) => {
						if (
							parseInt( item.id ) ===
							parseInt( action.payload.id )
						) {
							return { ...item, ...action.payload };
						}
						return item;
					} ),
				];
			} )

			// delete subscriptions
			.addCase( deleteSubscription.fulfilled, ( state, action ) => {
				state.loading = false;
				state.data = [
					...state.data.filter(
						( item ) =>
							parseInt( item.ID ) !== parseInt( action.payload )
					),
				];
			} );
	},
} );

export const { updateCurrentPage, updateItemPerPage } =
	subscriptionsSlice.actions;
export default subscriptionsSlice.reducer;
