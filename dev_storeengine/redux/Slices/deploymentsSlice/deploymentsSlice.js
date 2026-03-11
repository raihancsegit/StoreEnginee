import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { API, namespace } from '@Utils/helper';
import { showNotification } from '../notificationSlice/notificationSlice';
import { updateLicense } from '@Redux/Slices/licensesSlice/licensesSlice';

export const getDeployment = createAsyncThunk(
	'storeengine/getDeployment',
	async ( ID, thunkAPI ) => {
		try {
			const { data } = await API.get(
				`${ namespace }deployments/${ ID }`,
				{
					params: { context: 'edit' },
				}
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

export const updateDeployment = createAsyncThunk(
	'storeengine/updateDeployment',
	async ( { ID, formData }, thunkAPI ) => {
		try {
			const { data } = await API.post(
				`${ namespace }deployments/${ ID }`,
				{
					...formData,
				}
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

export const fetchAllDeployments = createAsyncThunk(
	'storeengine/fetchAllDeployments',
	async (
		{
			status = '',
			page = 1,
			per_page = 6,
			search = '',
			deployment_id = null,
		},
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

			if ( deployment_id ) {
				params.deployment_id = deployment_id;
			}

			const res = await API.get( `${ namespace }deployments`, {
				params,
			} );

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

export const getAnalytics = createAsyncThunk(
	'storeengine/getAnalytics',
	async ( { id, from, to, compare }, thunkAPI ) => {
		try {
			const { data } = await API.get(
				`${ namespace }software/analytics/${ id }?from=${ from }&to=${ to }&compare=${ compare }`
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

const deploymentsSlice = createSlice( {
	name: 'deployments',
	initialState: {
		data: [],
		rowsPerPage: 6,
		page: 1,
		status: 'all',
		search: '',
		totalItems: 0,
		analytics: {},
	},
	reducers: {},
	extraReducers: ( builder ) => {
		builder
			.addCase( fetchAllDeployments.fulfilled, ( state, action ) => {
				state.data = action.payload.data;
				state.page = action.payload.page;
				state.rowsPerPage = action.payload.rowsPerPage;
				state.status = action.payload.status;
				state.search = action.payload.search;
				state.totalItems = action.payload.totalItems;
			} )
			.addCase( getDeployment.fulfilled, ( state, action ) => {
				if ( ! action.payload ) {
					return;
				}
				if ( state.data.length ) {
					state.data = [ action.payload, ...state.data ];
					return;
				}

				state.data = [ action.payload ];
			} )
			.addCase( updateDeployment.fulfilled, ( state, action ) => {
				state.data = state.data.map( ( item ) => {
					if (
						parseInt( item.id ) === parseInt( action.payload.id )
					) {
						return { ...item, ...action.payload };
					}

					return item;
				} );
			} )
			.addCase( getAnalytics.fulfilled, ( state, action ) => {
				state.analytics = action.payload;
			} );
	},
} );

export default deploymentsSlice.reducer;
