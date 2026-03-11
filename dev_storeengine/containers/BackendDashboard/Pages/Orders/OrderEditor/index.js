import React, { useState, useEffect } from 'react';
import TopBar from '@Components/TopBar';
import { Formik } from 'formik';
import { __ } from '@wordpress/i18n';
import Button from '@Components/Button';
import { updateOrder, getOrder } from '@Redux/Slices/ordersSlice/ordersSlice';
import { useDispatch, useSelector } from 'react-redux';
import FormInner from './FormInner';
import { getOrderInitialValues } from './helper';
import { showNotification } from '@Redux/Slices/notificationSlice/notificationSlice';
import Preloader from '@Components/Loader/Preloader';
import { useNavigate } from 'react-router-dom';
import { get_route_path } from '@Utils/helper';

const OrderEditor = ( { ID } ) => {
	const orders = useSelector( ( state ) => state.orders );
	const dispatch = useDispatch();
	const navigate = useNavigate();
	const [ isLoading, setLoading ] = useState( false );

	useEffect( () => {
		const existingOrder = orders?.data?.find(
			( order ) => parseInt( order.id ) === parseInt( ID )
		);

		if ( existingOrder && 'trash' === existingOrder.status ) {
			dispatch(
				showNotification( {
					message: __(
						'Order is not editable, please restore this order first.',
						'storeengine'
					),
					isShow: true,
					type: 'error',
				} )
			);

			navigate( get_route_path( { page: 'storeengine-orders' } ) );
			return;
		}

		( async () => {
			if ( ( ! orders?.data?.length || ! existingOrder ) && ID ) {
				setLoading( true );
				await dispatch( getOrder( ID ) );
				setLoading( false );
			}
		} )();

		if ( ID ) {
			navigate(
				get_route_path( {
					page: 'storeengine-orders',
					id: ID,
					action: 'edit',
				} )
			);
		}

		// @TODO if no id then create a product and redirect user to the edit url as above.
	}, [ orders.data, ID ] );

	const onSubmitHandler = async ( values, actions ) => {
		actions.setSubmitting( true );
		if ( ID ) {
			const { payload: data } = await dispatch(
				updateOrder( { ID, formData: values } )
			);
			dispatch(
				showNotification( {
					message: __( 'Update Order Successfully', 'storeengine' ),
					isShow: true,
					type: 'success',
				} )
			);
			actions.setValues( getOrderInitialValues( ID, [ data ] ) );
		}

		actions.setSubmitting( false );
	};

	const label = ID
		? __( 'Update Order', 'storeengine' )
		: __( 'Create order', 'storeengine' );

	return (
		<>
			{ isLoading ? (
				<Preloader />
			) : (
				<Formik
					enableReinitialize={ true }
					initialValues={ getOrderInitialValues( ID, orders.data ) }
					onSubmit={ onSubmitHandler }
				>
					{ ( { submitForm, isSubmitting, dirty } ) => {
						return (
							<>
								<TopBar
									title={ label }
									render={ () => (
										<Button
											type="submit"
											label={ label }
											preset="blue"
											onClick={ submitForm }
											isLoading={ isSubmitting }
											isDisabled={ ! dirty }
										/>
									) }
								/>
								<FormInner heading={ label } />
							</>
						);
					} }
				</Formik>
			) }
		</>
	);
};

export default OrderEditor;
