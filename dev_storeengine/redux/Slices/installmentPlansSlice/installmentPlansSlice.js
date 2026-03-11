import {
	createSlice,
	createAsyncThunk,
	createEntityAdapter,
	createSelector,
} from '@reduxjs/toolkit';

import { __ } from '@wordpress/i18n';
import { API, namespace, makeRequest2 } from '@Utils/helper';
import { showNotification } from '../notificationSlice/notificationSlice';

export const createInstallmentPlan = createAsyncThunk(
	'storeengine/createInstallmentPlan',
	async ( formData, thunkAPI ) => {
		try {
			// const res = await API.post(`${namespace}installment-plan`, formData);
			// return res.data;
			return {
				id: 133,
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

export const getInstallmentPlan = createAsyncThunk(
	'storeengine/getInstallmentPlan',
	async ( ID, thunkAPI ) => {
		try {
			const res = await API.get(
				`${ namespace }installment-plan/${ parseInt( ID ) }`,
				{ params: { context: 'edit' } }
			);
			return res.data;
		} catch ( e ) {
			thunkAPI.dispatch(
				showNotification( { message: e, isShow: true, type: 'error' } )
			);
		}
	}
);

export const updateInstallmentPlan = createAsyncThunk(
	'storeengine/updateInstallmentPlan',
	async ( { ID, formData }, thunkAPI ) => {
		try {
			const res = await API.post(
				`${ namespace }installment-plan/${ parseInt( ID ) }`,
				formData
			);
			thunkAPI.dispatch(
				showNotification( {
					message: __(
						'Updated Installment Successfully',
						'storeengine'
					),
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

export const updateInstallmentPlanStatus = createAsyncThunk(
	'storeengine/updateInstallmentPlanStatus',
	async ( { id, formData }, thunkAPI ) => {
		try {
			await makeRequest2( 'change_order_status', {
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
				status: formData.status,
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

export const updateInstallmentPlanShippingStatus = createAsyncThunk(
	'storeengine/updateInstallmentPlanShippingStatus',
	async ( formData, thunkAPI ) => {
		try {
			await makeRequest2( 'update_shipping_status', {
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

export const deleteInstallmentPlan = createAsyncThunk(
	'storeengine/deleteInstallmentPlan',
	async ( { ID }, thunkAPI ) => {
		try {
			await API.delete(
				`${ namespace }installment-plan/${ parseInt( ID ) }`,
				{ data: { force: true } },
				{ headers: { 'X-HTTP-Method-Override': 'DELETE' } }
			);
			thunkAPI.dispatch(
				showNotification( {
					message: __( 'Installment Deleted', 'storeengine' ),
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

export const trashInstallmentPlan = createAsyncThunk(
	'storeengine/trashInstallmentPlan',
	async ( { ID }, thunkAPI ) => {
		try {
			await API.delete(
				`${ namespace }installment-plan/${ parseInt( ID ) }`,
				{ data: { force: false } },
				{ headers: { 'X-HTTP-Method-Override': 'DELETE' } }
			);
			thunkAPI.dispatch(
				showNotification( {
					message: __( 'Installment Trashed', 'storeengine' ),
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

export const fetchAllInstallmentPlans = createAsyncThunk(
	'storeengine/fetchAllInstallmentPlans',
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
			const res = await API.get( `${ namespace }installment-plan`, {
				params,
			} );

			return {
				data: res.data,
				totalItems: parseInt( res.headers[ 'x-wp-total' ] ),
				totalPages: parseInt( res.headers[ 'x-wp-totalpages' ] ),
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

export const restoreInstallmentPlan = createAsyncThunk(
	'storeengine/restoreInstallmentPlan',
	async ( formData, thunkAPI ) => {
		try {
			const response = await makeRequest2( 'change_order_status', {
				order_id: formData.id,
				status: 'restore',
			} );

			thunkAPI.dispatch(
				showNotification( {
					message: __( 'Installments Restored!', 'storeengine' ),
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

const installmentPlansAdapter = createEntityAdapter();

const installmentPlansSlice = createSlice( {
	name: 'installmentPlans',
	initialState: installmentPlansAdapter.getInitialState( {
		status: 'all',
		search: '',
		rowsPerPage: 10,
		page: 0,
		totalPages: 0,
		totalItems: 0,
		totalRows: 0,
	} ),
	reducers: {
		updateCurrentPage: ( state, action ) => {
			state.page = action.payload;
		},
		updateInstallmentPlanItemPage: ( state, action ) => {
			state.rowsPerPage = action.payload;
		},
	},
	extraReducers: ( builder ) => {
		builder
			.addCase( fetchAllInstallmentPlans.fulfilled, ( state, action ) => {
				installmentPlansAdapter.setAll( state, action.payload.data );
				state.rowsPerPage = action.payload.rowsPerPage;
				state.totalItems = action.payload.totalItems;
				state.totalRows = action.payload.data.length;
				state.page = action.payload.page;
				state.status = action.payload.status;
				state.search = action.payload.search;
			} )
			.addCase( getInstallmentPlan.fulfilled, ( state, action ) => {
				// Happens usually when user reloads the editor page.
				installmentPlansAdapter.upsertOne( state, action.payload );
				// Reset the list page pagination params to trigger reload.
				state.page = 0;
			} );
		builder
			// .addCase(fetchAllInstallmentPlans.fulfilled, (state, action) => {
			// 	state.data = action.payload.data;
			// })
			//
			// .addCase(getInstallmentPlan.fulfilled, (state, action) => {
			// 	if(!action.payload) return;
			// 	state.data = [action.payload];
			// })
			.addCase( createInstallmentPlan.fulfilled, ( state, action ) => {
				installmentPlansAdapter.upsertOne( state, action.payload );
				state.page = 0; // Trigger a fetch.
			} )
			.addCase( updateInstallmentPlan.fulfilled, ( state, action ) => {
				installmentPlansAdapter.updateOne( state, {
					id: action.payload.id,
					changes: action.payload,
				} );
				//installmentPlansAdapter.upsertOne(state, action.payload);
				// state.data = state.data.map((item) => {
				// 	if (parseInt(item.id) === parseInt(action.payload.id)) {
				// 		return { ...item, ...action.payload };
				// 	}
				// 	return item;
				// });
			} )
			.addCase(
				updateInstallmentPlanStatus.fulfilled,
				( state, action ) => {
					installmentPlansAdapter.updateOne( state, {
						id: action.payload.id,
						changes: action.payload,
					} );
					// state.data = state.data.map((item) => {
					// 	if (parseInt(item.id) === parseInt(action.payload.id)) {
					// 		return { ...item, ...action.payload.data };
					// 	}
					// 	return item;
					// });
				}
			)
			.addCase(
				updateInstallmentPlanShippingStatus.fulfilled,
				( state, action ) => {
					state.data = state.data.map( ( installmentPlan ) => {
						if (
							parseInt( installmentPlan.id ) ===
							parseInt( action.payload.order_id )
						) {
							return {
								...installmentPlan,
								purchase_items:
									installmentPlan.purchase_items.map(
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
						return installmentPlan;
					} );
				}
			)
			.addCase( deleteInstallmentPlan.fulfilled, ( state, action ) => {
				state.data = state.data.filter(
					( item ) =>
						parseInt( item.id ) !== parseInt( action.payload )
				);
			} )
			.addCase( trashInstallmentPlan.fulfilled, ( state, action ) => {
				state.data = state.data.filter(
					( item ) =>
						parseInt( item.id ) !== parseInt( action.payload )
				);
			} )
			.addCase( restoreInstallmentPlan.fulfilled, ( state, action ) => {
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

export const {
	selectById: selectInstallmentPlanById,
	selectAll: selectAllInstallmentPlans,
} = installmentPlansAdapter.getSelectors( ( state ) => state.installmentPlans );

export const selectPagination = createSelector(
	( state ) => state.installmentPlans,
	( installmentPlans ) => ( {
		currentPage: installmentPlans.page,
		currentStatus: installmentPlans.status,
		currentSearch: installmentPlans.search,
		rowsPerPage: installmentPlans.rowsPerPage,
		pages: installmentPlans.totalPages,
		total: installmentPlans.totalItems,
		rows: installmentPlans.totalRows,
	} )
);

export const { updateCurrentPage, updateInstallmentPlanItemPage } =
	installmentPlansSlice.actions;
export default installmentPlansSlice.reducer;
