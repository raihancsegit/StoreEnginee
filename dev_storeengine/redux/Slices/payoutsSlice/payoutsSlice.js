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

export const createNewPayout = createAsyncThunk(
	'storeengine/createNewPayout',
	async ( formData, thunkAPI ) => {
		try {
			const data = await makeRequest2( 'add_a_payout', { ...formData } );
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

export const getPayout = createAsyncThunk(
	'storeengine/getPayout',
	async ( ID, thunkAPI ) => {
		try {
			const res = await API.get(
				`${ namespace }storeengine_product/${ parseInt( ID ) }`
			);
			return res.data;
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

export const updatePayout = createAsyncThunk(
	'storeengine/updatePayout',
	async ( { id, status }, thunkAPI ) => {
		try {
			await makeRequest( 'update_a_payouts_status', {
				payout_id: id,
				status,
			} );
			thunkAPI.dispatch(
				showNotification( {
					message: __(
						'Payouts Status Updated Successfully',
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

export const deletePayout = createAsyncThunk(
	'storeengine/deletePayout',
	async ( { ID }, thunkAPI ) => {
		try {
			const res = await API.delete(
				`${ namespace }storeengine_payouts/${ parseInt( ID ) }`
			);
			thunkAPI.dispatch(
				showNotification( {
					message: __( 'Payouts Deleted', 'storeengine' ),
					isShow: true,
					type: 'success',
				} )
			);
			return res.data;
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

export const restorePayout = createAsyncThunk(
	'storeengine/restorePayout',
	async ( { ID }, thunkAPI ) => {
		const updatedFormData = {
			...formData,
			product_content: formData?.product_content?.raw ?? '',
		};
		try {
			const res = await API.post(
				`${ namespace }storeengine_payouts/${ parseInt(
					formData.ID
				) }`,
				updatedFormData
			);
			thunkAPI.dispatch(
				showNotification( {
					message: __( 'Payouts Restored', 'storeengine' ),
					isShow: true,
					type: 'success',
				} )
			);
			return res.data;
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

export const fetchAllPayouts = createAsyncThunk(
	'storeengine/fetchAllPayouts',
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
			const response = await makeRequest( 'get_all_payouts', {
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

const payoutsSlice = createSlice( {
	name: 'payouts',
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
			// fetch all payouts
			.addCase( fetchAllPayouts.fulfilled, ( state, action ) => {
				state.loading = false;
				state.data = action.payload.data;
				state.totalItems = action.payload.totalItems;
				state.rowsPerPage = action.payload.rowsPerPage;
				state.page = action.payload.page;
				state.status = action.payload.status;
				state.search = action.payload.search;
			} )

			// create new payouts
			.addCase( createNewPayout.fulfilled, ( state, action ) => {
				state.loading = false;
				state.data = [ action.payload, ...state.data ];
			} )

			// get a payouts
			.addCase( getPayout.fulfilled, ( state, action ) => {
				state.loading = false;
				if ( ! action.payload ) {
					return;
				}
				state.data = [ action.payload ];
			} )

			// update the payouts
			.addCase( updatePayout.fulfilled, ( state, action ) => {
				state.loading = false;
				state.data = state.data.map( ( item ) => {
					if (
						parseInt( item.payout_id ) ===
						parseInt( action.payload.id )
					) {
						return { ...item, status: action.payload.status };
					}
					return item;
				} );
			} )

			// delete payouts
			.addCase( deletePayout.fulfilled, ( state, action ) => {
				state.loading = false;
				state.data = [
					...state.data.filter(
						( item ) =>
							parseInt( item.payouts_id ) !==
							parseInt( action.payload.payouts_id )
					),
				];
			} )

			// restore payouts
			.addCase( restorePayout.fulfilled, ( state, action ) => {
				state.loading = false;
				state.data = [
					...state.data.map( ( item ) => {
						if (
							parseInt( item.payouts_id ) ===
							parseInt( action.payload.payouts_id )
						) {
							return {
								...item,
								...action.payload,
							};
						}
						return item;
					} ),
				];
			} );
	},
} );

export default payoutsSlice.reducer;
