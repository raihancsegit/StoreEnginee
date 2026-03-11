import React, { useEffect } from 'react';
import { __, sprintf } from '@wordpress/i18n';
import Select from 'react-select';
import UploadImage from '@Components/UploadImage';
import { useFormikContext } from 'formik';
import { copyToClipboard, plugin_root_url } from '@Utils/helper';
import { useDispatch } from 'react-redux';
import Button from '@Components/Button';
import { showNotification } from '@Redux/Slices/notificationSlice/notificationSlice';
import Currency from '@Components/Currency';

const DynamicVariant = ( { generatedVariants, setGeneratedVariants } ) => {
	const { values, setFieldValue } = useFormikContext();

	useEffect( () => {
		const updatedValue =
			generatedVariants?.length > 0
				? generatedVariants.map( ( item ) => ( {
						taxonomies: item?.taxonomies,
						pricing_id: item?.pricing_id
							? parseInt( item.pricing_id )
							: 0,
						price:
							item?.price !== '' ? parseFloat( item?.price ) : '',
						sku: item?.sku,
						featured_image_id: item?.featured_image_id
							? parseInt( item?.featured_image_id )
							: 0,
						...( item?.id && { id: item?.id } ),
				  } ) )
				: [];
		setFieldValue( 'variants', updatedValue );
	}, [ generatedVariants ] );

	const handleInputChange = ( index, field, value ) => {
		const updatedVariants = [ ...generatedVariants ];
		updatedVariants[ index ][ field ] = value;
		setGeneratedVariants( updatedVariants );
	};

	const priceOptions =
		values?.prices?.length > 0
			? values.prices.map( ( item ) => ( {
					label: (
						<>
							{ item.price_name } ●{ ' ' }
							<Currency value={ item.price } />
						</>
					),
					value: item.id,
					id: item.id,
			  } ) )
			: [];

	return (
		<>
			{ generatedVariants?.length > 0 &&
				generatedVariants.map( ( variant, index, variantsArr ) => {
					const dispatch = useDispatch();

					const handleCopy = ( id ) => {
						copyToClipboard( id );
						dispatch(
							showNotification( {
								message: sprintf(
									// translators: %s: Variant ID
									__(
										'Variant ID "%s" copied to clipboard',
										'storeengine'
									),
									id
								),
								isShow: true,
								type: 'success',
							} )
						);
					};

					return (
						<div
							key={ variant?.id }
							className="storeengine-variants__variant storeengine-d-flex"
						>
							<div className="storeengine-variants__name">
								<div className="storeengine-variants__variant__image">
									<UploadImage
										label={ __(
											'Feature Image',
											'storeengine'
										) }
										value={
											values?.variants[ index ]
												?.featured_image_id ?? 0
										}
										name={ `variants[${ index }].featured_image_id` }
										saveValueHandler={ setFieldValue }
										isSingle={ true }
										uploadBtnLabel={
											! values?.variants[ index ]
												?.featured_image_id === 0 ? (
												''
											) : (
												<>
													<img
														width="40"
														height="40"
														src={
															plugin_root_url +
															'assets/images/cloud-upload.svg'
														}
														alt={ __(
															'Placeholder Image',
															'storeengine'
														) }
														aria-hidden={ true }
													/>
													<span className="screen-reader-text">
														{ __(
															'Set Feature Image',
															'storeengine'
														) }
													</span>
												</>
											)
										}
										isButtonLabelBlank={
											values?.variants[ index ]
												?.featured_image_id > 0 && true
										}
									/>
								</div>
								<span className="storeengine-variants__variant__name-text">
									{ __( variant?.name, 'storeengine' ) }
								</span>
							</div>
							<Select
								className={ `storeengine-select variant-select ${
									index === variantsArr.length - 1 ||
									index === variantsArr.length - 2
										? 'menu-top'
										: ''
								}` }
								classNamePrefix="storeengine-react-select"
								options={ priceOptions }
								value={ priceOptions.find(
									( option ) =>
										option.id === variant.pricing_id
								) }
								placeholder={ __(
									'select price',
									'storeengine'
								) }
								onChange={ ( option ) =>
									handleInputChange(
										index,
										'pricing_id',
										option?.id
									)
								}
								menuPlacement={
									variantsArr.length < 3
										? index === variantsArr.length - 1
											? 'top'
											: 'bottom'
										: index === variantsArr.length - 1 ||
										  index === variantsArr.length - 2
										? 'top'
										: 'bottom'
								}
							/>

							<input
								type="text"
								className="storeengine-input storeengine-variants__variant__input"
								value={ __( variant?.price, 'storeengine' ) }
								onChange={ ( e ) =>
									handleInputChange(
										index,
										'price',
										e.target.value
									)
								}
							/>
							{ /* <input
								type="text"
								className="storeengine-input storeengine-variants__variant__input"
								placeholder="SKU"
								value={variant?.sku}
								onChange={(e) => handleInputChange(index, "sku", e.target.value)}
							/> */ }
						</div>
					);
				} ) }
		</>
	);
};

export default DynamicVariant;
