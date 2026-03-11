import { sprintf, __, _x } from '@wordpress/i18n';
import ReactModalFormik from '@Components/Modal/ReactModalFormik';
import { showNotification } from '@Redux/Slices/notificationSlice/notificationSlice';
import { updateDeployment } from '@Redux/Slices/deploymentsSlice/deploymentsSlice';
import { useDispatch } from 'react-redux';
import DeploymentSettingsModalFromInner from './SettingsModalFromInner';

const DeploymentSettings = ( { item, openSettingsModal, closeSettings } ) => {
	const dispatch = useDispatch();
	const onSubmitHandler = async ( values, actions ) => {
		if ( values.product_type === '' ) {
			dispatch(
				showNotification( {
					message: __( 'Product type is required.', 'storeengine' ),
					isShow: true,
					type: 'error',
				} )
			);
			return;
		}

		if ( ! values.plan_type ) {
			dispatch(
				showNotification( {
					message: __( 'Plan type is required.', 'storeengine' ),
					isShow: true,
					type: 'error',
				} )
			);

			return;
		}

		if ( ! [ 'free', 'pro', 'freemium' ].includes( values.plan_type ) ) {
			dispatch(
				showNotification( {
					message: __( 'Invalid plan type.', 'storeengine' ),
					isShow: true,
					type: 'error',
				} )
			);

			return;
		}

		if ( values.product_slug === '' ) {
			dispatch(
				showNotification( {
					message: __( 'Please, Select Product slug', 'storeengine' ),
					isShow: true,
					type: 'error',
				} )
			);
			return;
		}

		if ( 'pro' === values.plan_type && values.premium_slug === '' ) {
			dispatch(
				showNotification( {
					message: __( 'Please, Select Premium Slug', 'storeengine' ),
					isShow: true,
					type: 'error',
				} )
			);
			return;
		}

		if ( ! values.icon.id ) {
			dispatch(
				showNotification( {
					message: __(
						'Please select an icon for the product.',
						'storeengine'
					),
					isShow: true,
					type: 'error',
				} )
			);
			return;
		}

		actions.setSubmitting( true );

		//   here will be actions
		await dispatch( updateDeployment( { ID: item.id, formData: values } ) );

		dispatch(
			showNotification( {
				message: __(
					'Deployment settings successfully updated.',
					'storeengine'
				),
				isShow: true,
				type: 'success',
			} )
		);
		actions.setSubmitting( false );
		closeSettings();
	};

	return (
		<ReactModalFormik
			title={ sprintf(
				// translators: %s Product name.
				__( 'Deployments Settings: %s', 'storeengine' ),
				item?.product_name
			) }
			isOpen={ openSettingsModal }
			onRequestClose={ () => closeSettings() }
			size="small"
			submitButtonLabel={ __( 'Save', 'storeengine' ) }
			formik={ {
				enableReinitialize: true,
				initialValues: ( () => {
					const schema = { ...item };

					if ( ! schema.product_type ) {
						schema.product_type = 'wordpress-plugin';
					}
					if ( ! schema.plan_type ) {
						schema.plan_type = 'pro';
					}

					if (
						[ 'wordpress-plugin', 'wordpress-theme' ].includes(
							schema.plan_type
						)
					) {
						if (
							! schema.premium_slug &&
							'pro' === schema.plan_type
						) {
							schema.premium_slug = 'pro';
						}
					}

					return schema;
				} )(),
				onSubmit: onSubmitHandler,
			} }
		>
			<DeploymentSettingsModalFromInner />
		</ReactModalFormik>
	);
};

export default DeploymentSettings;
