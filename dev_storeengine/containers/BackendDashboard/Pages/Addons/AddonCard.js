import React from 'react';
import { Field, useFormikContext } from 'formik';
import { is_pro } from '@Utils/helper';
import Button from '@Components/Button';
import { Link } from 'react-router-dom';
import SwitchControl from '@Components/Formik/Checkbox/SwitchControl';
import Tooltip from '@Components/Tooltip';
import { __, sprintf } from '@wordpress/i18n';
import { useDispatch } from 'react-redux';
import { showNotification } from '@Redux/Slices/notificationSlice/notificationSlice';
import { saveAddon } from '@Redux/Slices/addonSlice/addonSlice';
import { fetchAdminMenuItems } from '@Redux/Slices/menuSlice/menuSlice';
import { fetchSettings } from '@Redux/Slices/settingsSlice/settingsSlice';
import { getStoreEnginePages } from '@Redux/Slices/toolsSlice/toolsSlice';

const AddonCard = ( { item, index, value, setFieldValue } ) => {
	const dispatch = useDispatch();
	const { values } = useFormikContext();

	const onChangeHandler = async () => {
		const status = ! value;
		try {
			const payload = {
				addon_name: item.label,
				addon_slug: item.name,
				status,
				required_plugin: item.required_plugin,
			};
			const { payload: response } = await dispatch(
				saveAddon( payload )
			);
			if ( response ) {
				setFieldValue( item.name, status );
				const statusMessage = response[ item.name ]
					? __( 'Activated', 'storeengine' )
					: __( 'Deactivate', 'storeengine' );
				dispatch(
					showNotification( {
						message: sprintf(
							// translators: %1$s: AddonName, %2$s: AddonStatus
							__( '%1$s successfully %2$s', 'storeengine' ),
							item.label,
							statusMessage
						),
						isShow: true,
						type: 'success',
					} )
				);

				await dispatch( fetchSettings() );
				await dispatch( fetchAdminMenuItems() );
				await dispatch( getStoreEnginePages() );
			}
		} catch ( e ) {
			setFieldValue( item.name, false );
			dispatch(
				showNotification( { message: e, isShow: true, type: 'error' } )
			);
		}
	};

	const isShowProTag = ! is_pro && item.is_pro;
	const btnStyles = {
		transition: 'none',
		'--effect-color': 'transparent',
		'--text-color': '#fff',
		'--bg-color': 'transparent',
	};

	return (
		<>
			<div
				className={ `storeengine-dashboard-addon-card storeengine-dashboard-addon-card--${ index }` }
			>
				<div className="storeengine-dashboard-addon-card-top">
					{ undefined !== item.svgIcon ? (
						<img
							src={ item.svgIcon }
							alt={ item.label }
							className="storeengine-addon-card-svg-icon"
							style={ { borderColor: item?.color } }
						/>
					) : 'string' === typeof item.icon ? (
						<span
							className="storeengine-dashboard-addon-card__icon"
							style={ { color: item?.color } }
						>
							<span
								className={ `storeengine-icon storeengine-icon--${ item.icon }` }
								aria-hidden={ true }
							/>
						</span>
					) : (
						<span
							className="storeengine-dashboard-addon-card__icon"
							style={ { color: item?.color } }
						>
							{ item.icon }
						</span>
					) }
					<span className="storeengine-dashboard-addon-card__heading">
						{ item.label }
					</span>
					<span className="storeengine-dashboard-addon-card__details">
						{ item.details }
					</span>
					{ isShowProTag ? (
						<span className="storeengine-dashboard-addon-card__pro">
							<span className="storeengine-pro-badge">
								{ __( 'PRO', 'storeengine' ) }
							</span>
						</span>
					) : (
						<>
							{ ! isShowProTag &&
								values[ item.name ] &&
								item.url !== false && (
									<Link to={ item.url }>
										<Button
											ariaLabel={ sprintf(
												// translators: %s. Addon name.
												__(
													'Goto “%s” Settings',
													'storeengine'
												),
												item.label
											) }
											icon={
												<span
													className="storeengine-icon storeengine-icon--setting"
													aria-hidden={ true }
												/>
											}
											className="storeengine-btn-settings"
										/>
									</Link>
								) }
						</>
					) }

					{ item.docsUrl && (
						<Button
							label={ __( 'How it works', 'storeengine' ) }
							type="link"
							link={ item.docsUrl }
							target="blank"
							className="storeengine-dashboard-addon-card__docs"
							iconPosition="right"
							icon={
								<span
									className="storeengine-icon storeengine-icon--question"
									aria-hidden={ true }
								/>
							}
						/>
					) }
					<div className="storeengine-dashboard-addon-card-bottom">
						<div className="storeengine-dashboard-addon-card-bottom--left">
							<div className="academy-dashboard-addon-footer--left">
								<span>
									{ ! item.required_plugin
										? __(
												'No extra plugin required',
												'storeengine'
										  )
										: __(
												'Required plugins',
												'storeengine'
										  ) }
								</span>
								{ item.required_plugin.length && (
									<Tooltip>
										<span className="storeengine-flex storeengine-flex-column storeengine-flex-gap-2">
											{ item.required_plugin.map(
												( plugin, key ) => (
													<a
														className={
															'storeengine-btn storeengine-btn--xs'
														}
														style={ btnStyles }
														href={ plugin.link }
														rel={
															'noopener noreferrer'
														}
														target={ '_blank' }
														key={ key }
													>
														{ plugin.plugin_name }
													</a>
												)
											) }
										</span>
									</Tooltip>
								) }
							</div>
						</div>
						{ ! isShowProTag && (
							<Field
								type="checkbox"
								name={ `${ item.name }` }
								onChange={ onChangeHandler }
								component={ SwitchControl }
							/>
						) }
					</div>
				</div>
			</div>
		</>
	);
};

export default AddonCard;
