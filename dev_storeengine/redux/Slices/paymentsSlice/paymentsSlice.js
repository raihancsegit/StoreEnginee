import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import {
	API,
	current_user_can,
	current_user_id,
	namespace,
	is_admin,
	makeRequest,
} from '@Utils/helper';
import { __ } from '@wordpress/i18n';
import { showNotification } from '../notificationSlice/notificationSlice';

export const createNewPayment = createAsyncThunk(
	'storeengine/createNewPayment',
	async ( formData, thunkAPI ) => {
		try {
			const response = await API.post( namespace + 'payment', formData );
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

export const getPayment = createAsyncThunk(
	'storeengine/getPayment',
	async ( ID, thunkAPI ) => {
		try {
			const response = await API.get(
				`${ namespace }payment/${ parseInt( ID ) }`,
				{ params: { context: 'edit' } }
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

export const updatePayment = createAsyncThunk(
	'storeengine/updatePayment',
	async ( { id, formData }, thunkAPI ) => {
		try {
			const response = await API.post(
				`${ namespace }payment/${ parseInt( id ) }`,
				{ ...formData }
			);
			thunkAPI.dispatch(
				showNotification( {
					message: __(
						'Payment Updated Successfully',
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
					message: error?.response?.data?.message ?? error?.message,
					isShow: true,
					type: 'error',
				} )
			);
		}
	}
);

export const updatePaymentStatus = createAsyncThunk(
	'storeengine/updatePaymentStatus',
	async ( { id, status }, thunkAPI ) => {
		try {
			await makeRequest( `change_order_status`, {
				order_id: id,
				status,
			} );
			thunkAPI.dispatch(
				showNotification( {
					message: __(
						'Payment Status Updated Successfully',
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

export const deletePayment = createAsyncThunk(
	'storeengine/deletePayment',
	async ( { ID }, thunkAPI ) => {
		try {
			const response = await API.delete(
				`${ namespace }payment/${ parseInt( ID ) }`
			);
			thunkAPI.dispatch(
				showNotification( {
					message: __(
						'Payment deleted Successfully',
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
					message: error?.response?.data?.message ?? error?.message,
					isShow: true,
					type: 'error',
				} )
			);
		}
	}
);

export const restorePayment = createAsyncThunk(
	'storeengine/restorePayment',
	async ( formData, thunkAPI ) => {
		const updatedFormData = {
			...formData,
			payment_content: formData?.payment_content?.raw ?? '',
		};

		try {
			const response = await API.post(
				`${ namespace }payment/${ parseInt( formData.ID ) }`,
				updatedFormData
			);
			thunkAPI.dispatch(
				showNotification( {
					message: __(
						'Payment restored Successfully',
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
					message: error?.response?.data?.message ?? error?.message,
					isShow: true,
					type: 'error',
				} )
			);
		}
	}
);

export const movePaymentToTrash = createAsyncThunk(
	'storeengine/movePaymentToTrash',
	async ( formData, thunkAPI ) => {
		try {
			const response = await API.delete(
				`${ namespace }payment/${ parseInt( params.id ) }`,
				{ force: false },
				{ headers: { 'X-HTTP-Method-Override': 'DELETE' } }
			);
			thunkAPI.dispatch(
				showNotification( {
					message: __( 'Moved to trash', 'storeengine' ),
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

export const fetchAllPayments = createAsyncThunk(
	'storeengine/fetchAllPayments',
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
			const response = await API.get( namespace + 'payment/all', {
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
					message: error?.response?.data?.message ?? error?.message,
					isShow: true,
					type: 'error',
				} )
			);
		}
	}
);

const paymentsSlice = createSlice( {
	name: 'payments',
	initialState: {
		data: [],
		page: 1,
		rowsPerPage: 10,
		status: 'all',
		search: '',
		loading: false,
	},
	reducers: {
		applyRefund: ( state, action ) => {
			state.data = state.data.map( ( item ) => {
				if ( parseInt( item.id ) === parseInt( action.payload.id ) ) {
					return { ...item, ...action.payload };
				}
				return item;
			} );
		},
	},
	extraReducers: ( builder ) => {
		builder
			// fetch payments
			.addCase( fetchAllPayments.pending, ( state ) => {
				state.loading = true;
			} )
			.addCase( fetchAllPayments.fulfilled, ( state, action ) => {
				state.loading = false;
				state.data = action.payload.data;
				state.totalItems = action.payload.totalItems;
				state.rowsPerPage = action.payload.rowsPerPage;
				state.page = action.payload.page;
				state.status = action.payload.status;
				state.search = action.payload.search;
			} )
			.addCase( fetchAllPayments.rejected, ( state ) => {
				state.loading = false;
			} )
			// create payments
			.addCase( createNewPayment.pending, ( state ) => {
				state.loading = true;
			} )
			.addCase( createNewPayment.fulfilled, ( state, action ) => {
				state.loading = false;
				state.data = [ action.payload, ...state.data ];
			} )
			.addCase( createNewPayment.rejected, ( state ) => {
				state.loading = false;
			} )
			// get payments
			.addCase( getPayment.pending, ( state ) => {
				state.loading = true;
			} )
			.addCase( getPayment.fulfilled, ( state, action ) => {
				state.loading = false;
				if ( ! action.payload ) {
					return;
				}
				state.data = [ action.payload ];
			} )
			.addCase( getPayment.rejected, ( state ) => {
				state.loading = false;
			} )
			// update a payments
			.addCase( updatePayment.pending, ( state ) => {
				state.loading = true;
			} )
			.addCase( updatePayment.fulfilled, ( state, action ) => {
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
			.addCase( updatePayment.rejected, ( state ) => {
				state.loading = false;
			} )
			// update a payments status
			.addCase( updatePaymentStatus.pending, ( state ) => {
				state.loading = true;
			} )
			.addCase( updatePaymentStatus.fulfilled, ( state, action ) => {
				state.loading = false;
				state.data = state.data.map( ( item ) => {
					if (
						parseInt( item.id ) === parseInt( action.payload.id )
					) {
						return { ...item, status: action.payload.status };
					}
					return item;
				} );
			} )
			.addCase( updatePaymentStatus.rejected, ( state ) => {
				state.loading = false;
			} )
			// delete payments
			.addCase( deletePayment.pending, ( state ) => {
				state.loading = true;
			} )
			.addCase( deletePayment.fulfilled, ( state, action ) => {
				state.loading = false;
				state.data = [
					...state.data.filter(
						( item ) =>
							parseInt( item.id ) !== parseInt( action.payload )
					),
				];
			} )
			.addCase( deletePayment.rejected, ( state ) => {
				state.loading = false;
			} )
			// restore payments
			.addCase( restorePayment.pending, ( state ) => {
				state.loading = true;
			} )
			.addCase( restorePayment.fulfilled, ( state, action ) => {
				state.loading = false;
				state.data = [
					...state.data.map( ( item ) => {
						if (
							parseInt( item.id ) ===
							parseInt( action.payload.id )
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
			.addCase( restorePayment.rejected, ( state ) => {
				state.loading = false;
			} )
			// move to trash payments
			.addCase( movePaymentToTrash.pending, ( state ) => {
				state.loading = true;
			} )
			.addCase( movePaymentToTrash.fulfilled, ( state, action ) => {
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
			.addCase( movePaymentToTrash.rejected, ( state ) => {
				state.loading = false;
			} );
	},
} );

export const { applyRefund } = paymentsSlice.actions;

export default paymentsSlice.reducer;
