import React from 'react';
import { __ } from '@wordpress/i18n';
import { Field, useFormikContext } from 'formik';
import Label from '@Components/Formik/Label';
import Select from 'react-select';
import Checkbox from '@Components/Formik/Checkbox';
// import Text from '@Components/Formik/Text';

import './styles.scss';

const tax_total_display_options = [
	{
		label: __( 'As a single total', 'storeengine' ),
		value: 'single',
	},
	{
		label: __( 'Itemized', 'storeengine' ),
		value: 'itemized',
	},
];
const tax_display_options = [
	{
		label: __( 'Including tax', 'storeengine' ),
		value: 'incl',
	},
	{
		label: __( 'Excluding tax', 'storeengine' ),
		value: 'excl',
	},
];
const tax_base_options = [
	{
		label: __( 'Customer shipping address', 'storeengine' ),
		value: 'shipping',
	},
	{
		label: __( 'Customer billing address', 'storeengine' ),
		value: 'billing',
	},
	{
		label: __( 'Shop base address', 'storeengine' ),
		value: 'base',
	},
];

const GlobalTax = () => {
	const { values, setFieldValue } = useFormikContext();

	return (
		<>
			<div
				id="settingsTaxes"
				className="storeengine-content-section--global-tax"
			>
				<h2 className="storeengine-heading">
					{ __( 'Tax Settings', 'storeengine' ) }
				</h2>
				<div
					className="storeengine-flex"
					style={ { marginBottom: '24px' } }
				>
					<Label
						title={ __( 'Prices entered with tax', 'storeengine' ) }
						tooltip={ __(
							'This option is important as it will affect how you input prices. Changing it will not update existing products.',
							'storeengine'
						) }
						isRequired={ true }
					/>
					<div className="storeengine-global-tax-radio">
						<label>
							<Field
								type="radio"
								name="prices_include_tax"
								onChange={ () =>
									setFieldValue( 'prices_include_tax', true )
								}
								value={ true }
							/>
							<span className="storeengine-title-light">
								{ __(
									'Yes, I will enter prices inclusive of tax',
									'storeengine'
								) }
							</span>
						</label>
						<label>
							<Field
								type="radio"
								name="prices_include_tax"
								onChange={ () =>
									setFieldValue( 'prices_include_tax', false )
								}
								value={ false }
							/>
							<span className="storeengine-title-light">
								{ __(
									'No, I will enter prices exclusive of tax',
									'storeengine'
								) }
							</span>
						</label>
					</div>
				</div>
				{ /*<div className="storeengine-tax_based_on" style={{marginBottom: '24px'}}>
				  <Label
				    htmlFor="tax_based_on"
				    title={__( 'Calculate tax based on', 'storeengine' )}
				    tooltip={__( 'This option determines which address is used to calculate tax.', 'storeengine' )}
				    isRequired={true}
				  />
				  <Select
				    id="tax_based_on"
				    name="tax_based_on"
				    className="storeengine-select"
				    classNamePrefix="storeengine-react-select"
				    placeholder={__( 'Calculate tax based on', 'storeengine' )}
				    value={values.tax_based_on ? tax_base_options.find( item => item.value === values.tax_based_on ) : null}
				    options={tax_base_options}
				    onChange={( option ) => setFieldValue( 'tax_based_on', option.value )}
				    isSearchable={false}
				  />
				</div>*/ }
				<div
					className="storeengine-flex"
					style={ { marginBottom: '24px' } }
				>
					<Label
						title={ __( 'Rounding', 'storeengine' ) }
						tooltip={ __(
							'This option will affect tax calculation in cart & checkout page.',
							'storeengine'
						) }
						isRequired={ true }
					/>
					<div className="storeengine-global-tax-radio">
						<label>
							<Field
								type="radio"
								name="tax_round_at_subtotal"
								onChange={ () =>
									setFieldValue(
										'tax_round_at_subtotal',
										false
									)
								}
								value={ false }
							/>
							<span className="storeengine-title-light">
								{ __(
									'Round tax individually (default)',
									'storeengine'
								) }
							</span>
						</label>
						<label>
							<Field
								type="radio"
								name="tax_round_at_subtotal"
								onChange={ () =>
									setFieldValue(
										'tax_round_at_subtotal',
										true
									)
								}
								value={ true }
							/>
							<span className="storeengine-title-light">
								{ __(
									'Round tax at total/subtotal level',
									'storeengine'
								) }
							</span>
						</label>
					</div>
				</div>
				{ /*<div className="storeengine-tax_display_shop" style={{marginBottom: '24px'}}>
				  <Label
				    htmlFor="tax_display_shop"
				    title={__( 'Display prices in the shop', 'storeengine' )}
				    isRequired={true}
				  />
				  <Select
				    id="tax_display_shop"
				    name="tax_display_shop"
				    className="storeengine-select"
				    classNamePrefix="storeengine-react-select"
				    placeholder={__( 'Display prices in the shop', 'storeengine' )}
				    value={values.tax_display_shop ? tax_display_options.find( item => item.value === values.tax_display_shop ) : null}
				    options={tax_display_options}
				    onChange={( option ) => setFieldValue( 'tax_display_shop', option.value )}
				    isSearchable={false}
				  />
				</div>*/ }
				<div className="storeengine-tax_display_cart storeengine-mb-4">
					<Label
						htmlFor="tax_display_cart"
						title={ __(
							'Display prices during cart and checkout',
							'storeengine'
						) }
						isRequired={ true }
					/>
					<Select
						id="tax_display_cart"
						name="tax_display_cart"
						className="storeengine-select"
						classNamePrefix="storeengine-react-select"
						placeholder={ __(
							'Display prices during cart and checkout',
							'storeengine'
						) }
						value={
							values.tax_display_cart
								? tax_display_options.find(
										( item ) =>
											item.value ===
											values.tax_display_cart
								  )
								: null
						}
						options={ tax_display_options }
						onChange={ ( option ) =>
							setFieldValue( 'tax_display_cart', option.value )
						}
						isSearchable={ false }
					/>
				</div>
				{ /*<Text
				  title={__( 'Price display suffix', 'storeengine' )}
				  placeholder={__( 'N/A', 'storeengine' )}
				  name="price_display_suffix"
				  tooltip={__( 'Define text to show after your product prices. This could be, for example, "inc. Vat" to explain your pricing. You can also have prices substituted here using one of the following: {price_including_tax}, {price_excluding_tax}.', 'storeengine' )}
				/>*/ }
				<div className="storeengine-tax_total_display">
					<Label
						htmlFor="tax_total_display"
						title={ __( 'Display tax totals', 'storeengine' ) }
						isRequired={ true }
					/>
					<Select
						id="tax_total_display"
						name="tax_total_display"
						className="storeengine-select"
						classNamePrefix="storeengine-react-select"
						placeholder={ __(
							'Display tax totals',
							'storeengine'
						) }
						value={
							values.tax_total_display
								? tax_total_display_options.find(
										( item ) =>
											item.value ===
											values.tax_total_display
								  )
								: null
						}
						options={ tax_total_display_options }
						onChange={ ( option ) =>
							setFieldValue( 'tax_total_display', option.value )
						}
						isSearchable={ false }
					/>
				</div>
			</div>
		</>
	);
};

export default GlobalTax;
