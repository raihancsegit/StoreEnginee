import React, { useState } from 'react';
import Button from '@Components/Button';
import OptionMenu from '@Components/OptionMenu';
import { useFormikContext } from 'formik';
import { getSeGlobal, makeRequest2, plugin_root_url } from '@Utils/helper';
import { __ } from '@wordpress/i18n';
import IntegrationForm from './IntegrationForm';
import { useDispatch } from 'react-redux';
import { showNotification } from '@Redux/Slices/notificationSlice/notificationSlice';

import './styles.scss';
import ReactModal from '@Components/Modal/ReactModal';

const propTypes = {};

export default function Integration( { ID } ) {
	const { values, setFieldValue } = useFormikContext();
	const [ showPopup, setShowPopup ] = useState( false );
	const [ withBundle, setWithBundle ] = useState( false );
	const defaultImg = plugin_root_url + 'assets/images/place-holder.png';
	const [ openIntegrationForm, isOpenIntegrationForm ] = useState( false );
	const [ providedFields, setProviderFields ] = useState( false );
	const dispatch = useDispatch();

	/**
	 *
	 * @param {number} id
	 * @return {Promise<void>}
	 */
	const handleDelete = async ( id ) => {
		let params = { id };
		if ( withBundle ) {
			params = { ...params, with_course_bundle: withBundle };
		}

		try {
			await makeRequest2( 'delete_product_integration', { ...params } );
			const filteredIntegrations = values.integrations.filter(
				( integration ) => integration?.id !== id
			);
			setFieldValue( 'integrations', filteredIntegrations );
			dispatch(
				showNotification( {
					message: __( 'Item removed.', 'storeengine' ),
					isShow: true,
					type: 'success',
				} )
			);
		} catch ( error ) {
			dispatch(
				showNotification( {
					message: e.message,
					isShow: true,
					type: 'error',
				} )
			);
		} finally {
			setShowPopup( false );
		}
	};

	return (
		<React.Fragment>
			<div className="storeengine-content-section storeengine-content-section--integration">
				<h3 className="storeengine-heading">
					{ __( 'Integration', 'storeengine' ) }
				</h3>

				<div className="storeengine-product-editor-integrations">
					{ values?.integrations?.length > 0 &&
						values.integrations.map( ( integration, index ) => {
							const matchingIntegration = getSeGlobal(
								'integrations',
								[]
							).find( ( i ) => i.value === integration.provider );
							const filterPrice = values.prices.find(
								( p ) =>
									parseInt( p.id ) ===
									parseInt( integration.price_id )
							);

							const isSubscriptionForbidden =
								[
									'storeengine/tutor-booking',
									'storeengine/course-bundle',
								].includes( integration.provider ) &&
								'subscription' === filterPrice.price_type;

							return (
								<div
									key={ index }
									className="storeengine-d-flex storeengine-integrate-item-wrap"
								>
									<div className="storeengine-integrate-item">
										<img
											src={
												matchingIntegration?.icon ||
												defaultImg
											}
											alt={
												matchingIntegration?.label ||
												integration.provider
											}
											className="storeengine-integrate-item__logo"
										/>

										<div className="storeengine-title-subtitle">
											<span className="storeengine-label-highlight">
												{ matchingIntegration?.label ||
													integration.provider }
											</span>
											<span className="storeengine-title">
												{ integration.provider }
											</span>
											{ isSubscriptionForbidden && (
												<div className="storeengine-warning">
													<span className="storeengine-icon storeengine-icon--info-primary"></span>
													<span className="storeengine-warning--info">
														{ __(
															"Subscription pricing isn't supported for course bundles/tutor bookings.",
															'storeengine'
														) }
													</span>
												</div>
											) }
										</div>
									</div>

									<OptionMenu
										options={ [
											{
												type: 'button',
												label: __(
													'Remove',
													'storeengine'
												),
												icon: (
													<span
														className="storeengine-icon storeengine-icon--trash"
														aria-hidden={ true }
													/>
												),
												onClick: () => {
													if (
														integration.provider ===
														'storeengine/course-bundle'
													) {
														setWithBundle( true );
														setShowPopup( true );
														return;
													}

													return handleDelete(
														integration?.id
													);
												},
											},
										] }
									/>
									<ReactModal
										isOpen={ showPopup }
										title={ __( 'Confirm', 'storeengine' ) }
										onRequestClose={ () =>
											setShowPopup( false )
										}
										suffix="course"
										isEnabledHeader={ true }
										size="small"
										isEnabledResizer={ false }
									>
										<div className="storeengine-confrim-content storeengine-p-6 storeengine-flex-column storeengine-flex-gap-12 storeengine-flex-align-end storeengine-width-full">
											<div className="storeengine-flex storeengine-flex-gap-12 storeengine-flex-align-start storeengine-width-full">
												<input
													type="checkbox"
													checked={ withBundle }
													className="storeengine-input"
													onChange={ () =>
														setWithBundle(
															! withBundle
														)
													}
												/>
												{ __(
													'Please remove the Course Bundle item along with its integration.',
													'storeengine'
												) }
											</div>
											<Button
												label={ __(
													'Remove',
													'storeengine'
												) }
												onClick={ () =>
													handleDelete(
														integration?.id
													)
												}
											/>
										</div>
									</ReactModal>
								</div>
							);
						} ) }

					{ ID ? (
						openIntegrationForm ? (
							<IntegrationForm
								isOpenIntegrationForm={ isOpenIntegrationForm }
							/>
						) : (
							<Button
								type="button"
								onClick={ () => isOpenIntegrationForm( true ) }
								preset="white"
								border="gray"
								icon={
									<span
										className="storeengine-icon storeengine-icon--add"
										aria-hidden={ true }
									/>
								}
								label={
									values?.integrations?.length > 0
										? __(
												'Add another Integration',
												'storeengine'
										  )
										: __( 'Add Integration', 'storeengine' )
								}
								suffix="add-integrations"
							/>
						)
					) : (
						<div className="storeengine-warning">
							<span
								className="storeengine-icon storeengine-icon--info-primary"
								aria-hidden={ true }
							/>
							<span className="storeengine-warning--info">
								{ __(
									'Please create the product first to add integrations.',
									'storeengine'
								) }
							</span>
						</div>
					) }
				</div>
			</div>
		</React.Fragment>
	);
}

Integration.propTypes = propTypes;
