import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { API, namespace } from '@Utils/helper';
import { showNotification } from '../notificationSlice/notificationSlice';
import { __ } from '@wordpress/i18n';

export const fetchAllCategories = createAsyncThunk(
	'storeengine/fetchAllCategories',
	async (
		{ status = 'all', page = 1, perPage = 10, search = '' },
		thunkAPI
	) => {
		try {
			let params = {
				status: status === 'all' ? 'any' : status,
				page,
				perPage,
			};
			if ( search ) {
				params = { ...params, search };
			}

			const res = await API.get(
				namespace + 'storeengine_product_category',
				{ params }
			);
			return {
				data: res.data,
				totalItems: parseInt( res.headers[ 'x-wp-total' ] ),
				rowsPerPage: perPage,
				page,
				status,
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

export const createNewCategory = createAsyncThunk(
	'storeengine/createNewCategory',
	async ( data, thunkAPI ) => {
		try {
			const res = await API.post(
				namespace + 'storeengine_product_category',
				data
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

export const updateCategory = createAsyncThunk(
	'storeengine/updateCategory',
	async ( data, thunkAPI ) => {
		try {
			const res = await API.post(
				namespace +
					'storeengine_product_category/' +
					parseInt( data.id ),
				data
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

export const updateCategoryStatus = createAsyncThunk(
	'storeengine/updateCategoryStatus',
	async ( data, thunkAPI ) => {
		try {
			const res = await API.post(
				namespace +
					'storeengine_product_category/' +
					parseInt( data.id ),
				data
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

export const restoreCategory = createAsyncThunk(
	'storeengine/restoreCategory',
	async ( data, thunkAPI ) => {
		const updatedData = { ...data, status: 'draft' };
		try {
			const res = await API.post(
				namespace +
					'storeengine_product_category/' +
					parseInt( data.id ),
				updatedData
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

export const deleteCategory = createAsyncThunk(
	'storeengine/deleteCategory',
	async ( ID, thunkAPI ) => {
		try {
			const res = await API.post(
				`${ namespace }storeengine_product_category/${ parseInt(
					ID
				) }`,
				{ force: true },
				{ headers: { 'X-HTTP-Method-Override': 'DELETE' } }
			);
			thunkAPI.dispatch(
				showNotification( {
					message: __( 'Category Deleted!', 'storeengine' ),
					isShow: true,
					type: 'success',
				} )
			);
			return res?.data?.previous;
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

export const moveToTrash = createAsyncThunk(
	'storeengine/moveToTrash',
	async ( ID, thunkAPI ) => {
		try {
			const res = await API.post(
				`${ namespace }storeengine_product_category/${ parseInt(
					ID.id
				) }`,
				{ force: false },
				{ headers: { 'X-HTTP-Method-Override': 'DELETE' } }
			);
			thunkAPI.dispatch(
				showNotification( {
					message: __( 'Category Deleted!', 'storeengine' ),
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

const categorySlice = createSlice( {
	name: 'categories',
	initialState: {
		data: [],
		totalItems: 0,
		rowsPerPage: 10,
		currentPage: 1,
		status: 'all',
		loading: false,
	},
	reducers: {
		updateCurrentPage: ( state, action ) => {
			state.currentPage = action.payload;
		},
		updateItemPerPage: ( state, action ) => {
			state.rowsPerPage = action.payload;
		},
	},
	extraReducers: ( builder ) => {
		builder
			.addCase( fetchAllCategories.fulfilled, ( state, action ) => {
				state.loading = false;
				state.data = action.payload.data;
				state.totalItems = action.payload.totalItems;
				state.rowsPerPage = action.payload.rowsPerPage;
				state.currentPage = action.payload.page;
				state.status = action.payload.status;
			} )

			.addCase( createNewCategory.fulfilled, ( state, action ) => {
				state.loading = false;
				state.data = [ action.payload, ...state.data ];
			} )

			.addCase( updateCategory.fulfilled, ( state, action ) => {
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

			.addCase( updateCategoryStatus.fulfilled, ( state, action ) => {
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

			.addCase( restoreCategory.fulfilled, ( state, action ) => {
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

			.addCase( deleteCategory.fulfilled, ( state, action ) => {
				state.loading = false;
				const prepareData = state.data.reduce( ( acc, item ) => {
					if (
						parseInt( item.parent ) ===
						parseInt( action.payload.id )
					) {
						item.parent = 0;
					}
					acc.push( item );
					return acc;
				}, [] );

				state.data = prepareData.filter(
					( item ) =>
						parseInt( item.id ) !== parseInt( action.payload.id )
				);
			} )

			.addCase( moveToTrash.fulfilled, ( state, action ) => {
				state.loading = false;
				const prepareTrashData = state.data.reduce( ( acc, item ) => {
					if (
						parseInt( item.parent ) ===
						parseInt( action.payload.id )
					) {
						item.parent = 0;
					}
					acc.push( item );
					return acc;
				}, [] );

				state.data = prepareTrashData.filter(
					( item ) =>
						parseInt( item.id ) !== parseInt( action.payload.id )
				);
			} );
	},
} );

export const { updateCurrentPage, updateItemPerPage } = categorySlice.actions;
export default categorySlice.reducer;
