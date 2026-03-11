import React, { useState, useEffect } from 'react';
import TopBar from '@Components/TopBar';
import { Formik } from 'formik';
import { __ } from '@wordpress/i18n';
import Button from '@Components/Button';
import {
	updateInstallmentPlan,
	getInstallmentPlan,
	selectInstallmentPlanById,
} from '@Redux/Slices/installmentPlansSlice/installmentPlansSlice';
import { useDispatch, useSelector } from 'react-redux';
import FormInner from './FormInner';
import { getOrderInitialValues } from './helper';
import { showNotification } from '@Redux/Slices/notificationSlice/notificationSlice';
import Preloader from '@Components/Loader/Preloader';
import { useNavigate } from 'react-router-dom';
import { get_route_path } from '@Utils/helper';

const UpdatePlan = ( { ID } ) => {
	const installmentPlan = useSelector( ( s ) =>
		selectInstallmentPlanById( s, Number( ID ) )
	);
	const dispatch = useDispatch();
	const navigate = useNavigate();
	const [ isLoading, setLoading ] = useState( ! installmentPlan && ID );

	useEffect( () => {
		if ( installmentPlan && 'trash' === installmentPlan.status ) {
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

			navigate(
				get_route_path( { page: 'storeengine-installment-plans' } )
			);
			return;
		}

		( async () => {
			if ( ! installmentPlan && ID ) {
				setLoading( true );
				try {
					await dispatch( getInstallmentPlan( ID ) );
				} catch ( err ) {
					navigate(
						get_route_path( {
							page: 'storeengine-installment-plans',
						} )
					);
				} finally {
					setLoading( false );
				}
			}
		} )();
	}, [ installmentPlan, ID ] );

	const onSubmitHandler = async ( values, actions ) => {
		actions.setSubmitting( true );
		if ( ID ) {
			const { payload: data } = await dispatch(
				updateInstallmentPlan( { ID, formData: values } )
			);
			dispatch(
				showNotification( {
					message: __(
						'Update Installment Plan Successfully',
						'storeengine'
					),
					isShow: true,
					type: 'success',
				} )
			);
			actions.setValues( getOrderInitialValues( data ) );
		}

		actions.setSubmitting( false );
	};

	const label = ID
		? __( 'Update Installment', 'storeengine' )
		: __( 'Create Installment', 'storeengine' );

	return (
		<>
			{ isLoading ? (
				<Preloader />
			) : (
				<Formik
					enableReinitialize={ true }
					initialValues={ getOrderInitialValues( installmentPlan ) }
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

export default UpdatePlan;
