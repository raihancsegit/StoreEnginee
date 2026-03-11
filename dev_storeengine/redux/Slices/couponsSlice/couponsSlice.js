import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import {
	API,
	current_user_can,
	current_user_id,
	namespace,
	is_admin,
} from '@Utils/helper';
import { __ } from '@wordpress/i18n';
import { showNotification } from '../notificationSlice/notificationSlice';

export const createNewCoupon = createAsyncThunk(
	'storeengine/createNewCoupon',
	async ( formData, thunkAPI ) => {
		try {
			const response = await API.post(
				namespace + 'storeengine_coupon',
				formData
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

export const getCoupon = createAsyncThunk(
	'storeengine/getCoupon',
	async ( ID, thunkAPI ) => {
		try {
			const response = await API.get(
				`${ namespace }storeengine_coupon/${ parseInt( ID ) }`,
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

export const updateCoupon = createAsyncThunk(
	'storeengine/updateCoupon',
	async ( { id, formData }, thunkAPI ) => {
		try {
			const response = await API.post(
				`${ namespace }storeengine_coupon/${ parseInt( id ) }`,
				{ ...formData }
			);
			thunkAPI.dispatch(
				showNotification( {
					message: __(
						'Coupon successfully updated!',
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

export const deleteCoupon = createAsyncThunk(
	'storeengine/deleteCoupon',
	async ( { ID }, thunkAPI ) => {
		try {
			const response = await API.delete(
				`${ namespace }storeengine_coupon/${ parseInt( ID ) }`,
				{ data: { force: true } },
				{ headers: { 'X-HTTP-Method-Override': 'DELETE' } }
			);
			thunkAPI.dispatch(
				showNotification( {
					message: __( 'Coupon Deleted', 'storeengine' ),
					isShow: true,
					type: 'success',
				} )
			);
			return response.data.previous;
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

export const moveCouponToTrash = createAsyncThunk(
	'storeengine/moveCouponToTrash',
	async ( params, thunkAPI ) => {
		try {
			const response = await API.post(
				`${ namespace }storeengine_coupon/${ parseInt( params.id ) }`,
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
					message: error?.response?.data?.message ?? error?.message,
					isShow: true,
					type: 'error',
				} )
			);
		}
	}
);

export const restoreCoupon = createAsyncThunk(
	'storeengine/restoreCoupon',
	async ( formData, thunkAPI ) => {
		const updatedFormData = {
			...formData,
			coupon_content: formData?.coupon_content?.raw ?? '',
		};
		try {
			const response = await API.post(
				`${ namespace }storeengine_coupon/${ parseInt( formData.id ) }`,
				updatedFormData
			);
			thunkAPI.dispatch(
				showNotification( {
					message: __( `Coupon Restored!`, 'storeengine' ),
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

export const fetchAllCoupons = createAsyncThunk(
	'storeengine/fetchAllCoupons',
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
			const response = await API.get( namespace + 'storeengine_coupon', {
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

const couponsSlice = createSlice( {
	name: 'coupons',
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
			// fetch all coupons
			.addCase( fetchAllCoupons.pending, ( state ) => {
				state.loading = true;
			} )
			.addCase( fetchAllCoupons.fulfilled, ( state, action ) => {
				state.loading = false;
				state.data = action.payload.data;
				state.totalItems = action.payload.totalItems;
				state.rowsPerPage = action.payload.rowsPerPage;
				state.page = action.payload.page;
				state.status = action.payload.status;
				state.search = action.payload.search;
			} )
			.addCase( fetchAllCoupons.rejected, ( state ) => {
				state.loading = false;
			} )
			// create new coupons
			.addCase( createNewCoupon.pending, ( state ) => {
				state.loading = true;
			} )
			.addCase( createNewCoupon.fulfilled, ( state, action ) => {
				state.loading = false;
				state.data = [ action.payload, ...state.data ];
			} )
			.addCase( createNewCoupon.rejected, ( state ) => {
				state.loading = false;
			} )
			// get a coupon
			.addCase( getCoupon.pending, ( state ) => {
				state.loading = true;
			} )
			.addCase( getCoupon.fulfilled, ( state, action ) => {
				state.loading = false;
				if ( ! action.payload ) {
					return;
				}
				state.data = [ action.payload ];
			} )
			.addCase( getCoupon.rejected, ( state ) => {
				state.loading = false;
			} )
			// update a coupon
			.addCase( updateCoupon.pending, ( state ) => {
				state.loading = true;
			} )
			.addCase( updateCoupon.fulfilled, ( state, action ) => {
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
			.addCase( updateCoupon.rejected, ( state ) => {
				state.loading = false;
			} )
			// delete a coupon
			.addCase( deleteCoupon.pending, ( state ) => {
				state.loading = true;
			} )
			.addCase( deleteCoupon.fulfilled, ( state, action ) => {
				state.loading = false;
				state.data = [
					...state.data.filter(
						( item ) =>
							parseInt( item.id ) !==
							parseInt( action.payload.id )
					),
				];
			} )
			.addCase( deleteCoupon.rejected, ( state ) => {
				state.loading = false;
			} )
			// move to trash a coupon
			.addCase( moveCouponToTrash.pending, ( state ) => {
				state.loading = true;
			} )
			.addCase( moveCouponToTrash.fulfilled, ( state, action ) => {
				state.loading = false;
				state.data = [
					...state.data.filter(
						( item ) =>
							parseInt( item.id ) !==
							parseInt( action.payload.id )
					),
				];
			} )
			.addCase( moveCouponToTrash.rejected, ( state ) => {
				state.loading = false;
			} )
			// restore a coupon
			.addCase( restoreCoupon.pending, ( state ) => {
				state.loading = true;
			} )
			.addCase( restoreCoupon.fulfilled, ( state, action ) => {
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
			.addCase( restoreCoupon.rejected, ( state ) => {
				state.loading = false;
			} );
	},
} );

export default couponsSlice.reducer;
