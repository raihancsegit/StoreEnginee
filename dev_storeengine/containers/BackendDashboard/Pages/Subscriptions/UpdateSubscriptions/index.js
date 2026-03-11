import React, { useEffect } from 'react';
import { __ } from '@wordpress/i18n';
import TopBar from '@Components/TopBar';
import {
	getSubscription,
	updateSubscriptionStatus,
} from '@Redux/Slices/subscriptionSlice/subscriptionSlice';
import { useDispatch, useSelector } from 'react-redux';
import { Formik } from 'formik';
import { getSubscriptionInitialValues } from './helper';
import Button from '@Components/Button';
import FormInner from './FormInner';

import './styles.scss';

const UpdateSubscriptions = ( { id } ) => {
	const subscriptions = useSelector( ( state ) => state.subscriptions );
	const dispatch = useDispatch();

	useEffect( () => {
		if ( ! subscriptions.data.length && id ) {
			dispatch( getSubscription( id ) );
		}
	}, [ id ] );

	const onSubmitHandler = async ( values, actions ) => {
		actions.setSubmitting( true );
		await dispatch(
			updateSubscriptionStatus( {
				id,
				formData: values,
			} )
		);
	};

	return (
		<Formik
			enableReinitialize={ true }
			initialValues={ getSubscriptionInitialValues(
				id,
				subscriptions.data
			) }
			onSubmit={ onSubmitHandler }
		>
			{ ( { submitForm, isSubmitting, dirty } ) => {
				return (
					<>
						<TopBar
							title={ __(
								'Subscriptions Details',
								'storeengine'
							) }
							render={ () => (
								<Button
									type="submit"
									label={ __(
										'Update Subscription',
										'storeengine'
									) }
									preset="blue"
									onClick={ submitForm }
									isLoading={ isSubmitting }
									isDisabled={ ! dirty }
								/>
							) }
						/>
						<FormInner
							heading={ __(
								'Subscriptions Details',
								'storeengine'
							) }
						/>
					</>
				);
			} }
		</Formik>
	);
};

export default UpdateSubscriptions;
