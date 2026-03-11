import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { __ } from '@wordpress/i18n';
import { API, namespace, makeRequest, makeRequest2 } from '@Utils/helper';
import { showNotification } from '../notificationSlice/notificationSlice';

export const createOrder = createAsyncThunk(
	'storeengine/createOrder',
	async ( formData, thunkAPI ) => {
		try {
			const res = await API.post( `${ namespace }order`, formData );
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

export const getOrder = createAsyncThunk(
	'storeengine/getOrder',
	async ( ID, thunkAPI ) => {
		try {
			const res = await API.get(
				`${ namespace }order/${ parseInt( ID ) }`,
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

export const updateOrder = createAsyncThunk(
	'storeengine/updateOrder',
	async ( { ID, formData }, thunkAPI ) => {
		try {
			const res = await API.post(
				`${ namespace }order/${ parseInt( ID ) }`,
				formData
			);
			thunkAPI.dispatch(
				showNotification( {
					message: __( 'Updated Orders Successfully', 'storeengine' ),
					isShow: true,
					type: 'success',
				} )
			);
			return res.data.data;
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

export const updateOrderStatus = createAsyncThunk(
	'storeengine/updateOrderStatus',
	async ( { id, formData }, thunkAPI ) => {
		try {
			const response = await makeRequest2( 'change_order_status', {
				order_id: id,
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
				data: response,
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

export const updateOrderShippingStatus = createAsyncThunk(
	'storeengine/updateOrderShippingStatus',
	async ( formData, thunkAPI ) => {
		try {
			await makeRequest( 'update_shipping_status', {
				shipping_status: formData.shipping_status,
				product_id: formData.item.product_id,
				order_id: formData.order_id,
			} );
			thunkAPI.dispatch(
				showNotification( {
					message: __( 'Updated Status Successfully', 'storeengine' ),
					isShow: true,
					type: 'success',
				} )
			);
			return formData;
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

export const deleteOrder = createAsyncThunk(
	'storeengine/deleteOrder',
	async ( { ID }, thunkAPI ) => {
		try {
			await API.delete(
				`${ namespace }order/${ parseInt( ID ) }`,
				{ data: { force: true } },
				{ headers: { 'X-HTTP-Method-Override': 'DELETE' } }
			);
			thunkAPI.dispatch(
				showNotification( {
					message: __( 'Order Deleted', 'storeengine' ),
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

export const trashOrder = createAsyncThunk(
	'storeengine/trashOrder',
	async ( { ID }, thunkAPI ) => {
		try {
			await API.delete(
				`${ namespace }order/${ parseInt( ID ) }`,
				{ data: { force: false } },
				{ headers: { 'X-HTTP-Method-Override': 'DELETE' } }
			);
			thunkAPI.dispatch(
				showNotification( {
					message: __( 'Order Trashed', 'storeengine' ),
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

export const fetchAllOrders = createAsyncThunk(
	'storeengine/fetchAllOrders',
	async (
		{ status = 'all', page = 1, per_page = 10, search = '' },
		thunkAPI
	) => {
		const params = {
			status: status === 'all' ? '' : status,
			page,
			per_page,
			context: 'edit',
			...( search && { search } ),
		};

		try {
			const res = await API.get( `${ namespace }order`, { params } );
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

export const restoreOrder = createAsyncThunk(
	'storeengine/restoreOrder',
	async ( formData, thunkAPI ) => {
		try {
			const response = await makeRequest2( 'change_order_status', {
				order_id: formData.id,
				status: 'restore',
			} );

			thunkAPI.dispatch(
				showNotification( {
					message: __( 'Orders Restored!', 'storeengine' ),
					isShow: true,
					type: 'success',
				} )
			);

			return { id: formData.id, status: response.status };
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

const orderSlice = createSlice( {
	name: 'orders',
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
			.addCase( fetchAllOrders.fulfilled, ( state, action ) => {
				state.data = action.payload.data;
				state.rowsPerPage = action.payload.rowsPerPage;
				state.totalItems = action.payload.totalItems;
				state.page = action.payload.page;
				state.status = action.payload.status;
				state.search = action.payload.search;
			} )

			.addCase( getOrder.fulfilled, ( state, action ) => {
				if ( ! action.payload ) {
					return;
				}
				state.data = [ action.payload ];
			} )

			.addCase( createOrder.fulfilled, ( state, action ) => {
				state.data = [ action.payload, ...state.data ];
			} )

			.addCase( updateOrder.fulfilled, ( state, action ) => {
				state.data = state.data.map( ( item ) => {
					if (
						parseInt( item.id ) === parseInt( action.payload.id )
					) {
						return { ...item, ...action.payload };
					}
					return item;
				} );
			} )

			.addCase( updateOrderStatus.fulfilled, ( state, action ) => {
				state.data = state.data.map( ( item ) => {
					if (
						parseInt( item.id ) === parseInt( action.payload.id )
					) {
						return { ...item, ...action.payload.data };
					}
					return item;
				} );
			} )

			.addCase(
				updateOrderShippingStatus.fulfilled,
				( state, action ) => {
					state.data = state.data.map( ( order ) => {
						if (
							parseInt( order.id ) ===
							parseInt( action.payload.order_id )
						) {
							return {
								...order,
								purchase_items: order.purchase_items.map(
									( purchaseItem ) => {
										if (
											purchaseItem.price_id ===
											action.payload.item.price_id
										) {
											return {
												...purchaseItem,
												shipping_status:
													action.payload
														.shipping_status,
											};
										}
										return purchaseItem;
									}
								),
							};
						}
						return order;
					} );
				}
			)

			.addCase( deleteOrder.fulfilled, ( state, action ) => {
				state.data = state.data.filter(
					( item ) =>
						parseInt( item.id ) !== parseInt( action.payload )
				);
			} )
			.addCase( trashOrder.fulfilled, ( state, action ) => {
				state.data = state.data.filter(
					( item ) =>
						parseInt( item.id ) !== parseInt( action.payload )
				);
			} )

			.addCase( restoreOrder.fulfilled, ( state, action ) => {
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

export const { updateCurrentPage, updateOrderItemPerPage } = orderSlice.actions;
export default orderSlice.reducer;
