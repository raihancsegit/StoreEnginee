import React, { useState } from 'react';
import OptionMenu from '@Components/OptionMenu';
import Button from '@Components/Button';
import { __ } from '@wordpress/i18n';
import Currency from '@Components/Currency';
import EditMethod from './EditMethod';
import { deleteShippingMethod } from '@Redux/Slices/settingsSlice/ShippingActions';
import { useDispatch } from 'react-redux';
import ExternalSubmitter from './ExternalSubmitter';

const Methods = ( { zone, enableAddOption = false, fieldHander } ) => {
	const dispatch = useDispatch();
	const [ deleteLoading, setDeleteLoading ] = useState( false );
	const [ editMethod, setEditMethod ] = useState( {
		isEditing: false,
		formData: null,
	} );
	const hasZoneId = zone.hasOwnProperty( 'zone_id' );
	const isFormEmpty = ! editMethod.formData;
	const isEditing = editMethod.isEditing;
	const showAddButton = isFormEmpty && hasZoneId && ! isEditing;

	return (
		<>
			<div
				className={ `storeengine-shipping-profile-zone-method ${
					enableAddOption && 'storeengine-mb-6'
				}` }
			>
				{ zone.shipping_methods.length > 0 && (
					<>
						{ zone.shipping_methods.map(
							( method, methodIndex ) => {
								return (
									<React.Fragment key={ methodIndex }>
										{ editMethod.isEditing &&
										parseInt(
											editMethod.formData?.instance_id
										) ===
											parseInt( method?.instance_id ) ? (
											<EditMethod
												formData={ editMethod.formData }
												setEditMethod={ setEditMethod }
												zone={ zone }
											/>
										) : (
											<div
												className={ `storeengine-shipping-zone-method storeengine-flex storeengine-flex-justify-between storeengine-flex-align-center` }
											>
												<div className="storeengine-shipping-zone-method--row-item">
													{ method?.name }
												</div>
												<div className="storeengine-shipping-zone-method--row-item">
													{
														method?.method_description
													}
												</div>
												<div className="storeengine-shipping-zone-method--row-item">
													{ ' ' }
													<Currency
														value={ method?.cost }
													/>
												</div>
												<div className="storeengine-shipping-zone-method--row-item storeengine-flex storeengine-flex-gap-12 storeengine-flex-align-start">
													<ExternalSubmitter
														data={ method }
														zone={ zone }
													/>
													<OptionMenu
														isLoading={
															parseInt(
																deleteLoading
															) ===
															parseInt(
																method.instance_id
															)
														}
														options={ [
															{
																type: 'button',
																label: (
																	<span>
																		{ __(
																			'Edit',
																			'storeengine'
																		) }
																	</span>
																),
																icon: (
																	<span
																		className="storeengine-icon storeengine-icon--edit"
																		aria-hidden={
																			true
																		}
																	/>
																),
																onClick: () =>
																	setEditMethod(
																		{
																			isEditing: true,
																			formData:
																				method,
																		}
																	),
															},
															{
																type: 'button',
																suffix: 'trash',
																label: (
																	<span>
																		{ __(
																			'Delete',
																			'storeengine'
																		) }
																	</span>
																),
																icon: (
																	<span
																		className="storeengine-icon storeengine-icon--trash"
																		aria-hidden={
																			true
																		}
																	/>
																),
																isLoading:
																	deleteLoading,
																onClick:
																	async () => {
																		setDeleteLoading(
																			method.instance_id
																		);
																		await dispatch(
																			deleteShippingMethod(
																				{
																					method_id:
																						method.method_id,
																					instance_id:
																						method.instance_id,
																					zone,
																				}
																			)
																		);
																		if (
																			enableAddOption
																		) {
																			fieldHander(
																				'shipping_methods',
																				zone.shipping_methods.filter(
																					(
																						item
																					) =>
																						parseInt(
																							item.instance_id
																						) !==
																						parseInt(
																							method.instance_id
																						)
																				)
																			);
																		}
																		setDeleteLoading(
																			false
																		);
																	},
															},
														] }
													/>
												</div>
											</div>
										) }
									</React.Fragment>
								);
							}
						) }
					</>
				) }
			</div>

			{ showAddButton && (
				<React.Fragment>
					<div className="storeengine-shipping-add-btns__add-method">
						<Button
							label={ `${
								zone.shipping_methods.length > 0
									? __( 'Add Another Method', 'storeengine' )
									: __( 'Add Method', 'storeengine' )
							}` }
							preset="transparent"
							suffix="add-new-method"
							icon={
								<span className="storeengine-icon storeengine-icon--add" />
							}
							onClick={ () => {
								setEditMethod( {
									isEditing: true,
									formData: null,
								} );
							} }
						/>
					</div>
					{ zone.shipping_methods.length === 0 && (
						<span className="storeengine-shipping-message__subtitle">
							{ __(
								'Shipping method not added. Set one to continue.',
								'storeengine'
							) }
						</span>
					) }
				</React.Fragment>
			) }

			{ editMethod.isEditing && ! editMethod.formData && (
				<EditMethod
					formData={ null }
					setEditMethod={ setEditMethod }
					zone={ zone }
					fieldHander={ fieldHander }
				/>
			) }
		</>
	);
};

export default Methods;
