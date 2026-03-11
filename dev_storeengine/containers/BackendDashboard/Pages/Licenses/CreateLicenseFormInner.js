import React, { useEffect, useState } from 'react';
import { __ } from '@wordpress/i18n';
import { useFormikContext, FieldArray } from 'formik';
import Text from '@Components/Formik/Text';
import Label from '@Components/Formik/Label';
import Select from 'react-select';
import AsyncSelect from 'react-select/async';
import Checkbox from '@Components/Formik/Checkbox';
import CustomersSelect from '@Components/CustomersSelect';
import Button from '@Components/Button';
import { useDispatch } from 'react-redux';
import {
	fetchCustomerOptions,
	fetchProductOptions,
	licenseStatuses,
} from './helper';

const CreateLicenseFormInner = () => {
	const { values, setFieldValue } = useFormikContext();
	const [ defaultCustomerOptions, setDefaultCustomerOptions ] = useState(
		[]
	);
	const [ productsDefaultOptions, setProductsDefaultOptions ] = useState(
		[]
	);
	const [ loading, setLoading ] = useState( false );
	const dispatch = useDispatch();

	// useEffect(() => {
	// 	const loadDefaultCustomers = async () => {
	// 		setLoading(true);
	// 		const customers = await fetchCustomerOptions(dispatch, '', values.customer_id);
	// 		setDefaultCustomerOptions(customers);
	// 		setLoading(false);
	// 	};
	// 	loadDefaultCustomers();
	// }, [dispatch,  values.customer_id]);
	// console.log(defaultCustomerOptions);

	useEffect( () => {
		const loadDefaultProducts = async () => {
			setLoading( true );
			const products = await fetchProductOptions( dispatch );
			setProductsDefaultOptions( products );
			setLoading( false );
		};
		loadDefaultProducts();
	}, [ dispatch ] );

	// const loadCustomerOptions = async (inputValue) => {
	// 	return await fetchCustomerOptions(dispatch, inputValue);
	// };

	const loadProductOptions = async ( inputValue ) => {
		return await fetchProductOptions( dispatch, inputValue );
	};
	return (
		<>
			<div className="storeengine-mb-6">
				<Label
					className="storeengine-title storeengine-mb-2"
					title={ __( 'Select Product', 'storeengine' ) }
					isRequired={ true }
				/>
				<AsyncSelect
					cacheOptions
					defaultOptions={ productsDefaultOptions }
					loadOptions={ loadProductOptions }
					name="select_product"
					isRequired={ ! values.price_id }
					// isDisabled={!!values.price_id}
					className="storeengine-select"
					classNamePrefix="storeengine-react-select"
					value={ productsDefaultOptions
						.flatMap( ( group ) => group.options )
						.find(
							( option ) => option.value === values.price_id
						) }
					onChange={ ( option ) => {
						if ( option ) {
							setFieldValue( 'product_id', option.product_id );
							setFieldValue( 'price_id', option.value );
							setFieldValue(
								'activation_limit',
								option.activation_limit
							);
						}
					} }
				/>
			</div>
			<div className="storeengine-mb-6">

			<CustomersSelect
				value={values.customer_id}
				label={__('Select Customer', 'storeengine')}
				isRequired
				onChange={(option) =>
					setFieldValue('customer_id', option?.value)
				}
			/>


				{/* <Label
					className="storeengine-title storeengine-mb-2"
					title={ __( 'Select Customer', 'storeengine' ) }
					isRequired={ true }
				/>
				<AsyncSelect
					cacheOptions
					defaultOptions={ defaultCustomerOptions }
					loadOptions={ loadCustomerOptions }
					isLoading={ loading }
					value={ defaultCustomerOptions.find(
						( opt ) => opt.value === values.customer_id
					) }
					className="storeengine-select"
					classNamePrefix="storeengine-react-select"
					name="customer_id"
					isRequired={!values.customer_id}
					onChange={(option) => {
						setFieldValue('customer_id', option?.value);
					}}
				/> */}
			</div>
			<div className="storeengine-d-flex">
				<div className="storeengine-width-50">
					<div className="storeengine-text">
						<Label
							className="storeengine-title storeengine-mb-2"
							title={ __( 'Select Status', 'storeengine' ) }
							isRequired={ true }
						/>
						<div className="storeengine-column-items">
							<Select
								menuPlacement="auto"
								name="status"
								options={ licenseStatuses }
								value={ licenseStatuses.find(
									( s ) => s.value === values.status
								) }
								isRequired={ true }
								className="storeengine-select"
								classNamePrefix="storeengine-react-select"
								onChange={ ( option ) =>
									setFieldValue( 'status', option.value )
								}
							/>
						</div>
					</div>
				</div>
				<div className="storeengine-width-50">
					<Text
						title={ __( 'Activation Limit', 'storeengine' ) }
						type="number"
						name="activation_limit"
						isRequired={ true }
					/>
				</div>
			</div>
			<div className="storeengine-width-">
				<Checkbox
					title={ __( 'Whitelist Domain', 'storeengine' ) }
					name="enable_whitelist"
				/>
			</div>
			{ values.enable_whitelist && (
				<div className="storeengine-d-flex">
					<FieldArray
						name="domain_whitelist"
						render={ ( arrayHelpers ) => (
							<div className="storeengine-width-full">
								<div className="storeengine-title-container">
									<div className="storeengine-title-subtitle storeengine-mb-2">
										<span
											className="storeengine-title"
											style={ {
												display: 'inline-flex',
												alignItems: 'center',
												gap: '0.4em',
											} }
										>
											{ __(
												'Allowed Domains',
												'storeengine'
											) }
											<Button
												type="button"
												onClick={ () => {
													if (
														values.activation_limit >
															0 &&
														values.domain_whitelist
															?.length <
															values.activation_limit
													) {
														arrayHelpers.push( '' );
													}
												} }
												icon={
													<span
														className="storeengine-icon storeengine-icon--add-alt"
														aria-hidden={ true }
													/>
												}
												aria-label={ __(
													'Add New Domain',
													'storeengine'
												) }
												preset="transparent"
												isDisabled={
													! (
														values.activation_limit >
															0 &&
														values.domain_whitelist
															?.length <
															values.activation_limit
													)
												}
											/>
										</span>
									</div>
								</div>
								<div className="storeengine-domain-whitelist">
									{ values.domain_whitelist.map(
										( domain, index ) => (
											<div
												key={ index }
												className="storeengine-d-flex storeengine-domain-item storeengine-mb-6"
											>
												<span
													className="storeengine-icon storeengine-icon--globe storeengine-flex"
													aria-hidden={ true }
												/>
												<Text
													name={ `domain_whitelist.${ index }` }
													type="url"
													value={ domain }
													onChange={ ( e ) =>
														arrayHelpers.replace(
															index,
															e.target.value
														)
													}
													placeholder={ __(
														'E.g. https://your-project-domain.com',
														'storeengine'
													) }
													prefix="domain storeengine-mb-0 storeengine-mr-2"
													isRequired={ true }
												/>
												<Button
													type="button"
													onClick={ () =>
														arrayHelpers.remove(
															index
														)
													}
													icon={
														<span
															className="storeengine-icon storeengine-icon--trash"
															aria-hidden={ true }
														/>
													}
													aria-label={ __(
														'Remove Domain',
														'storeengine'
													) }
													preset="transparent"
													suffix="remove-domain"
												/>
											</div>
										)
									) }
								</div>
							</div>
						) }
					></FieldArray>
				</div>
			) }
			<div className="storeengine-mb-6">
				<Text
					title={ __( 'Expires', 'storeengine' ) }
					type="datetime-local"
					name="expires_at"
					isRequired={ false }
				/>
			</div>
		</>
	);
};

export default CreateLicenseFormInner;
