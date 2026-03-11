import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { __ } from '@wordpress/i18n';
import { API, makeRequest2, namespace } from '@Utils/helper';
import { showNotification } from '../notificationSlice/notificationSlice';

export const createNewCustomer = createAsyncThunk(
	'storeengine/createNewCustomer',
	async ( formData, thunkAPI ) => {
		try {
			return await makeRequest2( 'create_new_customer', formData );
		} catch ( error ) {
			thunkAPI.dispatch(
				showNotification( {
					message: error,
					isShow: true,
					type: 'error',
				} )
			);
		}
	}
);

export const getCustomer = createAsyncThunk(
	'storeengine/getCustomer',
	async ( ID, thunkAPI ) => {
		try {
			const { data } = await API.get( `${ namespace }customer/${ ID }` );

			return data;
		} catch ( error ) {
			thunkAPI.dispatch(
				showNotification( {
					message: error,
					isShow: true,
					type: 'error',
				} )
			);
		}
	}
);

export const updateCustomer = createAsyncThunk(
	'storeengine/updateCustomer',
	async ( { ID, formData }, thunkAPI ) => {
		try {
			const { data } = await API.post( `${ namespace }customer/${ ID }`, {
				...formData,
			} );

			return data;
		} catch ( error ) {
			thunkAPI.dispatch(
				showNotification( {
					message: error,
					isShow: true,
					type: 'error',
				} )
			);
		}
	}
);

export const deleteCustomer = createAsyncThunk(
	'storeengine/deleteCustomer',
	async ( { ID }, thunkAPI ) => {
		try {
			await API.delete( `${ namespace }storeengine_customer/${ ID }` );
			thunkAPI.dispatch(
				showNotification( {
					message: __( 'Customer Deleted', 'storeengine' ),
					isShow: true,
					type: 'success',
				} )
			);
			return ID;
		} catch ( error ) {
			thunkAPI.dispatch(
				showNotification( {
					message: error,
					isShow: true,
					type: 'error',
				} )
			);
		}
	}
);

export const fetchAllCustomers = createAsyncThunk(
	'storeengine/fetchAllCustomers',
	async (
		{ status = '', page = 1, per_page = 10, search = '' },
		thunkAPI
	) => {
		const params = { page, per_page };
		if ( status && status !== 'all' ) {
			params.status = status;
		}
		if ( search ) {
			params.search = search;
		}

		try {
			const res = await API.get( `${ namespace }customer`, { params } );
			return {
				data: res.data,
				totalItems: res.headers.get( 'X-WP-TOTAL', parseInt ),
				rowsPerPage: per_page,
				page,
				status,
				search,
			};
		} catch ( error ) {
			thunkAPI.dispatch(
				showNotification( {
					message: error,
					isShow: true,
					type: 'error',
				} )
			);
		}
	}
);

export const fetchIncludedCustomers = createAsyncThunk(
	'storeengine/fetchIncludedCustomers',
	async ( includes = [], thunkAPI ) => {
		const params = {};
		if ( includes.length > 0 ) {
			params.includes = includes;
		}

		try {
			const res = await API.get( `${ namespace }customer`, { params } );
			return res.data;
		} catch ( error ) {
			thunkAPI.dispatch(
				showNotification( {
					message: error,
					isShow: true,
					type: 'error',
				} )
			);
		}
	}
);

export const fetchSearchedCustomers = createAsyncThunk(
	'storeengine/fetchSearchedCustomers',
	async ( search = "", thunkAPI ) => {
		const params = {};
		if ( search ) {
			params.search = search;
		}

		try {
			const res = await API.get( `${ namespace }customer`, { params } );
			return res.data;
		} catch ( error ) {
			thunkAPI.dispatch(
				showNotification( {
					message: error,
					isShow: true,
					type: 'error',
				} )
			);
		}
	}
);

export const restoreCustomer = createAsyncThunk(
	'storeengine/restoreCustomer',
	async ( formData, thunkAPI ) => {
		const updatedFormData = {
			...formData,
			customer_content: formData?.customer_content?.raw ?? '',
		};

		try {
			const res = await API.post(
				`${ namespace }storeengine_product/${ formData.ID }`,
				updatedFormData
			);
			thunkAPI.dispatch(
				showNotification( {
					message: __( 'Customer Restored!', 'storeengine' ),
					isShow: true,
					type: 'success',
				} )
			);
			return res.data;
		} catch ( error ) {
			thunkAPI.dispatch(
				showNotification( {
					message: error,
					isShow: true,
					type: 'error',
				} )
			);
		}
	}
);

const customerSlice = createSlice( {
	name: 'customers',
	initialState: {
		data: [],
		rowsPerPage: 10,
		page: 1,
		status: 'all',
		search: '',
		totalItems: 0,
	},
	reducers: {},
	extraReducers: ( builder ) => {
		builder
			.addCase( fetchAllCustomers.fulfilled, ( state, action ) => {
				state.data = action.payload.data;
				state.page = action.payload.page;
				state.rowsPerPage = action.payload.rowsPerPage;
				state.status = action.payload.status;
				state.totalItems = action.payload.totalItems;
			} )
			.addCase( getCustomer.fulfilled, ( state, action ) => {
				if ( ! action.payload ) {
					return;
				}
				if ( state.data.length ) {
					state.data = [ action.payload, ...state.data ];
					return;
				}

				state.data = [ action.payload ];
			} )
			.addCase( fetchSearchedCustomers.fulfilled, ( state, action ) => {
				if ( ! action.payload ) {
					return;
				}
				if ( !!state.data.length ) {
					const mergedData = [ ...action.payload, ...state.data ]
					state.data = [...new Map(mergedData.map(item => [item.id, item])).values()];
					return;
				}

				state.data = [ action.payload ];
			} )
			.addCase( fetchIncludedCustomers.fulfilled, ( state, action ) => {
				if ( ! action.payload ) {
					return;
				}
				if ( !!state.data.length ) {
					const mergedData = [ ...action.payload, ...state.data ]
					state.data = [...new Map(mergedData.map(item => [item.id, item])).values()];
					return;
				}

				state.data = [ action.payload ];
			} )
			.addCase( createNewCustomer.fulfilled, ( state, action ) => {
				const { payload } = action;
				state.data = [ {
					...payload, 
					name: payload.first_name + " " + payload.last_name,
					email: payload.user_email,
				}, ...state.data ];
			} )
			.addCase( updateCustomer.fulfilled, ( state, action ) => {
				state.data = state.data.map( ( item ) => {
					if (
						parseInt( item.ID ) === parseInt( action.payload.ID )
					) {
						return { ...item, ...action.payload };
					}

					return item;
				} );
			} )
			.addCase( deleteCustomer.fulfilled, ( state, action ) => {
				state.data = state.data.filter(
					( item ) =>
						parseInt( item.ID ) !== parseInt( action.payload )
				);
			} )
			.addCase( restoreCustomer.fulfilled, ( state, action ) => {
				state.data = state.data.map( ( item ) => {
					if (
						parseInt( item.ID ) === parseInt( action.payload.ID )
					) {
						return { ...item, ...action.payload };
					}

					return item;
				} );
			} );
	},
} );

export default customerSlice.reducer;
