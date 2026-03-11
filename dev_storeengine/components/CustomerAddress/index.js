import React, { useEffect, useState } from 'react';
import { sprintf, __ } from '@wordpress/i18n';
import Button from '@Components/Button/index';
import { useFormikContext } from 'formik';
import OptionMenu from '@Components/OptionMenu';
import ReactModal from '@Components/Modal/ReactModal';
import Select from 'react-select';
import Text from '@Components/Formik/Text';
import AddressCard from './AddressCard';
import countries from '@Utils/countries';
import states from '@Utils/states';

import './styles.scss';

const CustomerAddress = ( { label, type } ) => {
	const [ isOpen, setIsIsOpen ] = useState( false );
	const [ statesData, setStatesData ] = useState( [] );
	const { values, setFieldValue } = useFormikContext();

	const address = values[ type + '_address' ] || {};
	const showMenu = address && ! isOpen;

	//const hasAddress = address && Object.values( address ).some( value => !!value );
	const hasAddress = address && ( address.address_1 || address.address_2 );

	useEffect( () => {
		setStatesData( states[ address.country ] || [] );
	}, [ address.country ] );

	return (
		<div className="storeengine-content-section">
			<div className="storeengine-content-section-heading">
				<h3 className="storeengine-content-section--title">
					{ label }
				</h3>
				{ showMenu && (
					<OptionMenu
						options={ [
							{
								type: 'button',
								label: __( 'Edit', 'storeengine' ),
								icon: (
									<span
										className="storeengine-icon storeengine-icon--edit"
										aria-hidden="true"
									/>
								),
								onClick: () => setIsIsOpen( true ),
							},
							{
								type: 'button',
								label: __( 'Delete', 'storeengine' ),
								icon: (
									<span
										className="storeengine-icon storeengine-icon--trash"
										aria-hidden="true"
									/>
								),
								onClick: () => {
									setFieldValue( type + '_address', {
										first_name: '',
										last_name: '',
										company: '',
										address_1: '',
										address_2: '',
										city: '',
										state: '',
										postcode: '',
										country: '',
										email: '',
										phone: '',
									} );
								},
							},
						] }
					/>
				) }
			</div>

			{ ! hasAddress && (
				<Button
					preset="transparent"
					icon={
						<span
							className="storeengine-icon storeengine-icon--add"
							aria-hidden="true"
						/>
					}
					label={ sprintf(
						// translators: %s: Label text.
						__( 'Add %s', 'storeengine' ),
						label
					) }
					onClick={ () => setIsIsOpen( true ) }
					size="sm"
					suffix="add-address"
				/>
			) }

			{ hasAddress && <AddressCard address={ address } type={ type } /> }

			<ReactModal
				title={ label }
				isOpen={ isOpen }
				isEnabledHeader={ true }
				onRequestClose={ () => setIsIsOpen( false ) }
				suffix={ type + '-address' }
				size="small"
			>
				<div className="storeengine-d-flex">
					<Text
						title={ __( 'First Name', 'storeengine' ) }
						name={ `${ type }_address.first_name` }
						placeholder={ __( 'First Name', 'storeengine' ) }
						isRequired={ true }
						autocomplete={ `${ type } given-name` }
					/>
					<Text
						title={ __( 'Last Name', 'storeengine' ) }
						name={ `${ type }_address.last_name` }
						placeholder={ __( 'Last Name', 'storeengine' ) }
						isRequired={ true }
						autocomplete={ `${ type } family-name` }
					/>
				</div>

				<div className="storeengine-d-flex">
					<Text
						title={ __( 'Email address', 'storeengine' ) }
						name={ `${ type }_address.email` }
						placeholder={ __( 'Email Address', 'storeengine' ) }
						isRequired={ 'billing' === type }
						autocomplete={ `${ type } email` }
					/>
					<Text
						title={ __( 'Phone', 'storeengine' ) }
						name={ `${ type }_address.phone` }
						type="tel"
						placeholder={ __(
							'Enter your phone number',
							'storeengine'
						) }
						autocomplete={ `${ type } tel` }
					/>
				</div>

				{ 'billing' === type && (
					<Text
						title={ __( 'Company name', 'storeengine' ) }
						name={ `${ type }_address.company` }
						autocomplete={ `${ type } organization` }
					/>
				) }

				<div className="storeengine-city-info">
					<div
						className={ `storeengine-form-group storeengine-width-full storeengine-mb-6` }
					>
						<div className="storeengine-title-subtitle storeengine-mb-2">
							<label
								htmlFor={ `${ type }_address.country` }
								className="storeengine-title"
							>
								{ __( 'Country / Region', 'storeengine' ) }
								<abbr
									className="storeengine-required"
									title={ __( 'Required', 'storeengine' ) }
								>
									*
								</abbr>
							</label>
						</div>
						<div className="form-body">
							<Select
								id={ `${ type }_address.country` }
								name={ `${ type }_address.country` }
								className="storeengine-select"
								classNamePrefix="storeengine-react-select"
								placeholder={ __(
									'Select country',
									'storeengine'
								) }
								menuPlacement="top"
								value={
									address?.country
										? countries?.filter(
												( item ) =>
													item.value ===
													address.country
										  )
										: {}
								}
								options={ countries }
								onChange={ ( option ) =>
									setFieldValue(
										`${ type }_address.country`,
										option.value
									)
								}
								autocomplete={ `${ type } country` }
							/>
						</div>
					</div>
				</div>

				<Text
					title={ __( 'Street address', 'storeengine' ) }
					name={ `${ type }_address.address_1` }
					placeholder={ 'House number and street name' }
					isRequired={ true }
					autocomplete={ `${ type } address-line1` }
				/>

				<Text
					title={ __(
						'Apartment, suite, unit, etc. (Optional)',
						'storeengine'
					) }
					name={ `${ type }_address.address_2` }
					placeholder={ __(
						'Apartment, suite, unit, etc. (optional)',
						'storeengine'
					) }
					autocomplete={ `${ type } address-line2` }
				/>

				<div className="storeengine-d-flex">
					<Text
						title={ __( 'Town/ City', 'storeengine' ) }
						name={ `${ type }_address.city` }
						placeholder={ __( 'Town / City', 'storeengine' ) }
						isRequired={ true }
						autocomplete={ `${ type } address-level2` }
					/>
					{ ! statesData ? (
						<Text
							title={ __( 'State / Province', 'storeengine' ) }
							name={ `${ type }_address.state` }
							placeholder="Enter State"
							isRequired={ true }
							autocomplete={ `${ type } address-level1` }
						/>
					) : (
						<div
							className={ `storeengine-form-group storeengine-width-full storeengine-mb-6` }
						>
							<div className="storeengine-title-subtitle storeengine-mb-2">
								<label
									htmlFor={ `${ type }_address.state` }
									className="storeengine-title"
								>
									{ __( 'State/Province', 'storeengine' ) }
									<abbr
										className="storeengine-required"
										title={ __(
											'Required',
											'storeengine'
										) }
									>
										*
									</abbr>
								</label>
							</div>
							<div className="form-body">
								<Select
									id={ `${ type }_address.state` }
									name={ `${ type }_address.state` }
									className="storeengine-select"
									classNamePrefix="storeengine-react-select"
									menuPlacement="top"
									placeholder={ __(
										'Select State',
										'storeengine'
									) }
									value={
										address?.state
											? statesData?.filter(
													( item ) =>
														item.value ===
														address.state
											  )
											: {}
									}
									options={ statesData }
									onChange={ ( option ) =>
										setFieldValue(
											`${ type }_address.state`,
											option.value
										)
									}
									autocomplete={ `${ type } address-level1` }
								/>
							</div>
						</div>
					) }
				</div>

				<Text
					title={ __( 'Postcode/ZIP', 'storeengine' ) }
					name={ `${ type }_address.postcode` }
					placeholder={ __( 'Postcode/ZIP', 'storeengine' ) }
					suffix={ `${ type }-address-zip` }
					autocomplete={ `${ type } postal-code` }
				/>

				<div className="storeengine-modal-footer-btn">
					<Button
						label={ __( 'cancel', 'storeengine' ) }
						onClick={ () => setIsIsOpen( false ) }
						preset="white"
						border="gray"
					/>
					<Button
						label={ __( 'Save', 'storeengine' ) }
						onClick={ () => setIsIsOpen( false ) }
					/>
				</div>
			</ReactModal>
		</div>
	);
};

export default CustomerAddress;
