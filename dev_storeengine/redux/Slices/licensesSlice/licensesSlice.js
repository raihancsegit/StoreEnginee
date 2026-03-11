import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { __ } from '@wordpress/i18n';
import { API, namespace } from '@Utils/helper';
import { showNotification } from '../notificationSlice/notificationSlice';

export const createLicense = createAsyncThunk(
	'storeengine/createLicense',
	async ( formData, thunkAPI ) => {
		try {
			const { data } = await API.post(
				`${ namespace }license/`,
				formData
			);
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

export const getLicense = createAsyncThunk(
	'storeengine/getLicense',
	async ( ID, thunkAPI ) => {
		try {
			const { data } = await API.get( `${ namespace }license/${ ID }`, {
				params: { context: 'edit' },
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

export const updateLicense = createAsyncThunk(
	'storeengine/updateLicense',
	async ( { ID, formData }, thunkAPI ) => {
		try {
			const { data } = await API.post( `${ namespace }license/${ ID }`, {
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

export const deleteLicense = createAsyncThunk(
	'storeengine/deleteLicense',
	async ( { ID }, thunkAPI ) => {
		try {
			await API.delete( `${ namespace }license/${ ID }` );

			thunkAPI.dispatch(
				showNotification( {
					message: __(
						'License successfully deleted!',
						'storeengine'
					),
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

export const fetchAllLicenses = createAsyncThunk(
	'storeengine/fetchAllLicenses',
	async (
		{ status = '', page = 1, per_page = 10, search = '' },
		thunkAPI
	) => {
		try {
			const params = { page, per_page, context: 'edit' };

			if ( status && status !== 'all' ) {
				params.status = status;
			}

			if ( search ) {
				params.search = search;
			}

			const res = await API.get( `${ namespace }license`, { params } );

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

const licensesSlice = createSlice( {
	name: 'licenses',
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
			.addCase( fetchAllLicenses.fulfilled, ( state, action ) => {
				if ( ! action.payload ) {
					return;
				}

				state.data = action.payload.data;
				state.page = action.payload.page;
				state.rowsPerPage = action.payload.rowsPerPage;
				state.status = action.payload.status;
				state.totalItems = action.payload.totalItems;
				state.search = action.payload.search;
			} )
			.addCase( getLicense.fulfilled, ( state, action ) => {
				if ( ! action.payload ) {
					return;
				}

				if ( state.data.length ) {
					state.data = [ action.payload, ...state.data ];
					return;
				}

				state.data = [ action.payload ];
			} )
			.addCase( createLicense.fulfilled, ( state, action ) => {
				if ( ! action.payload ) {
					return;
				}

				state.data = [ action.payload, ...state.data ];
				state.totalItems += 1;
			} )
			.addCase( updateLicense.fulfilled, ( state, action ) => {
				if ( ! action.payload ) {
					return;
				}

				state.data = state.data.map( ( item ) => {
					if (
						parseInt( item.id ) === parseInt( action.payload.id )
					) {
						return { ...item, ...action.payload };
					}

					return item;
				} );
			} )
			.addCase( deleteLicense.fulfilled, ( state, action ) => {
				if ( ! action.payload ) {
					return;
				}

				state.data = state.data.filter(
					( item ) =>
						parseInt( item.id ) !== parseInt( action.payload )
				);

				if ( state.totalItems ) {
					state.totalItems -= 1;
				}
			} );
	},
} );

export default licensesSlice.reducer;
