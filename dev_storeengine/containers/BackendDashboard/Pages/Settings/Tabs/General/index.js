import React, { useEffect, useState } from 'react';
import { decodeEntities } from '@wordpress/html-entities';
import { __ } from '@wordpress/i18n';
import Text from '@Components/Formik/Text';
import Label from '@Components/Formik/Label';
import Number from '@Components/Formik/Number';
import { useFormikContext } from 'formik';
import Select from 'react-select';
import { currencies } from '@Utils/helper';
import countries from '@Utils/countries';
import states from '@Utils/states';
import LoginPages from './LoginPages';
import StoreEngineSeparator from '@Components/StoreEngineSeparator';

import './styles.scss';

const currencyPositions = [
	{
		value: 'left',
		label: __( 'Left', 'storeengine' ),
	},
	{
		value: 'right',
		label: __( 'Right', 'storeengine' ),
	},
	{
		value: 'left_space',
		label: __( 'Left With Space', 'storeengine' ),
	},
	{
		value: 'right_space',
		label: __( 'Right With Space', 'storeengine' ),
	},
];

const General = () => {
	const { values, setFieldValue } = useFormikContext();
	const { store_country } = values;
	const [ statesData, setStatesData ] = useState( [] );

	useEffect( () => {
		setStatesData( states[ store_country ] || [] );
	}, [ store_country ] );

	const currencyArray = currencies.map( ( currency ) => ( {
		value: currency.code,
		label: decodeEntities(
			`${ currency.name } (${ currency.symbol }) — ${ currency.code }`
		),
	} ) );

	return (
		<div id="settingsGeneral" className="storeengine-tab-content--general">
			<div className="storeengine-content-section">
				<div className="storeengine-tab-content--section">
					<h2 className="storeengine-heading">
						{ __( 'General', 'storeengine' ) }
					</h2>

					<div className="storeengine-d-flex storeengine-flex-gap-16">
						<Text
							title={ __( 'Store Name', 'storeengine' ) }
							placeholder="T-shirt store"
							name="store_name"
							readOnly={ false }
							prefix="store-name"
						/>
						<Text
							title={ __( 'Store email', 'storeengine' ) }
							placeholder="john@gmail.com"
							name="store_email"
							readOnly={ false }
							prefix="store-email"
						/>
					</div>

					<StoreEngineSeparator isBottom={ true } />

					<LoginPages />
				</div>
			</div>

			<div className="storeengine-content-section storeengine-pb-0 storeengine-tab-content--currency-options">
				<h2 className="storeengine-heading">
					{ __( 'Currency Options', 'storeengine' ) }
				</h2>
				<div className="storeengine-currency">
					<div className="storeengine-column-items">
						<h2 className="storeengine-title">
							{ __( 'Currency', 'storeengine' ) }
						</h2>
						<Select
							id="store_currency"
							name={ 'store_currency' }
							className="storeengine-select storeengine-mb-6"
							classNamePrefix="storeengine-react-select"
							placeholder={ __(
								'Select currency',
								'storeengine'
							) }
							isSearchable={ true }
							value={
								values.store_currency
									? currencyArray?.find(
											( item ) =>
												item.value ===
												values.store_currency
									  )
									: {}
							}
							options={ currencyArray }
							onChange={ ( option ) =>
								setFieldValue( 'store_currency', option?.value )
							}
							menuPlacement={ 'auto' }
						/>
					</div>
					<div className="storeengine-column-items">
						<h2 className="storeengine-title">
							{ __( 'Currency Position', 'storeengine' ) }
						</h2>
						<Select
							title={ __( 'Currency Position', 'storeengine' ) }
							placeholder={ __(
								'Select currency position',
								'storeengine'
							) }
							name="store_currency_position"
							options={ currencyPositions }
							value={ currencyPositions.find(
								( option ) =>
									option.value ===
									values.store_currency_position
							) }
							onChange={ ( option ) =>
								setFieldValue(
									'store_currency_position',
									option.value
								)
							}
							isSearchable={ false }
							className="storeengine-select storeengine-select--currency storeengine-mb-6"
							classNamePrefix="storeengine-react-select"
							menuPlacement={ 'auto' }
						/>
					</div>
				</div>
				<div className="storeengine-currency-details">
					<Text
						title={ __( 'Thousand Separator', 'storeengine' ) }
						placeholder=","
						name="store_currency_thousand_separator"
						readOnly={ false }
					/>
					<Text
						title={ __( 'Decimal Separator', 'storeengine' ) }
						placeholder="."
						name="store_currency_decimal_separator"
						readOnly={ false }
					/>
					<Number
						title={ __( 'Number Of Decimal', 'storeengine' ) }
						placeholder="2"
						name="store_currency_decimal_limit"
						readOnly={ false }
					/>
				</div>
			</div>

			<div className="storeengine-content-section storeengine-tab-content--store-address">
				<h2 className="storeengine-heading">
					{ __( 'Store Address', 'storeengine' ) }
				</h2>
				<div className="storeengine-tab-content--store-address-wrap">
					<div
						className={ `storeengine-form-group storeengine-mb-6` }
					>
						<Label
							title={ __( 'Country', 'storeengine' ) }
							isRequired={ true }
						/>
						<Select
							id="store_country"
							name="store_country"
							className="storeengine-select storeengine-mt-2"
							classNamePrefix="storeengine-react-select"
							placeholder={ __(
								'Select country',
								'storeengine'
							) }
							value={
								store_country
									? countries?.filter(
											( item ) =>
												item.value === store_country
									  )
									: {}
							}
							options={ countries }
							onChange={ ( option ) =>
								setFieldValue( 'store_country', option.value )
							}
							menuPlacement={ 'auto' }
						/>
					</div>
					<div className="storeengine-d-flex storeengine-flex-gap-16">
						<Text
							title={ __( 'City', 'storeengine' ) }
							name={ 'store_city' }
							placeholder={ __( 'Enter City', 'storeengine' ) }
							isRequired={ true }
						/>
						{ ! statesData.length ? (
							<Text
								title={ __( 'State/Province', 'storeengine' ) }
								name="store_country.state"
								placeholder={ __(
									'Enter State/Province',
									'storeengine'
								) }
								isRequired={ true }
							/>
						) : (
							<div
								className={ `storeengine-width-full storeengine-mb-6` }
							>
								<Label
									title={ __(
										'State/Province',
										'storeengine'
									) }
									isRequired={ true }
								/>
								<Select
									id="store_state"
									name={ 'store_state' }
									className="storeengine-select"
									classNamePrefix="storeengine-react-select"
									placeholder={ __(
										'Select State',
										'storeengine'
									) }
									value={
										values.store_state
											? statesData.filter(
													( item ) =>
														item.value ===
														values.store_state
											  )
											: {}
									}
									options={ statesData }
									onChange={ ( option ) =>
										setFieldValue(
											'store_state',
											option.value
										)
									}
									menuPlacement={ 'auto' }
								/>
							</div>
						) }
					</div>
					<Text
						title={ __(
							'Address (Area and Street)',
							'storeengine'
						) }
						prefix="store-name"
						placeholder="8020 Sheridan Blvd"
						name="store_address_1"
						readOnly={ false }
					/>
					<Text
						title={ __( 'Address 2 (If any)', 'storeengine' ) }
						prefix="store-name"
						placeholder="8020 Sheridan Blvd"
						name="store_address_2"
						readOnly={ false }
					/>
					<Text
						title={ __( 'Postcode', 'storeengine' ) }
						name="store_postcode"
						placeholder="1234"
						suffix="shipping-address-zip"
					/>
				</div>
			</div>
		</div>
	);
};

export default General;
