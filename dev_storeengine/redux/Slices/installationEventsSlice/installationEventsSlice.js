import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { __ } from '@wordpress/i18n';
import { API, namespace } from '@Utils/helper';
import { showNotification } from '../notificationSlice/notificationSlice';

export const createInstallationEvent = createAsyncThunk(
	'storeengine/createInstallationEvent',
	async ( formData, thunkAPI ) => {
		try {
			const { data } = await API.post(
				`${ namespace }installation-events/`,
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

export const getInstallationEvent = createAsyncThunk(
	'storeengine/getInstallationEvent',
	async ( ID, thunkAPI ) => {
		try {
			const { data } = await API.get(
				`${ namespace }installation-events/${ ID }`,
				{ params: { context: 'edit' } }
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

export const updateInstallationEvent = createAsyncThunk(
	'storeengine/updateInstallationEvent',
	async ( { ID, formData }, thunkAPI ) => {
		try {
			const { data } = await API.post(
				`${ namespace }installation-events/${ ID }`,
				{ ...formData }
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

export const deleteInstallationEvent = createAsyncThunk(
	'storeengine/deleteInstallationEvent',
	async ( { ID }, thunkAPI ) => {
		try {
			await API.delete( `${ namespace }installation-events/${ ID }` );

			thunkAPI.dispatch(
				showNotification( {
					message: __(
						'Installation event successfully deleted!',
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

export const fetchAllInstallationEvents = createAsyncThunk(
	'storeengine/fetchAllInstallationEvents',
	async (
		{ status = '', license = null, page = 1, per_page = 10, search = '' },
		thunkAPI
	) => {
		try {
			const params = { page, per_page, context: 'edit' };

			if ( status && status !== 'all' ) {
				params.status = status;
			}

			if ( license ) {
				params.license = license;
			}

			if ( search ) {
				params.search = search;
			}

			const res = await API.get( `${ namespace }installation-events/`, {
				params,
			} );

			return {
				data: res.data,
				rowsPerPage: per_page,
				page,
				status,
				license,
				search,
				totalItems: res.headers.get( 'X-WP-TOTAL', parseInt ),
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

const installationEventsSlice = createSlice( {
	name: 'installationEvents',
	initialState: {
		data: [],
		rowsPerPage: 10,
		page: 1,
		status: 'all',
		license: null,
		search: '',
		totalItems: 0,
	},
	reducers: {},
	extraReducers: ( builder ) => {
		builder
			.addCase(
				fetchAllInstallationEvents.fulfilled,
				( state, action ) => {
					state.data = action.payload.data;
					state.rowsPerPage = action.payload.rowsPerPage;
					state.page = action.payload.page;
					state.status = action.payload.status;
					state.license = action.payload.license;
					state.search = action.payload.search;
					state.totalItems = action.payload.totalItems;
				}
			)
			.addCase( getInstallationEvent.fulfilled, ( state, action ) => {
				if ( ! action.payload ) {
					return;
				}
				if ( state.data.length ) {
					state.data = [ action.payload, ...state.data ];
					return;
				}

				state.data = [ action.payload ];
			} )
			.addCase( createInstallationEvent.fulfilled, ( state, action ) => {
				state.data = [ action.payload, ...state.data ];
				state.totalItems += 1;
			} )
			.addCase( updateInstallationEvent.fulfilled, ( state, action ) => {
				state.data = state.data.map( ( item ) => {
					if (
						parseInt( item.id ) === parseInt( action.payload.id )
					) {
						return { ...item, ...action.payload };
					}

					return item;
				} );
			} )
			.addCase( deleteInstallationEvent.fulfilled, ( state, action ) => {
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

export default installationEventsSlice.reducer;
