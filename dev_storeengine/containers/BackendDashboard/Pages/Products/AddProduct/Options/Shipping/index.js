import React, { useEffect } from 'react';
import Checkbox from '@Components/Formik/Checkbox';
import Text from '@Components/Formik/Text';
import Select from 'react-select';
import { __ } from '@wordpress/i18n';
import { Field, FieldArray, useFormikContext } from 'formik';
import UploadFile from './UploadFile';
import Button from '@Components/Button';
import { generateUUID } from './helper';
import { Link } from 'react-router-dom';
import { admin_url, is_pro, prepare_admin_route_path } from '@Utils/helper';
import Label from '@Components/Formik/Label';
import { getAddonActiveStatus } from '@Utils/helper';

import './styles.scss';
import { useSelector } from 'react-redux';
import Tooltip from '@Components/Tooltip';

const weightOptions = [
	{
		label: __( 'kg', 'storeengine' ),
		value: 'kg',
	},
	{
		label: __( 'g', 'storeengine' ),
		value: 'g',
	},
];

const paddleTaxCategoryOptions = [
	{
		label: __( 'Digital Goods', 'storeengine' ),
		value: 'digital-goods',
	},
	{
		label: __( 'eBooks', 'storeengine' ),
		value: 'ebooks',
	},
	{
		label: __( 'Implementation Services', 'storeengine' ),
		value: 'implementation-services',
	},
	{
		label: __( 'Professional Services', 'storeengine' ),
		value: 'professional-services',
	},
	{
		label: __( 'SaaS', 'storeengine' ),
		value: 'saas',
	},
	{
		label: __( 'Software Programming Services', 'storeengine' ),
		value: 'software-programming-services',
	},
	{
		label: __( 'Standard', 'storeengine' ),
		value: 'standard',
	},
	{
		label: __( 'Training Services', 'storeengine' ),
		value: 'training-services',
	},
	{
		label: __( 'Website Hosting', 'storeengine' ),
		value: 'website-hosting',
	},
];

const PhysicalProductOptions = () => {
	const { values, setFieldValue } = useFormikContext();
	const isActive =
		'physical' === values.meta._storeengine_product_shipping_type;

	return (
		<div
			className={ `storeengine-content-radio${
				isActive ? ' storeengine-content-radio--active' : ''
			}` }
		>
			<label
				className={ `storeengine-content-radio__label ` }
				htmlFor={ 'physical' }
			>
				{ __( 'Physical Product', 'storeengine' ) }
				<Field
					id="physical"
					type="radio"
					value={ 'physical' }
					suffix="product-checkbox-reverse"
					name="meta._storeengine_product_shipping_type"
				/>
			</label>
			{ isActive && (
				<div className="storeengine-physical-product-weight-area">
					<Text
						title={ __( 'Weight', 'storeengine' ) }
						placeholder="0.0"
						name="meta._storeengine_product_physical_weight"
						readOnly={ false }
					/>
					<Select
						name="meta._storeengine_product_physical_weight_unit"
						options={ weightOptions }
						className="storeengine-select storeengine-select--weight-unit"
						classNamePrefix="storeengine-react-select"
						value={ weightOptions.find(
							( item ) =>
								item.value ===
								values.meta
									._storeengine_product_physical_weight_unit
						) }
						placeholder="kg"
						onChange={ ( option ) =>
							setFieldValue(
								'meta._storeengine_product_physical_weight_unit',
								option.value
							)
						}
					/>
				</div>
			) }
		</div>
	);
};

const DigitalProductOptions = () => {
	const { values, setFieldValue, dirty } = useFormikContext();

	const addons = useSelector( ( state ) => state.addons );
	const hasLicenseAddon = getAddonActiveStatus(
		addons,
		'license-management'
	);

	const isActive =
		'digital' === values.meta._storeengine_product_shipping_type;
	const versioned =
		'versioned' === values.meta._storeengine_product_download_type;

	const downloadTypes = [
		{
			label: __( 'Instant', 'storeengine' ),
			value: 'instant',
		},
		{
			label: __( 'Versioned (Software)', 'storeengine' ),
			value: 'versioned',
			isDisabled: ! hasLicenseAddon || ! is_pro,
			tooltip: __( 'Required License Management Addon', 'storeengine' ),
		},
	];

	useEffect( () => {
		if ( ! hasLicenseAddon && versioned ) {
			setFieldValue(
				'meta._storeengine_product_download_type',
				'instant'
			);
		}
	}, [ versioned ] );

	return (
		<>
			<div
				className={ `storeengine-content-radio${
					isActive ? ' storeengine-content-radio--active' : ''
				}` }
			>
				<label
					className={ `storeengine-content-radio__label` }
					htmlFor={ 'digital' }
				>
					{ __( 'Digital Product & Service', 'storeengine' ) }
					<Field
						id="digital"
						type="radio"
						value="digital"
						suffix="product-checkbox-reverse"
						name="meta._storeengine_product_shipping_type"
					/>
				</label>
				{ isActive && (
					<>
						<Checkbox
							title={ __( 'Auto Fulfill', 'storeengine' ) }
							desc={ __(
								'Turn this off if you do not wish to automatically complete this product when an order is placed.',
								'storeengine'
							) }
							suffix="product-checkbox-reverse-auto-fill"
							name="meta._storeengine_product_digital_auto_complete"
						/>
						{ getAddonActiveStatus( addons, 'paddle' ) && (
							<div style={ { padding: '0px 8px 16px' } }>
								<Label
									title={ __(
										'Paddle Tax Category',
										'storeengine'
									) }
									htmlFor="product_paddle_tax_category"
								/>
								<Select
									inputId="product_paddle_tax_category"
									options={ paddleTaxCategoryOptions }
									placeholder={ __(
										'Select Tax Category',
										'storeengine'
									) }
									name="meta._storeengine_paddle_tax_category"
									value={ paddleTaxCategoryOptions.find(
										( item ) =>
											item.value ===
											values?.meta
												?._storeengine_paddle_tax_category
									) }
									onChange={ ( option ) =>
										setFieldValue(
											'meta._storeengine_paddle_tax_category',
											option ? option.value : ''
										)
									}
									isClearable
								/>
							</div>
						) }

						<div className="storeengine-digital-downloadable-product__download-type">
							<span className="storeengine-title">
								{ __( 'Download Type', 'storeengine' ) }
							</span>
							<div className="storeengine-digital-downloadable-product__download-type-radio  storeengine-mt-2 storeengine-mb-2">
								{ downloadTypes.map(
									( downloadType, index ) => (
										<label
											key={ index }
											htmlFor={ downloadType.value }
											className={
												downloadType?.isDisabled
													? 'storeengine-field-disabled'
													: ''
											}
										>
											<Field
												name="meta._storeengine_product_download_type"
												type="radio"
												value={ downloadType.value }
												id={ downloadType.value }
											/>
											{ downloadType.label }
											{ downloadType?.tooltip &&
												downloadType?.isDisabled && (
													<Tooltip>
														{
															downloadType?.tooltip
														}
													</Tooltip>
												) }
										</label>
									)
								) }
							</div>
							<div className="storeengine-mb-4">
								{ hasLicenseAddon && versioned && (
									<>
										{ ! dirty && (
											<span className="storeengine-checkbox--desc">
												<em>
													{ __(
														'Manage deployment form',
														'storeengine'
													) }{ ' ' }
													<Link
														to={ prepare_admin_route_path(
															'storeengine-deployments',
															{
																id: values?.id,
															}
														) }
													>
														{ __(
															'here',
															'storeengine'
														) }
													</Link>
												</em>
											</span>
										) }
										<Checkbox
											title={ __(
												'Enable license creation',
												'storeengine'
											) }
											suffix="product-enable-license-creation"
											name="meta._storeengine_product_enable_license_creation"
										/>
									</>
								) }
							</div>
						</div>
					</>
				) }
			</div>
			{ isActive && ! versioned && <DigitalDownloadableProductOptions /> }
		</>
	);
};

const DigitalDownloadableProductOptions = () => {
	const { values, setFieldValue } = useFormikContext();

	return (
		<div className="storeengine-digital-downloadable-products">
			<div className="storeengine-digital-downloadable-products__title">
				{ __( 'Downloadable files', 'storeengine' ) }
			</div>
			<FieldArray name="meta._storeengine_product_downloadable_files">
				{ ( { push, remove } ) => {
					const files =
						values.meta._storeengine_product_downloadable_files ||
						[];
					return (
						<div className="storeengine-digital-downloadable-product-items">
							{ files.length > 0 &&
								files.map( ( fileItem, index ) => (
									<div
										className="storeengine-digital-downloadable-product-item"
										key={ fileItem.id }
									>
										<Field
											name={ `meta._storeengine_product_downloadable_files.${ index }.name` }
											placeholder={ __(
												'Name',
												'storeengine'
											) }
											className="storeengine-input"
										/>
										<UploadFile
											attachment_id={
												fileItem.attachment_id
											}
											name={ `meta._storeengine_product_downloadable_files[${ index }].file` }
											saveValueHandler={ (
												attachment
											) => {
												setFieldValue(
													`meta._storeengine_product_downloadable_files[${ index }].name`,
													attachment.filename
												);
												setFieldValue(
													`meta._storeengine_product_downloadable_files[${ index }].attachment_id`,
													attachment.id
												);
												setFieldValue(
													`meta._storeengine_product_downloadable_files[${ index }].file`,
													attachment.url
												);
											} }
										/>
										<Button
											ariaLabel={ __(
												'Remove file',
												'storeengine'
											) }
											icon={
												<span
													className="storeengine-icon storeengine-icon--close"
													aria-hidden={ true }
												/>
											}
											onClick={ () => remove( index ) }
											suffix="remove"
										/>
									</div>
								) ) }
							<Button
								label={ __( 'Add file', 'storeengine' ) }
								onClick={ () =>
									push( {
										id: generateUUID(),
										attachment_id: 0,
										name: '',
										file: '',
										enabled: true,
									} )
								}
							/>
						</div>
					);
				} }
			</FieldArray>
		</div>
	);
};

const Shipping = () => {
	return (
		<div className="storeengine-content-section storeengine-content-section__shipping">
			<p className="storeengine-heading">
				{ __( 'Shipping', 'storeengine' ) }
			</p>
			<div className="storeengine-content-section__shipping__actions-section">
				<PhysicalProductOptions />
				<DigitalProductOptions />
			</div>
		</div>
	);
};

export default Shipping;
