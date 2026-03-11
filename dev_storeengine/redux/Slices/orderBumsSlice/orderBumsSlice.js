import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { __ } from '@wordpress/i18n';
import { API, namespace, makeRequest2 } from '@Utils/helper';
import { showNotification } from '../notificationSlice/notificationSlice';

export const createOrderBumps = createAsyncThunk(
	'storeengine/createOrder',
	async ( formData, thunkAPI ) => {
		try {
			const res = await API.post( `${ namespace }order-bumps`, formData );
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

export const getOrderBumps = createAsyncThunk(
	'storeengine/getOrderBumps',
	async ( ID, thunkAPI ) => {
		try {
			const res = await API.get(
				`${ namespace }order-bumps/${ parseInt( ID ) }`,
				{
					params: { context: 'edit' },
				}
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

export const updateOrderBumps = createAsyncThunk(
	'storeengine/updateOrderBumps',
	async ( { ID, formData }, thunkAPI ) => {
		try {
			const res = await API.post(
				`${ namespace }order-bumps/${ parseInt( ID ) }`,
				formData
			);
			thunkAPI.dispatch(
				showNotification( {
					message: __(
						'Updated Order Bumps Successfully',
						'storeengine'
					),
					isShow: true,
					type: 'success',
				} )
			);
			return res?.data;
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

export const deleteOrderBumps = createAsyncThunk(
	'storeengine/deleteOrderBumps',
	async ( { ID }, thunkAPI ) => {
		try {
			await API.delete(
				`${ namespace }order-bumps/${ parseInt( ID ) }`,
				{ data: { force: true } },
				{ headers: { 'X-HTTP-Method-Override': 'DELETE' } }
			);
			thunkAPI.dispatch(
				showNotification( {
					message: __( 'Order Bumps Deleted', 'storeengine' ),
					isShow: true,
					type: 'success',
				} )
			);
			return ID;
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

export const trashOrderBumps = createAsyncThunk(
	'storeengine/trashOrderBumps',
	async ( { ID }, thunkAPI ) => {
		try {
			await API.delete(
				`${ namespace }order-bumps/${ parseInt( ID ) }`,
				{ data: { force: false } },
				{ headers: { 'X-HTTP-Method-Override': 'DELETE' } }
			);
			thunkAPI.dispatch(
				showNotification( {
					message: __( 'Order Bump Trashed', 'storeengine' ),
					isShow: true,
					type: 'success',
				} )
			);
			return ID;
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

export const fetchAllOrderBums = createAsyncThunk(
	'storeengine/fetchAllOrderBums',
	async (
		{ status = 'all', page = 1, per_page = 10, search = '' },
		thunkAPI
	) => {
		const params = {
			page,
			per_page,
			context: 'edit',
			...( search && { search } ),
		};

		if ( status !== 'all' ) {
			params.status = status;
		}

		try {
			const res = await API.get( `${ namespace }order-bumps`, {
				params,
			} );
			return {
				data: res.data,
				totalItems: parseInt( res.headers[ 'x-wp-total' ] ),
				rowsPerPage: per_page,
				status,
				page,
				search,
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

export const restoreOrderBumps = createAsyncThunk(
	'storeengine/restoreCoupon',
	async ( formData, thunkAPI ) => {
		const updatedFormData = {
			...formData,
			order_bump_content: formData?.order_bump_content?.raw ?? '',
		};
		try {
			const response = await API.post(
				`${ namespace }order-bumps/${ parseInt( formData.id ) }`,
				updatedFormData
			);
			thunkAPI.dispatch(
				showNotification( {
					message: __( `Order Bump Restored!`, 'storeengine' ),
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

const orderBumsSlice = createSlice( {
	name: 'orders bums',
	initialState: {
		data: [],
		rowsPerPage: 10,
		page: 1,
		status: 'all',
		search: '',
		totalItems: 0,
	},
	reducers: {
		updateCurrentPage: ( state, action ) => {
			state.page = action.payload;
		},
		updateOrderItemPerPage: ( state, action ) => {
			state.rowsPerPage = action.payload;
		},
	},
	extraReducers: ( builder ) => {
		builder
			.addCase( fetchAllOrderBums.fulfilled, ( state, action ) => {
				state.data = action.payload.data;
				state.rowsPerPage = action.payload.rowsPerPage;
				state.totalItems = action.payload.totalItems;
				state.page = action.payload.page;
				state.status = action.payload.status;
				state.search = action.payload.search;
			} )

			.addCase( getOrderBumps.fulfilled, ( state, action ) => {
				if ( ! action.payload ) {
					return;
				}
				state.data = [ action.payload ];
			} )

			.addCase( createOrderBumps.fulfilled, ( state, action ) => {
				state.data = [ action.payload, ...state.data ];
			} )

			.addCase( updateOrderBumps.fulfilled, ( state, action ) => {
				state.data = state.data.map( ( item ) => {
					if (
						parseInt( item.id ) === parseInt( action.payload.id )
					) {
						return { ...item, ...action.payload };
					}
					return item;
				} );
			} )

			.addCase( deleteOrderBumps.fulfilled, ( state, action ) => {
				state.data = state.data.filter(
					( item ) =>
						parseInt( item.id ) !== parseInt( action.payload )
				);
			} )
			.addCase( trashOrderBumps.fulfilled, ( state, action ) => {
				state.data = state.data.filter(
					( item ) =>
						parseInt( item.id ) !== parseInt( action.payload )
				);
			} )

			.addCase( restoreOrderBumps.fulfilled, ( state, action ) => {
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
			} );
	},
} );

export const { updateCurrentPage, updateOrderItemPerPage } =
	orderBumsSlice.actions;
export default orderBumsSlice.reducer;
