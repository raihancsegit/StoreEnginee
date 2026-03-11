import React, { useState } from 'react';
import TopBar from '@Components/TopBar';
import { __ } from '@wordpress/i18n';
import Button from '@Components/Button';
import SubTopBar from '@Components/SubTopBar';
import GetHelp from '@Components/GetHelp';
import LicensesTable from './LicensesTable';
import ReactModalFormik from '@Components/Modal/ReactModalFormik';
import CreateLicenseFormInner from './CreateLicenseFormInner';
import { useDispatch } from 'react-redux';
import moment from 'moment';
import {
	createLicense,
	updateLicense,
} from '@Redux/Slices/licensesSlice/licensesSlice';
import { showNotification } from '@Redux/Slices/notificationSlice/notificationSlice';

import './styles.scss';

const Licenses = () => {
	const [ openLicenseModal, setOpenLicenseModal ] = useState( false );
	const [ license, setLicense ] = useState( null );
	const dispatch = useDispatch();

	/**
	 * Initial value for the license form.
	 */
	const getInitialValues = () => {
		const {
			order_id = 0,
			product_id = 0,
			price_id = 0,
			customer_id = 0,
			activation_limit = 1,
			status = 'active',
			enable_whitelist = false,
			domain_whitelist = [],
			expires_at = '',
		} = license || {};

		return {
			has_order: !! order_id,
			product_id,
			price_id,
			customer_id,
			activation_limit,
			status,
			enable_whitelist: !! enable_whitelist,
			domain_whitelist: domain_whitelist || [],
			expires_at: expires_at
				? moment.utc( expires_at ).local().format( 'YYYY-MM-DDTHH:mm' )
				: '',
		};
	};

	const openLicenseEditor = ( license = null ) => {
		setLicense( license );
		setOpenLicenseModal( true );
	};

	const closeLicenseEditor = () => {
		setLicense( null );
		setOpenLicenseModal( false );
	};

	const onSubmitHandler = async ( values, { setSubmitting, resetForm } ) => {
		setSubmitting( true );

		if ( values.expires_at ) {
			values.expires_at = moment( values.expires_at )
				.utc()
				.format( 'YYYY-MM-DD HH:mm:59' );
		}

		if (
			Array.isArray( values.domain_whitelist ) &&
			values.domain_whitelist.length
		) {
			values.domain_whitelist = values.domain_whitelist
				.map( ( d ) => d.trim() )
				.filter( ( d ) => d !== '' );
		} else {
			values.domain_whitelist = [];
		}
		try {
			if ( license ) {
				await dispatch(
					updateLicense( { ID: license.id, formData: values } )
				);

				dispatch(
					showNotification( {
						message: __(
							'License successfully updated!',
							'storeengine'
						),
						isShow: true,
						type: 'success',
					} )
				);
			} else {
				if ( ! values.product_id ) {
					dispatch(
						showNotification( {
							message: __(
								'First select a product!',
								'storeengine'
							),
							isShow: true,
							type: 'error',
						} )
					);
					setSubmitting( false );
					return;
				} else if ( ! values.customer_id ) {
					dispatch(
						showNotification( {
							message: __(
								'First select a customer!',
								'storeengine'
							),
							isShow: true,
							type: 'error',
						} )
					);
					setSubmitting( false );
					return;
				} else if ( values.activation_limit < 0 ) {
					dispatch(
						showNotification( {
							message: __(
								'First set activation limit!',
								'storeengine'
							),
							isShow: true,
							type: 'error',
						} )
					);
					setSubmitting( false );
					return;
				}

				await dispatch( createLicense( { ...values } ) );
				dispatch(
					showNotification( {
						message: __(
							'License successfully created!',
							'storeengine'
						),
						isShow: true,
						type: 'success',
					} )
				);
			}

			closeLicenseEditor();
			resetForm();
		} catch ( message ) {
			dispatch(
				showNotification( { message, isShow: true, type: 'error' } )
			);
		}

		setSubmitting( false );
	};

	return (
		<>
			<TopBar
				title={ __( 'Licenses', 'storeengine' ) }
				render={ () => <GetHelp filterText={ [ 'licenses' ] } /> }
			/>

			<SubTopBar heading={ __( 'Manage License keys', 'storeengine' ) }>
				{ /*<Button*/ }
				{ /*  suffix="download-licenses"*/ }
				{ /*  type="button"*/ }
				{ /*  preset="transparent"*/ }
				{ /*  border="gray"*/ }
				{ /*  label={__( 'Download All License', 'storeengine' )}*/ }
				{ /*/>*/ }

				<Button
					suffix="create-license"
					icon={
						<span
							className="storeengine-icon storeengine-icon--add"
							aria-hidden={ true }
						/>
					}
					onClick={ () => openLicenseEditor() }
					type="button"
					label={ __( 'Create License', 'storeengine' ) }
					preset="blue"
				/>
			</SubTopBar>

			<ReactModalFormik
				title={
					license
						? __( 'Update License', 'storeengine' )
						: __( 'Create License', 'storeengine' )
				}
				isOpen={ openLicenseModal }
				onRequestClose={ closeLicenseEditor }
				suffix="create-license"
				submitButtonLabel={
					license
						? __( 'Update', 'storeengine' )
						: __( 'Create', 'storeengine' )
				}
				size="small"
				isLargeAvailable={ false }
				formik={ {
					enableReinitialize: true,
					initialValues: getInitialValues(),
					onSubmit: onSubmitHandler,
				} }
			>
				<CreateLicenseFormInner />
			</ReactModalFormik>
			<div className="storeengine-page-content storeengine-page-content--license">
				<LicensesTable editLicense={ openLicenseEditor } />
			</div>
		</>
	);
};

export default Licenses;
