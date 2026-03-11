import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { __ } from '@wordpress/i18n';
import { API, namespace } from '@Utils/helper';
import { showNotification } from '../notificationSlice/notificationSlice';

export const createDeploymentVersion = createAsyncThunk(
	'storeengine/createDeploymentVersion',
	async ( formData, thunkAPI ) => {
		try {
			const { data } = await API.post(
				`${ namespace }deployment-versions`,
				formData,
				{
					headers: {
						'Content-Type': 'multipart/form-data',
					},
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

export const getDeploymentVersion = createAsyncThunk(
	'storeengine/getDeploymentVersion',
	async ( ID, thunkAPI ) => {
		try {
			const { data } = await API.get(
				`${ namespace }deployment-versions/${ ID }`,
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

export const updateDeploymentVersion = createAsyncThunk(
	'storeengine/updateDeploymentVersion',
	async ( { ID, formData }, thunkAPI ) => {
		try {
			const { data } = await API.post(
				`${ namespace }deployment-versions/${ ID }`,
				{ ...formData }
			);

			showNotification( {
				message: __( '', 'storeengine' ),
				isShow: true,
				type: 'success',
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

export const deleteDeploymentVersion = createAsyncThunk(
	'storeengine/deleteDeploymentVersion',
	async ( { ID, deployment_id }, thunkAPI ) => {
		try {
			await API.delete( `${ namespace }deployment-versions/${ ID }`, {
				params: { deployment_id },
			} );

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

export const fetchAllDeploymentVersions = createAsyncThunk(
	'storeengine/fetchAllDeploymentVersions',
	async (
		{ deployment, status = '', page = 1, per_page = 10, search = '' },
		thunkAPI
	) => {
		try {
			const params = {
				deployment_id: deployment,
				page,
				per_page,
				context: 'edit',
			};

			if ( status && status !== 'all' ) {
				params.status = status;
			}

			if ( search ) {
				params.search = search;
			}

			const res = await API.get( `${ namespace }deployment-versions/`, {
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

const deploymentVersionsSlice = createSlice( {
	name: 'deploymentVersions',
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
			.addCase(
				fetchAllDeploymentVersions.fulfilled,
				( state, action ) => {
					if ( ! action.payload ) {
						return;
					}

					state.data = action.payload.data;
					state.page = action.payload.page;
					state.rowsPerPage = action.payload.rowsPerPage;
					state.status = action.payload.status;
					state.search = action.payload.search;
					state.totalItems = action.payload.totalItems;
				}
			)
			.addCase( getDeploymentVersion.fulfilled, ( state, action ) => {
				if ( ! action.payload ) {
					return;
				}

				if ( state.data.length ) {
					state.data = [ action.payload, ...state.data ];
					return;
				}

				state.data = [ action.payload ];
			} )
			.addCase( createDeploymentVersion.fulfilled, ( state, action ) => {
				if ( ! action.payload ) {
					return;
				}

				state.data = [ action.payload, ...state.data ];
				state.totalItems += 1;
			} )
			.addCase( updateDeploymentVersion.fulfilled, ( state, action ) => {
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
			.addCase( deleteDeploymentVersion.fulfilled, ( state, action ) => {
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

export default deploymentVersionsSlice.reducer;
