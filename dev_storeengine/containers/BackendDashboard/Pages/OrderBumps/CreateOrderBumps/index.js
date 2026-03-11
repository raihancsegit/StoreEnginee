import { __ } from '@wordpress/i18n';
import TopBar from '@Components/TopBar';
import Button from '@Components/Button';
import FormInner from './FormInner';
import { Formik } from 'formik';
import { useDispatch, useSelector } from 'react-redux';
import {
	updateOrderBumps,
	createOrderBumps,
	getOrderBumps,
} from '@Redux/Slices/orderBumsSlice/orderBumsSlice';
import { getOrderBumpInitialValues } from './helper';
import { showNotification } from '@Redux/Slices/notificationSlice/notificationSlice';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { get_route_path, route_path } from '@Utils/helper';
import Preloader from '@Components/Loader/Preloader';

const CreateOrderBumps = ( { ID } ) => {
	const orderBumps = useSelector( ( state ) => state.orderBumps );
	const dispatch = useDispatch();
	const navigate = useNavigate();
	const [ loading, setLoading ] = useState( false );

	useEffect( () => {
		const existingOrderBump = orderBumps?.data?.find(
			( orderBump ) => parseInt( orderBump.id ) === parseInt( ID )
		);

		if ( existingOrderBump && 'trash' === existingOrderBump.status ) {
			dispatch(
				showNotification( {
					message: __(
						'Order bump is not editable, please restore this order first.',
						'storeengine'
					),
					isShow: true,
					type: 'error',
				} )
			);

			navigate( get_route_path( { page: 'storeengine-order-bumps' } ) );
			return;
		}

		( async () => {
			if ( ( ! orderBumps?.data?.length || ! existingOrderBump ) && ID ) {
				setLoading( true );
				await dispatch( getOrderBumps( ID ) );
				setLoading( false );
			}
		} )();

		if ( ID ) {
			navigate(
				`${ route_path }admin.php?page=storeengine-order-bumps&id=${ ID }&action=edit`
			);
		}
	}, [ orderBumps.data, ID ] );

	const onSubmitHandler = ( values, actions ) => {
		actions.setSubmitting( true );
		const updatedValues = {
			...values,
			meta: {
				...values.meta,
				_storeengine_order_bump_discount_amount: String(
					values.meta._storeengine_order_bump_discount_amount
				),
			},
		};
		if ( ID ) {
			dispatch(
				updateOrderBumps( { ID, formData: updatedValues } )
			).then( ( { payload: data } ) => {
				actions.setValues(
					getOrderBumpInitialValues( data.id, [ data ] )
				);
				actions.setSubmitting( false );
			} );
		} else {
			if ( updatedValues.title === '' ) {
				dispatch(
					showNotification( {
						message: __( 'Bump name is required', 'storeengine' ),
						isShow: true,
						type: 'error',
					} )
				);

				actions.setSubmitting( false );
				return;
			}
			if ( updatedValues.title === '' ) {
				dispatch(
					showNotification( {
						message: __( 'Title is required', 'storeengine' ),
						isShow: true,
						type: 'error',
					} )
				);

				actions.setSubmitting( false );
				return;
			}
			if ( updatedValues.meta._storeengine_order_bump_price_id === '' ) {
				dispatch(
					showNotification( {
						message: __( 'Bump price is required', 'storeengine' ),
						isShow: true,
						type: 'error',
					} )
				);

				actions.setSubmitting( false );
				return;
			}
			if (
				updatedValues.meta
					._storeengine_order_bump_discount_condition === ''
			) {
				dispatch(
					showNotification( {
						message: __(
							'Bump condition is required',
							'storeengine'
						),
						isShow: true,
						type: 'error',
					} )
				);
				actions.setSubmitting( false );
				return;
			}
			dispatch( createOrderBumps( updatedValues ) ).then(
				( { payload: data } ) => {
					const newInitialValues = getOrderBumpInitialValues(
						data?.id,
						[ data ]
					);
					actions.resetForm( {
						values: newInitialValues,
					} );
					dispatch(
						showNotification( {
							message: __(
								'Create Order Bump Successfully',
								'storeengine'
							),
							isShow: true,
							type: 'success',
						} )
					);
					actions.setSubmitting( false );
					navigate(
						`${ route_path }admin.php?page=storeengine-order-bumps&id=${ data.id }&action=edit`
					);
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
					initialValues={ getOrderBumpInitialValues(
						ID,
						orderBumps.data
					) }
					onSubmit={ onSubmitHandler }
				>
					{ ( { submitForm, isSubmitting, dirty } ) => {
						return (
							<>
								<TopBar
									title={
										ID
											? __(
													'Update Order Bumps',
													'storeengine'
											  )
											: __(
													'Create Order Bumps',
													'storeengine'
											  )
									}
									render={ () => (
										<>
											<Button
												type="submit"
												label={
													ID
														? __(
																'Update Order Bumps',
																'storeengine'
														  )
														: __(
																'Create Order Bumps',
																'storeengine'
														  )
												}
												onClick={ submitForm }
												preset="blue"
												isLoading={ isSubmitting }
												isDisabled={ ! dirty }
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

export default CreateOrderBumps;
