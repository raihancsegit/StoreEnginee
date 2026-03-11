import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { makeRequest2 } from '@Utils/helper';
import { __ } from '@wordpress/i18n';
import { showNotification } from '../notificationSlice/notificationSlice';

export const fetchAllPrices = createAsyncThunk(
	'storeengine/fetchAllPrices',
	async ( productId, thunkAPI ) => {
		try {
			const response = await makeRequest2( 'get_product_prices', {
				product_id: productId,
			} );
			return {
				data: response,
			};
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

export const createNewPrice = createAsyncThunk(
	'storeengine/createNewPrice',
	async ( { formData, product_id }, thunkAPI ) => {
		try {
			const response = await makeRequest2( 'create_product_price', {
				...formData,
				product_id,
			} );
			return response;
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

export const updatePrice = createAsyncThunk(
	'storeengine/updatePrice',
	async ( { formData, product_id }, thunkAPI ) => {
		try {
			const response = await makeRequest2( 'update_product_price', {
				formData,
				product_id,
			} );
			thunkAPI.dispatch(
				showNotification( {
					message: __( 'Price Updated Successfully', 'storeengine' ),
					isShow: true,
					type: 'success',
				} )
			);
			return response;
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

export const deletePrice = createAsyncThunk(
	'storeengine/deletePrice',
	async ( { id, product_id }, thunkAPI ) => {
		try {
			const response = await makeRequest2( 'delete_product_price', {
				id,
			} );
			thunkAPI.dispatch(
				showNotification( {
					message: __( 'Price Deleted', 'storeengine' ),
					isShow: true,
					type: 'success',
				} )
			);
			return id;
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

const priceSilce = createSlice( {
	name: 'prices',
	initialState: {
		data: [],
	},
	reducers: {
		restorePrices: ( state, action ) => {
			[
				...state.data.map( ( item ) => {
					if (
						parseInt( item.ID ) === parseInt( action.payload.ID )
					) {
						return {
							...item,
							...action.payload,
						};
					}
					return item;
				} ),
			];
		},
	},
	extraReducers: ( builder ) => {
		builder
			//fetch all prices
			.addCase( fetchAllPrices.fulfilled, ( state, action ) => {
				state.data = action.payload;
			} )
			// create new price
			.addCase( createNewPrice.fulfilled, ( state, action ) => {
				state.data = [ action.payload, ...state.data ];
			} )
			//update a price
			.addCase( updatePrice.fulfilled, ( state, action ) => {
				state.data = state.data.map( ( item ) => {
					if ( parseInt( item.id ) === parseInt( action.payload ) ) {
						return { ...item, ...action.payload };
					}
					return item;
				} );
			} )
			//delete a price
			.addCase( deletePrice.fulfilled, ( state, action ) => {
				if ( ! Array.isArray( state.data ) ) {
					return;
				}

				state.data = state.data.filter(
					( item ) => Number( item.id ) !== Number( action.payload )
				);
			} );
	},
} );

export const { restorePrices } = priceSilce.actions;

export default priceSilce.reducer;
