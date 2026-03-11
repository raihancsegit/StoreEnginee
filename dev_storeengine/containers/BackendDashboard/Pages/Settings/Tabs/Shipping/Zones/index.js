import { useState, useEffect } from 'react';
import Button from '@Components/Button';
import { __ } from '@wordpress/i18n';
import OptionMenu from '@Components/OptionMenu';
import Methods from '../Methods';
import { useDispatch } from 'react-redux';
import { deleteShippingZone } from '@Redux/Slices/settingsSlice/ShippingActions';
import EditZone from './EditZone';
import { API, namespace } from '@Utils/helper';

const Zones = ( { shippingZones } ) => {
	const dispatch = useDispatch();
	const [ editZone, setEditZone ] = useState( {
		isEditing: false,
		formData: null,
	} );
	const [ zoneData, setZoneData ] = useState( [] );

	useEffect( () => {
		( async () => {
			const { data } = await API.get( namespace + 'shipping/regions' );
			setZoneData( data );
		} )();
	}, [] );

	return (
		<div className="storeengine-shipping-profile-zones storeengine-flex-column storeengine-width-full">
			{ shippingZones?.length > 0 ? (
				<>
					{ shippingZones?.map( ( zone, zoneIndex ) => {
						const isFormOpen =
							editZone.isEditing &&
							editZone.formData &&
							parseInt( editZone.formData.zone_id ) ===
								parseInt( zone.zone_id );
						return (
							<React.Fragment key={ zoneIndex }>
								{ isFormOpen ? (
									<EditZone
										formData={ editZone.formData }
										setEditZone={ setEditZone }
										zoneData={ zoneData }
									/>
								) : (
									<div className="storeengine-shipping-profile-zone storeengine-flex-column storeengine-flex-gap-16">
										<div className="storeengine-shipping-profile-zone__header storeengine-flex storeengine-flex-justify-between storeengine-width-full">
											<div className="storeengine-shipping-profile-zone__header--left-section">
												<span
													className="storeengine-shipping-profile-zone__header--title"
													style={ {
														display: 'flex',
														width: '100%',
													} }
												>
													<span
														className="storeengine-title-subtitle"
														style={ {
															flexDirection:
																'row',
															alignItems:
																'center',
															gap: '8px',
															paddingRight: '2px',
														} }
													>
														<span
															className="storeengine-title"
															style={ {
																fontSize:
																	'16px',
																flexGrow: 1,
																flexShrink: 0,
															} }
														>
															{ zone?.zone_name }
														</span>
														<span
															className="separator separator--dot"
															style={ {
																background:
																	'#101828',
																width: '5px',
																height: '5px',
																borderRadius:
																	'50%',
																flexGrow: 0,
																flexShrink: 0,
															} }
														></span>
														<span
															className="storeengine-sub-title"
															style={ {
																color: 'var(--storeengine-gray-color)',
																marginBottom:
																	'-1px',
															} }
														>
															{
																zone?.formatted_zone_location
															}
														</span>
													</span>
												</span>
											</div>
											<div className="storeengine-shipping-profile-zone__header--right-section">
												<OptionMenu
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
																setEditZone( {
																	isEditing: true,
																	formData:
																		zone,
																} ),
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
															onClick: () =>
																dispatch(
																	deleteShippingZone(
																		zone.zone_id
																	)
																),
														},
													] }
												/>
											</div>
										</div>
										<div className="storeengine-shipping-profile-zone__body">
											<Methods zone={ zone } />
										</div>
									</div>
								) }
							</React.Fragment>
						);
					} ) }
				</>
			) : (
				<>
					{ ! editZone.isEditing && (
						<div className="storeengine-shipping-message__after">
							<p className="storeengine-title-subtitle">
								<span className="storeengine-shipping-message__title">
									{ __( 'Shipping.', 'storeengine' ) }
								</span>
								<span className="storeengine-shipping-message__subtitle">
									{ __(
										'Manage where you ship and how much you charge.',
										'storeengine'
									) }
								</span>
							</p>
						</div>
					) }
				</>
			) }
			{ ! editZone.isEditing && ! editZone.formData && (
				<div
					className={ `storeengine-shipping-add-btns__${
						shippingZones?.length > 0
							? 'add-another-zone'
							: 'add-new-zone'
					}` }
				>
					<Button
						label={ `${
							shippingZones?.length > 0
								? __(
										'Add Another Shipping Zone',
										'storeengine'
								  )
								: __( 'Add Shipping Zone', 'storeengine' )
						}` }
						suffix={
							shippingZones?.length > 0
								? 'add-another-zone'
								: 'add-new-zone'
						}
						icon={
							<span className="storeengine-icon storeengine-icon--add" />
						}
						onClick={ () => {
							setEditZone( {
								isEditing: true,
								formData: null,
							} );
						} }
					/>
				</div>
			) }
			{ editZone.isEditing && ! editZone.formData && (
				<EditZone
					formData={ null }
					setEditZone={ setEditZone }
					zoneData={ zoneData }
				/>
			) }
		</div>
	);
};

export default Zones;
