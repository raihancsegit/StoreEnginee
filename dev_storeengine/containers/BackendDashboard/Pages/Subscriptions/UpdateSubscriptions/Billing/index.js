import React, { useEffect, useState } from 'react';
import { __ } from '@wordpress/i18n';
import ReactModal from '@Components/Modal/ReactModal';
import Text from '@Components/Formik/Text';
import Button from '@Components/Button';
import Select from 'react-select';
import OptionMenu from '@Components/OptionMenu';
import { useFormikContext } from 'formik';
import {
	countryData,
	makeRequest,
	objectToArraySelectData,
} from '@Utils/helper';

import './styles.scss';

const Billing = () => {
	const { values, setFieldValue } = useFormikContext();
	const { billing_address } = values;
	const [ openShippingDetails, setOpenShippingDetails ] = useState( false );
	const [ dataFetchingStatus, setDataFetchingStatus ] = useState( false );
	const [ statesData, setStatesData ] = useState( [] );

	const countryName =
		countryData.find( ( item ) => item.value === billing_address?.country )
			?.label || '';

	useEffect( () => {
		if ( billing_address?.country ) {
			setDataFetchingStatus( true );
			makeRequest( 'get_states', {
				cc: billing_address?.country,
			} ).then( ( res ) => {
				if ( res?.data?.success ) {
					const stateData = res.data.data.states
						? objectToArraySelectData( res.data.data.states )
						: res.data.data.states;
					setStatesData( stateData );
					setDataFetchingStatus( false );
				}
			} );
		}
	}, [ billing_address?.country ] );

	const handleShippingSubmit = () => {
		setOpenShippingDetails( false );
	};

	const handleEditAction = () => {
		setOpenShippingDetails( true );
	};

	let currentState = '';
	if ( statesData && billing_address?.state ) {
		currentState = statesData?.find(
			( item ) => item.value === billing_address?.state
		);
		currentState = currentState
			? currentState.label
			: billing_address?.state;
	} else {
		currentState = billing_address?.state;
	}

	return (
		<div className="storeengine-content-section">
			{ values?.billing_address?.email !== '' ? (
				<div className="storeengine-content-section__billing-header">
					<span className="storeengine-heading">
						{ __( 'Billing Address', 'storeengine' ) }
					</span>

					{ /* <OptionMenu
						options={ [
							{
								type: 'button',
								label: __( 'Edit', 'storeengine' ),
								onClick: () => {
									handleEditAction();
								},
							},
						] }
					/> */ }
				</div>
			) : (
				<h3 className="storeengine-heading">
					{ __( 'Billing Address', 'storeengine' ) }
				</h3>
			) }

			<div className="storeengine-content-section__shipping">
				{ billing_address?.email !== '' ? (
					<div>
						<h5>
							{ billing_address?.first_name }{ ' ' }
							{ billing_address?.last_name }
						</h5>
						<p>
							<a href={ `mailto:${ billing_address?.email }` }>
								{ billing_address?.email }
							</a>
						</p>
						<p>
							<a href={ `tel:${ billing_address?.phone }` }>
								{ billing_address?.phone }
							</a>
						</p>
						<p>{ billing_address?.address_1 }</p>
						<p>
							{ billing_address?.city }, { currentState }
						</p>
						<p>{ billing_address?.postcode }</p>
						<h5>{ countryName }</h5>
					</div>
				) : (
					<Button
						label={ __( 'Add Billing Address', 'storeengine' ) }
						icon={
							<span className="storeengine-icon storeengine-icon--add" />
						}
						preset="transparent"
						onClick={ () => setOpenShippingDetails( true ) }
						suffix="add-shipping-address"
					/>
				) }

				<ReactModal
					title={ __( 'Edit Billing Address', 'storeengine' ) }
					isOpen={ openShippingDetails }
					isEnabledHeader={ true }
					onRequestClose={ () => setOpenShippingDetails( false ) }
					suffix="order-billing-address"
					size="small"
				>
					<div className="storeengine-d-flex storeengine-flex-gap-16">
						<Text
							title={ __( 'First Name', 'storeengine' ) }
							name={ 'billing_address.first_name' }
							placeholder={ __( 'Zohn', 'storeengine' ) }
							isRequired={ true }
						/>
						<Text
							title={ __( 'Last Name', 'storeengine' ) }
							name={ 'billing_address.last_name' }
							placeholder={ __( 'Zohn', 'storeengine' ) }
							isRequired={ true }
						/>
					</div>
					<div
						className={ `storeengine-form-group storeengine-width-full storeengine-mb-6` }
					>
						<div className="storeengine-title-subtitle storeengine-mb-2">
							<label
								htmlFor={ 'billing_address.country' }
								className="storeengine-title"
							>
								{ __( 'Country', 'storeengine' ) }
							</label>
						</div>
						<div className="form-body">
							<Select
								id="billing_address.country"
								name={ 'billing_address.country' }
								className="storeengine-select"
								classNamePrefix="storeengine-react-select"
								placeholder={ __(
									'Select Country',
									'storeengine'
								) }
								value={
									billing_address?.country
										? countryData?.find(
												( item ) =>
													item.value ===
													billing_address?.country
										  )
										: {}
								}
								options={ countryData }
								onChange={ ( option ) =>
									setFieldValue(
										'billing_address.country',
										option.value
									)
								}
							/>
						</div>
					</div>
					<Text
						title={ __( 'Address', 'storeengine' ) }
						name={ 'billing_address.address_1' }
						placeholder={ __( 'Steve hunt road', 'storeengine' ) }
						isRequired={ true }
					/>
					<div className="storeengine-d-flex storeengine-flex-gap-16">
						<Text
							title={ __( 'Email Address', 'storeengine' ) }
							name={ 'billing_address.email' }
							placeholder={ __(
								'zohn@gmail.com',
								'storeengine'
							) }
							isRequired={ true }
						/>
						<Text
							title={ __( 'Phone', 'storeengine' ) }
							name={ 'billing_address.phone' }
							placeholder={ __( '+880', 'storeengine' ) }
						/>
					</div>

					<div className="storeengine-d-flex storeengine-flex-gap-16">
						<Text
							title={ __( 'City', 'storeengine' ) }
							name={ 'billing_address.city' }
							placeholder={ __( 'New York', 'storeengine' ) }
							isRequired={ true }
						/>
						{ ! statesData ? (
							<Text
								title={ __( 'State/Province', 'storeengine' ) }
								name="billing_address.state"
								placeholder={ __(
									'Enter State/Province',
									'storeengine'
								) }
								isRequired={ true }
							/>
						) : (
							<div
								className={ `storeengine-form-group storeengine-width-full storeengine-mb-6` }
							>
								<div className="storeengine-title-subtitle storeengine-mb-2">
									<label
										htmlFor={ 'billing_address.state' }
										className="storeengine-title"
									>
										{ __(
											'State/Province',
											'storeengine'
										) }
									</label>
								</div>
								<div className="form-body">
									<Select
										id="billing_address.state"
										name={ 'billing_address.state' }
										className="storeengine-select"
										classNamePrefix="storeengine-react-select"
										placeholder={ __(
											'Select State',
											'storeengine'
										) }
										value={
											billing_address?.state
												? statesData?.find(
														( item ) =>
															item.value ===
															billing_address?.state
												  )
												: {}
										}
										options={ statesData }
										isLoading={ dataFetchingStatus }
										onChange={ ( option ) =>
											setFieldValue(
												'billing_address.state',
												option.value
											)
										}
									/>
								</div>
							</div>
						) }
					</div>
					<Text
						title={ __( 'Postcode/Zip', 'storeengine' ) }
						name={ 'billing_address.postcode' }
						placeholder={ __( '1234', 'storeengine' ) }
					/>
					<div className="storeengine-react-modal__footer">
						<Button
							type="button"
							onClick={ () => setOpenShippingDetails( false ) }
							preset="border-blue"
							label={ __( 'Cancel', 'storeengine' ) }
						/>
						<Button
							type="submit"
							label={ __( 'Submit', 'storeengine' ) }
							onClick={ () => handleShippingSubmit() }
						/>
					</div>
				</ReactModal>
			</div>
		</div>
	);
};

export default Billing;
