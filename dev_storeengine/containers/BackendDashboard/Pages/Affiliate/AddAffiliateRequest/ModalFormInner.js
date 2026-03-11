import React, { useEffect, useState } from 'react';
import { __ } from '@wordpress/i18n';
import Text from '@Components/Formik/Text';
import Password from '@Components/Formik/Password';
import { useSelector, useDispatch } from 'react-redux';
import { Formik } from 'formik';
import {
	createNewAffiliate,
	addNewAffiliate,
} from '@Redux/Slices/affiliatesSlice/affiliatesSlice';
import { fetchAllUser } from '@Redux/Slices/userSlice/userSlice';
import Select from 'react-select';
import Button from '@Components/Button';
import Gravatar from '@Components/Gravatar';

import './styles.scss';
import { showNotification } from '@Redux/Slices/notificationSlice/notificationSlice';

const tabs = [
	{
		value: 'add',
		label: __( 'Add Affiliate' ),
	},
	{
		value: 'create',
		label: __( 'Create Affiliate' ),
	},
];

const CreateNewAffiliateUser = React.memo( () => {
	return (
		<>
			<div className="storeengine-d-flex storeengine-flex-gap-16">
				<Text
					title={ __( 'First Name', 'storeengine' ) }
					name={ 'first_name' }
					placeholder={ __( 'First name', 'storeengine' ) }
					isRequired={ true }
				/>
				<Text
					title={ __( 'Last Name', 'storeengine' ) }
					name={ 'last_name' }
					placeholder={ __( 'Last name', 'storeengine' ) }
					isRequired={ true }
				/>
			</div>
			<Text
				title={ __( 'Email', 'storeengine' ) }
				name="email"
				placeholder={ __( 'Affiliate email address.', 'storeengine' ) }
				isRequired={ true }
			/>
			<Password
				id="password"
				title={ __( 'Password', 'storeengine' ) }
				name="password"
				placeholder={ __( 'Enter Your Password', 'storeengine' ) }
				isRequired={ true }
			/>
		</>
	);
} );

const CreateAffiliateFromUser = React.memo( ( { setFieldValue, values } ) => {
	const users = useSelector( ( state ) => state.user.data );
	const dispatch = useDispatch();
	useEffect( () => {
		dispatch( fetchAllUser() );
	}, [] );
	const dropdownOptions = users?.map( ( user ) => ( {
		value: user.value,
		label: (
			<div className="storeengine-d-flex affiliate-user">
				<div className="user-avatar">
					<Gravatar
						hash={ user.hash }
						size={ 30 }
						alt={ user.label }
					/>
				</div>
				<div className="user-info">
					<h4 className="storeengine-title">
						{ user.label }{ ' ' }
						<span className="storeengine-subtitle">
							({ user.email })
						</span>
					</h4>
				</div>
			</div>
		),
	} ) );
	return (
		<Select
			className="storeengine-select"
			classNamePrefix="storeengine-react-select"
			placeholder={ __( 'Select Existing User', 'storeengine' ) }
			isClearable={ true }
			value={
				users &&
				dropdownOptions.find(
					( item ) => item.value === values?.user_id
				)
			}
			options={ dropdownOptions }
			onChange={ ( option ) => {
				setFieldValue( 'user_id', option.value );
			} }
		/>
	);
} );

const ModalFormInner = ( { onRequestClose } ) => {
	const [ selectedTab, setSelectedTab ] = useState( 'create' );
	const dispatch = useDispatch();

	const onSubmitHandler = ( values, actions ) => {
		actions.setSubmitting( true );

		if ( selectedTab === 'add' ) {
			dispatch( addNewAffiliate( values.user_id ) ).then(
				( { payload: data } ) => {
					if ( data ) {
						onRequestClose();
					}
					actions.setSubmitting( false );
				}
			);
		}
		if ( ! values.first_name || ! values.last_name ) {
			dispatch(
				showNotification( {
					message: __( 'First and Last name is required' ),
					isShow: true,
					type: 'error',
				} )
			);
		} else if ( ! values.email ) {
			dispatch(
				showNotification( {
					message: __( 'Email is required' ),
					isShow: true,
					type: 'error',
				} )
			);
		} else if ( ! values.password ) {
			dispatch(
				showNotification( {
					message: __( 'password is required is required' ),
					isShow: true,
					type: 'error',
				} )
			);
		} else if ( selectedTab === 'create' ) {
			dispatch( createNewAffiliate( values ) ).then(
				( { payload: data } ) => {
					if ( ! data ) {
						dispatch(
							showNotification( {
								message: __( 'This email is already exists!' ),
								isShow: true,
								type: 'error',
							} )
						);
					} else {
						dispatch(
							showNotification( {
								message: __(
									'Affiliate created successfully!'
								),
								isShow: true,
								type: 'success',
							} )
						);
						onRequestClose();
					}
					actions.setSubmitting( false );
				}
			);
		}
	};
	return (
		<Formik
			enableReinitialize={ true }
			initialValues={ {} }
			onSubmit={ onSubmitHandler }
		>
			{ ( { setFieldValue, values, submitForm, isSubmitting } ) => {
				return (
					<>
						<div className="storeengine-modal-tabs">
							{ tabs.map( ( tab, index ) => (
								<a
									key={ index }
									className={ `storeengine-modal-tabs__item ${
										selectedTab === tab.value
											? 'storeengine-active'
											: 'storeengine-not-active'
									}` }
									role="presentation"
									onClick={ ( e ) => {
										e.preventDefault();
										setSelectedTab( tab.value );
									} }
								>
									{ tab.label }
								</a>
							) ) }
						</div>
						{ selectedTab === 'create' ? (
							<CreateNewAffiliateUser
								setFieldValue={ setFieldValue }
								values={ values }
							/>
						) : (
							<CreateAffiliateFromUser
								setFieldValue={ setFieldValue }
								values={ values }
							/>
						) }
						<Button
							type="submit"
							label={ __( 'Submit', 'storeengine' ) }
							onClick={ submitForm }
							isLoading={ isSubmitting }
							suffix="create-referral"
						/>
					</>
				);
			} }
		</Formik>
	);
};

export default ModalFormInner;
