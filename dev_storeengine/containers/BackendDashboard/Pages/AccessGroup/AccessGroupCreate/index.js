import React, { useState, useEffect } from 'react';
import { __ } from '@wordpress/i18n';
import { Formik, Form } from 'formik';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import AccessGroupForm from './AccessGroupForm';
import { getInitialValues } from './helper';
import TopBar from '@Components/TopBar';
import Button from '@Components/Button';
import Preloader from '@Components/Loader/Preloader';
import { route_path } from '@Utils/helper';
import {
	createNewAccessGroup,
	getAccessGroup,
	updateAccessGroup,
} from '@Redux/Slices/accessGroupsSlice/accessGroupsSlice';
import { showNotification } from '@Redux/Slices/notificationSlice/notificationSlice';

const AccessGroupCreate = ( { id } ) => {
	const dispatch = useDispatch();
	const navigate = useNavigate();
	const [ loading, setLoading ] = useState( true );
	const accessGroup = useSelector( ( state ) => state.accessGroups.data );

	useEffect( () => {
		if ( id ) {
			dispatch( getAccessGroup( id ) ).then( () => setLoading( false ) );
		} else {
			setLoading( false );
		}
	}, [ id ] );

	const onFormSubmitHandler = ( values, actions ) => {
		if ( values.meta?._storeengine_membership_purchase_redirect_url ) {
			values.meta._storeengine_membership_purchase_redirect_url = `${ values.meta._storeengine_membership_purchase_redirect_url }`;
		}
		actions.setSubmitting( true );
		if ( values.title === '' ) {
			dispatch(
				showNotification( {
					message: __( 'Title Missing', 'storeengine' ),
					isShow: true,
					type: 'error',
				} )
			);
			actions.setSubmitting( false );
		} else if ( id ) {
			dispatch( updateAccessGroup( { id, values } ) ).then(
				( { payload } ) => {
					actions.setValues( getInitialValues( id, [ payload ] ) );
					actions.setSubmitting( false );
					navigate(
						`${ route_path }admin.php?page=storeengine-membership_rules&id=${ id }&action=edit`
					);
				}
			);
		} else {
			dispatch( createNewAccessGroup( values ) ).then(
				( { payload: data } ) => {
					actions.setValues( getInitialValues( data?.id, [ data ] ) );
					actions.setSubmitting( false );
					navigate(
						`${ route_path }admin.php?page=storeengine-membership_rules&id=${ data?.id }&action=edit`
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
					initialValues={ getInitialValues( id, accessGroup ) }
					onSubmit={ onFormSubmitHandler }
				>
					{ ( { submitForm, isSubmitting, dirty } ) => (
						<>
							<TopBar
								title={
									id
										? __( 'Access Group', 'storeengine' )
										: __(
												'Create Access Group',
												'storeengine'
										  )
								}
								render={ () => (
									<Button
										type="submit"
										label={
											id
												? __(
														'Update Access Group',
														'storeengine'
												  )
												: __(
														'Create Access Group',
														'storeengine'
												  )
										}
										preset="blue"
										onClick={ submitForm }
										isLoading={ isSubmitting }
										isDisabled={ ! dirty }
									/>
								) }
							/>
							<div className="storeengine-page-content">
								<Form className="storeengine-create-product">
									<AccessGroupForm />
								</Form>
							</div>
						</>
					) }
				</Formik>
			) }
		</>
	);
};

export default AccessGroupCreate;
