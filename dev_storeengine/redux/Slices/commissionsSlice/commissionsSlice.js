import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import {
	current_user_can,
	current_user_id,
	is_admin,
	makeRequest,
	makeRequest2,
} from '@Utils/helper';
import { __ } from '@wordpress/i18n';
import { showNotification } from '../notificationSlice/notificationSlice';

export const createNewCommission = createAsyncThunk(
	'storeengine/createNewCommission',
	async ( formData, thunkAPI ) => {
		try {
			const data = await makeRequest2( 'add_a_commission', {
				...formData,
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

export const getCommission = createAsyncThunk(
	'storeengine/getCommission',
	async ( ID, thunkAPI ) => {
		try {
			const res = await makeRequest2( 'get_commission', { ID } );
			return res;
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

export const updateCommission = createAsyncThunk(
	'storeengine/updateCommission',
	async ( { id, status }, thunkAPI ) => {
		try {
			const res = await makeRequest( 'update_a_commissions_status', {
				commission_id: id,
				status,
			} );
			thunkAPI.dispatch(
				showNotification( {
					message: __(
						'Commission Status Updated Successfully',
						'storeengine'
					),
					isShow: true,
					type: 'success',
				} )
			);
			return { id, status };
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

export const deleteCommission = createAsyncThunk(
	'storeengine/deleteCommission',
	async ( { ID }, thunkAPI ) => {
		try {
			const res = await makeRequest2( 'delete_commission', { ID } );
			thunkAPI.dispatch(
				showNotification( {
					message: __( 'Commission Deleted', 'storeengine' ),
					isShow: true,
					type: 'success',
				} )
			);
			return res;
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

export const restoreCommission = createAsyncThunk(
	'storeengine/restoreCommission',
	async ( formData, thunkAPI ) => {
		const updatedFormData = {
			...formData,
			product_content: formData?.product_content?.raw ?? '',
		};
		try {
			const res = await makeRequest2( 'restore_commission', {
				...updatedFormData,
			} );
			thunkAPI.dispatch(
				showNotification( {
					message: __( 'Commission restored', 'storeengine' ),
					isShow: true,
					type: 'success',
				} )
			);
			return res;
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

export const fetchAllCommission = createAsyncThunk(
	'storeengine/fetchAllCommission',
	async (
		{ status = 'all', page = 1, per_page = 10, search = '' },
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
			const response = await makeRequest( 'get_all_commissions', {
				...params,
			} );
			return {
				data: response.data.data,
				totalItems: parseInt( response.headers[ 'x-wp-total' ] ),
				rowsPerPage: per_page,
				page,
				status,
				search,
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

const commissionsSlice = createSlice( {
	name: 'commissions',
	initialState: {
		data: [],
		page: 1,
		rowsPerPage: 10,
		status: 'all',
		search: '',
		loading: false,
	},
	extraReducers: ( builder ) => {
		builder
			// fetch all commissions
			.addCase( fetchAllCommission.pending, ( state ) => {
				state.loading = true;
			} )
			.addCase( fetchAllCommission.fulfilled, ( state, action ) => {
				state.loading = false;
				state.data = action.payload.data;
				state.totalItems = action.payload.totalItems;
				state.rowsPerPage = action.payload.rowsPerPage;
				state.page = action.payload.page;
				state.status = action.payload.status;
				state.search = action.payload.search;
			} )
			.addCase( fetchAllCommission.rejected, ( state ) => {
				state.loading = false;
			} )
			// create new commissions
			.addCase( createNewCommission.pending, ( state ) => {
				state.loading = true;
			} )
			.addCase( createNewCommission.fulfilled, ( state, action ) => {
				state.loading = false;
				state.data = [ action.payload, ...state.data ];
			} )
			.addCase( createNewCommission.rejected, ( state ) => {
				state.loading = false;
			} )
			// get a commissions
			.addCase( getCommission.pending, ( state ) => {
				state.loading = true;
			} )
			.addCase( getCommission.fulfilled, ( state, action ) => {
				state.loading = false;
				if ( ! action.payload ) {
					return;
				}
				state.data = [ action.payload ];
			} )
			.addCase( getCommission.rejected, ( state ) => {
				state.loading = false;
			} )
			// update commissions
			.addCase( updateCommission.pending, ( state ) => {
				state.loading = true;
			} )
			.addCase( updateCommission.fulfilled, ( state, action ) => {
				state.loading = false;
				state.data = state.data.map( ( item ) => {
					if (
						parseInt( item.commission_id ) ===
						parseInt( action.payload.id )
					) {
						return { ...item, status: action.payload.status };
					}
					return item;
				} );
			} )
			.addCase( updateCommission.rejected, ( state ) => {
				state.loading = false;
			} )
			// delete commissions
			.addCase( deleteCommission.pending, ( state ) => {
				state.loading = true;
			} )
			.addCase( deleteCommission.fulfilled, ( state, action ) => {
				state.loading = false;
				state.data = [
					...state.data.filter(
						( item ) =>
							parseInt( item.commission_id ) !==
							parseInt( action.payload.commission_id )
					),
				];
			} )
			.addCase( deleteCommission.rejected, ( state ) => {
				state.loading = false;
			} )
			// restore commissions
			.addCase( restoreCommission.pending, ( state ) => {
				state.loading = true;
			} )
			.addCase( restoreCommission.fulfilled, ( state, action ) => {
				state.loading = false;
				state.data = [
					...state.data.map( ( item ) => {
						if (
							parseInt( item.commission_id ) ===
							parseInt( action.payload.commission_id )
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
			.addCase( restoreCommission.rejected, ( state ) => {
				state.loading = false;
			} );
	},
} );

export default commissionsSlice.reducer;
