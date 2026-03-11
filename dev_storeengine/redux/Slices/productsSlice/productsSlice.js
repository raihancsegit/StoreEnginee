import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { __ } from '@wordpress/i18n';
import { API, namespace, get_api_route } from '@Utils/helper';
import { showNotification } from '../notificationSlice/notificationSlice';

export const createNewProduct = createAsyncThunk(
	'storeengine/createNewProduct',
	async ( formData, thunkAPI ) => {
		try {
			const res = await API.post(
				namespace + 'storeengine_product',
				formData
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

export const getProduct = createAsyncThunk(
	'storeengine/getProduct',
	async ( ID, thunkAPI ) => {
		try {
			const res = await API.get(
				get_api_route( `storeengine_product/${ parseInt( ID ) }`, {
					context: 'edit',
				} )
			);
			return res?.data;
		} catch ( e ) {
			thunkAPI.dispatch(
				showNotification( {
					message: e?.response?.data?.message ?? e?.message,
					isShow: true,
					type: 'error',
				} )
			);
		}
	}
);

export const updateProduct = createAsyncThunk(
	'storeengine/updateProduct',
	async ( { id, formData, enableNotification = true }, thunkAPI ) => {
		try {
			const res = await API.post(
				`${ namespace }storeengine_product/${ parseInt( id ) }`,
				{ ...formData }
			);
			if ( enableNotification ) {
				thunkAPI.dispatch(
					showNotification( {
						message: __(
							'Product Updated Successfully',
							'storeengine'
						),
						isShow: true,
						type: 'success',
					} )
				);
			}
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

export const deleteProduct = createAsyncThunk(
	'storeengine/deleteProduct',
	async ( { ID }, thunkAPI ) => {
		try {
			const res = await API.post(
				`${ namespace }storeengine_product/${ parseInt( ID ) }`,
				{ force: true },
				{ headers: { 'X-HTTP-Method-Override': 'DELETE' } }
			);
			thunkAPI.dispatch(
				showNotification( {
					message: __( 'Product Deleted', 'storeengine' ),
					isShow: true,
					type: 'success',
				} )
			);
			return res.data;
		} catch ( e ) {
			thunkAPI.dispatch(
				showNotification( {
					message: e?.response?.data?.message ?? e?.message,
					isShow: true,
					type: 'error',
				} )
			);
		}
	}
);

export const fetchAllProducts = createAsyncThunk(
	'storeengine/fetchAllProducts',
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
			const res = await API.get( namespace + 'storeengine_product', {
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

export const restoreProduct = createAsyncThunk(
	'storeengine/restoreProduct',
	async ( formData, thunkAPI ) => {
		try {
			const updatedFormData = {
				...formData,
				product_content: formData?.product_content?.raw ?? '',
			};
			const res = await API.post(
				`${ namespace }storeengine_product/${ parseInt(
					formData.id
				) }`,
				updatedFormData
			);
			thunkAPI.dispatch(
				showNotification( {
					message: __( `Product Restored!`, 'storeengine' ),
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

export const moveProductToTrash = createAsyncThunk(
	'storeengine/moveProductToTrash',
	async ( params, thunkAPI ) => {
		try {
			const res = await API.post(
				`${ namespace }storeengine_product/${ parseInt( params.id ) }`,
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
			return res.data;
		} catch ( e ) {
			thunkAPI.dispatch(
				showNotification( {
					message: e?.response?.data?.message ?? e?.message,
					isShow: true,
					type: 'error',
				} )
			);
		}
	}
);

const productsSlice = createSlice( {
	name: 'products',
	initialState: {
		data: [],
		totalItems: 0,
		rowsPerPage: 10,
		status: 'all',
		page: 1,
		search: '',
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
			.addCase( fetchAllProducts.fulfilled, ( state, action ) => {
				const { data, totalItems, rowsPerPage, status, page, search } =
					action.payload;
				state.data = data;
				state.totalItems = totalItems;
				state.rowsPerPage = rowsPerPage;
				state.status = status;
				state.page = page;
				state.search = search;
			} )

			.addCase( getProduct.fulfilled, ( state, action ) => {
				if ( ! action.payload ) {
					return;
				}
				state.data = [ action.payload ];
			} )

			.addCase( createNewProduct.fulfilled, ( state, action ) => {
				state.data = [ action.payload, ...state.data ];
			} )

			.addCase( updateProduct.fulfilled, ( state, action ) => {
				state.data = state.data.map( ( item ) => {
					if (
						parseInt( item.id ) === parseInt( action.payload.id )
					) {
						return { ...item, ...action.payload };
					}
					return item;
				} );
			} )

			.addCase( deleteProduct.fulfilled, ( state, action ) => {
				state.data = state.data.filter(
					( item ) =>
						parseInt( item.id ) !==
						parseInt( action.payload.previous.id )
				);
			} )

			.addCase( moveProductToTrash.fulfilled, ( state, action ) => {
				state.data = state.data.filter(
					( item ) =>
						parseInt( item.id ) !== parseInt( action.payload.id )
				);
			} )

			.addCase( restoreProduct.fulfilled, ( state, action ) => {
				state.data = state.data.map( ( item ) => {
					if (
						parseInt( item.id ) === parseInt( action.payload.id )
					) {
						return { ...item, ...action.payload };
					}
					return item;
				} );
			} );
	},
} );

export const { updateCurrentPage, updateItemPerPage } = productsSlice.actions;
export default productsSlice.reducer;
