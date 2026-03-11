import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { makeRequest, makeRequest2 } from '@Utils/helper';
import { __ } from '@wordpress/i18n';
import { showNotification } from '../notificationSlice/notificationSlice';

export const createNewReferral = createAsyncThunk(
	'storeengine/createNewReferral',
	async ( formData, thunkAPI ) => {
		try {
			const data = await makeRequest2( 'add_an_referral', {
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

export const getReferral = createAsyncThunk(
	'storeengine/getReferral',
	async ( ID, thunkAPI ) => {
		try {
			const res = await makeRequest( `get_referral/${ parseInt( ID ) }` );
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

export const updateReferral = createAsyncThunk(
	'storeengine/updateReferral',
	async ( { id, formData }, thunkAPI ) => {
		try {
			const res = await makeRequest(
				`update_referral/${ parseInt( id ) }`,
				{
					...formData,
				}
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

export const deleteReferral = createAsyncThunk(
	'storeengine/deleteReferral',
	async ( { ID }, thunkAPI ) => {
		try {
			const res = await makeRequest(
				`delete_referral/${ parseInt( ID ) }`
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

export const restoreReferral = createAsyncThunk(
	'storeengine/restoreReferral',
	async ( formData, thunkAPI ) => {
		const updatedFormData = {
			...formData,
			product_content: formData?.product_content?.raw ?? '',
		};
		try {
			const res = await makeRequest(
				`restore_referral/${ parseInt( formData.ID ) }`,
				updatedFormData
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

export const fetchAllReferrals = createAsyncThunk(
	'storeengine/fetchAllReferrals',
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

		if ( search ) {
			params = { ...params, search };
		}

		try {
			const response = await makeRequest( 'get_all_referrals', {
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

const referralsSlice = createSlice( {
	name: 'referrals',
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
			// fetch all referrals
			.addCase( fetchAllReferrals.fulfilled, ( state, action ) => {
				state.loading = false;
				state.data = action.payload.data;
				state.totalItems = action.payload.totalItems;
				state.rowsPerPage = action.payload.rowsPerPage;
				state.page = action.payload.page;
				state.status = action.payload.status;
				state.search = action.payload.search;
			} )

			// create new referral
			.addCase( createNewReferral.fulfilled, ( state, action ) => {
				state.loading = false;
				state.data = [ action.payload, ...state.data ];
			} )

			// get referral
			.addCase( getReferral.fulfilled, ( state, action ) => {
				state.loading = false;
				if ( ! action.payload ) {
					return;
				}
				state.data = state.data.map( ( item ) => {
					if (
						parseInt( item.affiliate_id ) ===
						parseInt( action.payload.affiliate_id )
					) {
						return { ...action.payload };
					}
					return item;
				} );
			} )

			// update referral
			.addCase( updateReferral.fulfilled, ( state, action ) => {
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

			// delete referral
			.addCase( deleteReferral.fulfilled, ( state, action ) => {
				state.loading = false;
				state.data = [
					...state.data.filter(
						( item ) =>
							parseInt( item.affiliate_id ) !==
							parseInt( action.payload.affiliate_id )
					),
				];
			} )

			// restore referral
			.addCase( restoreReferral.fulfilled, ( state, action ) => {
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
			} );
	},
} );

export default referralsSlice.reducer;
