import React, { useState, useEffect } from 'react';
import { __ } from '@wordpress/i18n';
import { Formik } from 'formik';
import TopBar from '@Components/TopBar';
import {
	createNewProduct,
	updateProduct,
	getProduct,
} from '@Redux/Slices/productsSlice/productsSlice';
import Select from '@Components/Formik/Select';
import { useDispatch, useSelector } from 'react-redux';
import Button from '@Components/Button';
import { useNavigate } from 'react-router-dom';
import FormInner from './FormInner';
import { getProductInitialValues } from './helper';
import { showNotification } from '@Redux/Slices/notificationSlice/notificationSlice';
import Preloader from '@Components/Loader/Preloader';

import './styles.scss';

const productStatus = [
	{
		label: __( 'Publish', 'storeengine' ),
		value: 'publish',
	},
	{
		label: __( 'Draft', 'storeengine' ),
		value: 'draft',
	},
];

const AddProduct = ( { id } ) => {
	const products = useSelector( ( state ) => state.products );
	const dispatch = useDispatch();
	const ID = id;
	const [ loading, setLoading ] = useState( ! products?.data.length && id );
	const navigate = useNavigate();

	useEffect( () => {
		( async () => {
			setLoading( true );
			try {
				if ( ! products?.data.length && id ) {
					dispatch( getProduct( ID ) );
				}
			} catch ( error ) {
				console.warn( error );
			} finally {
				setLoading( false );
			}
		} )();
	}, [ ID ] );

	const onSubmitHandler = ( values, actions ) => {
		actions.setSubmitting( true );
		const updatedValues = { ...values };
		if ( updatedValues.meta?._storeengine_product_purchase_redirect_url ) {
			updatedValues.meta._storeengine_product_purchase_redirect_url = `${ updatedValues.meta._storeengine_product_purchase_redirect_url }`;
		}

		if ( values.title === '' ) {
			dispatch(
				showNotification( {
					message: __( 'Title Missing', 'storeengine' ),
					isShow: true,
					type: 'error',
				} )
			);
			actions.setSubmitting( false );
		} else if ( ID ) {
			if (
				updatedValues.meta
					._storeengine_product_description_editor_type === 'builder'
			) {
				delete updatedValues.content;
			}
			dispatch(
				updateProduct( { id: ID, formData: updatedValues } )
			).then( ( { payload: data } ) => {
				actions.setValues(
					getProductInitialValues( data.id, [ data ] )
				);
				actions.setSubmitting( false );
			} );
		} else {
			dispatch( createNewProduct( updatedValues ) ).then(
				( { payload: data } ) => {
					actions.setValues(
						getProductInitialValues( data?.id, [ data ] )
					);
					const searchParams = new URLSearchParams(
						window.location.search
					);
					searchParams.set( 'id', data?.id );
					searchParams.set( 'action', 'edit' );
					navigate( `?${ searchParams.toString() }` );
					dispatch(
						showNotification( {
							message: __(
								'Create Product Successfully',
								'storeengine'
							),
							isShow: true,
							type: 'success',
						} )
					);
					actions.setSubmitting( false );
				}
			);
		}
	};

	return (
		<>
			{ loading ? (
				<Preloader />
			) : (
				<Formik
					enableReinitialize={ true }
					initialValues={ getProductInitialValues(
						ID,
						products.data
					) }
					onSubmit={ onSubmitHandler }
				>
					{ ( props ) => {
						return (
							<>
								<TopBar
									title={
										ID
											? __(
													'Update Product',
													'storeengine'
											  )
											: __(
													'Create Product',
													'storeengine'
											  )
									}
									render={ () => (
										<>
											{ ID ? (
												<Button
													type="link"
													icon={
														<span
															className="storeengine-icon storeengine-icon--go-on"
															aria-hidden="true"
														/>
													}
													preset="transparent"
													size="md"
													suffix="view-product"
													onClick={ () =>
														window.open(
															props?.values?.link,
															'_blank'
														)
													}
												/>
											) : (
												''
											) }

											<Select
												suffix={ 'product-status' }
												options={ productStatus }
												width="130"
												marginBottom={ false }
												name="status"
												value={
													productStatus
														? props?.values
																.productStatus
														: productStatus[ 0 ]
												}
												onChange={ ( value ) =>
													setFieldValue(
														'status',
														value
													)
												}
											/>

											<Button
												type="submit"
												label={
													ID
														? __(
																'Update Product',
																'storeengine'
														  )
														: __(
																'Create Product',
																'storeengine'
														  )
												}
												preset="blue"
												onClick={ props?.submitForm }
												isLoading={
													props?.isSubmitting
												}
												suffix='submit-product'
												isDisabled={ ! props?.dirty }
											/>
										</>
									) }
								/>
								<FormInner ID={ ID } />
							</>
						);
					} }
				</Formik>
			) }
		</>
	);
};

export default AddProduct;
