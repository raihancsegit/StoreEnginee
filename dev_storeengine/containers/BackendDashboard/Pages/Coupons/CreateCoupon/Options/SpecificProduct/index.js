import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { __ } from '@wordpress/i18n';
import { FieldArray, useFormikContext } from 'formik';
import { useDispatch, useSelector } from 'react-redux';
import Select from 'react-select';
import Button from '@Components/Button';
import { fetchAllProducts } from '@Redux/Slices/productsSlice/productsSlice';
import debounce from 'just-debounce-it';

const SpecificProduct = () => {
	const { values, setFieldValue } = useFormikContext();
	const dispatch = useDispatch();
	const storeProducts = useSelector( ( state ) => state.products.data );
	const [ selectedProducts, setSelectedProducts ] = useState( [] );
	const [ products, setProducts ] = useState(
		storeProducts.map( ( item ) => ( {
			label: item.title.raw,
			value: item.id,
			prices: item.prices,
		} ) )
	);

	const fetchProducts = async ( search = '' ) => {
		try {
			const {
				payload: { data },
			} = await dispatch( fetchAllProducts( { search } ) );
			const newData = [
				...data.map( ( item ) => ( {
					label: item.title.raw,
					value: item.id,
					prices: item.prices,
				} ) ),
			];

			setProducts( ( prev ) => {
				const map = new Map(
					prev.map( ( item ) => [ item.value, item ] )
				);

				newData.forEach( ( item ) => {
					map.set( item.value, item );
				} );

				return Array.from( map.values() );
			} );
		} catch ( error ) {
			//
		}
	};

	const handleInputChange = ( inputValue, actionMeta ) => {
		if ( actionMeta.action === 'input-change' && inputValue ) {
			debouncedAPICall( inputValue );
		}
		return inputValue;
	};

	const debouncedAPICall = useCallback(
		debounce( ( keyword ) => {
			fetchProducts( keyword );
		}, 1000 ),
		[ fetchProducts ]
	);

	useEffect( () => {
		if ( storeProducts.length === 0 ) {
			fetchProducts();
		}
	}, [ storeProducts ] );

	return (
		<div
			id="whoCanUse"
			className="storeengine-content-section storeengine-content-section__specific-product"
		>
			<p className="storeengine-heading">
				{ __( 'Select Products', 'storeengine' ) }
			</p>

			<FieldArray name="meta._storeengine_coupon_valid_prices">
				{ ( { push, remove } ) => {
					return (
						<div className="storeengine-specific-product-options">
							{ values.meta?._storeengine_coupon_valid_prices
								.length > 0 ? (
								values.meta?._storeengine_coupon_valid_prices?.map(
									( item, index ) => {
										const selectedProduct = products?.find(
											( item ) =>
												Number( item.value ) ===
												Number(
													values?.meta
														?._storeengine_coupon_valid_prices[
														index
													]?.product_id
												)
										);
										const productPrices =
											selectedProduct &&
											selectedProduct?.prices?.map(
												( item ) => ( {
													label: `${ item.price_name } - ${ item.price }`,
													value: item.id,
												} )
											);
										const selectedPrices =
											productPrices?.filter( ( item ) =>
												values?.meta?._storeengine_coupon_valid_prices[
													index
												]?.price_ids?.includes(
													item.value
												)
											) || [];
										return (
											<div className="storeengine-specific-product-options__item storeengine-flex storeengine-flex-align-end storeengine-flex-gap-16">
												<div className="storeengine-flex storeengine-flex-column storeengine-flex-gap-8 storeengine-width-full">
													<span className="storeengine-title-subtitle">
														{ __(
															'Product',
															'storeengine'
														) }
													</span>
													<Select
														key={ `${ index }-${
															values.meta
																._storeengine_coupon_valid_prices[
																index
															]?.product_id ||
															'empty'
														}` }
														id={ `meta._storeengine_coupon_valid_prices[${ index }].product_id` }
														name={ `meta._storeengine_coupon_valid_prices[${ index }].product_id` }
														options={ products }
														className="storeengine-select storeengine-select__width-full"
														classNamePrefix="storeengine-react-select"
														placeholder={ __(
															'Select Product',
															'storeengine'
														) }
														value={
															selectedProduct
														}
														onInputChange={
															handleInputChange
														}
														onChange={ (
															option
														) => {
															const safeOptions =
																option || {};
															setFieldValue(
																`meta._storeengine_coupon_valid_prices[${ index }].product_id`,
																option.value
															);
														} }
														menuPosition="fixed"
														menuPlacement="auto"
													/>
												</div>
												<div className="storeengine-flex storeengine-flex-column storeengine-flex-gap-8 storeengine-width-full">
													<span className="storeengine-title-subtitle">
														{ __(
															'Prices',
															'storeengine'
														) }
													</span>
													<Select
														key={
															productPrices?.length
														}
														id={ `meta._storeengine_coupon_valid_prices[${ index }].price_ids` }
														name={ `meta._storeengine_coupon_valid_prices[${ index }].price_ids` }
														options={
															productPrices
														}
														className="storeengine-select storeengine-select__width-full"
														classNamePrefix="storeengine-react-select"
														placeholder={ __(
															'Select prices',
															'storeengine'
														) }
														value={ selectedPrices }
														isDisabled={
															productPrices?.length ===
															0
														}
														isMulti={ true }
														menuPosition="fixed"
														menuPlacement="auto"
														onChange={ (
															options
														) => {
															setFieldValue(
																`meta._storeengine_coupon_valid_prices[${ index }].price_ids`,
																options
																	? options.map(
																			(
																				item
																			) =>
																				item.value
																	  )
																	: []
															);
														} }
													/>
												</div>
												<Button
													ariaLabel={ __(
														'Remove',
														'storeengine'
													) }
													onClick={ () =>
														remove( index )
													}
													icon={
														<span className="storeengine-icon storeengine-icon--trash"></span>
													}
													preset="white"
												/>
											</div>
										);
									}
								)
							) : (
								<div className="storeengine-specific-product-warning  storeengine-flex storeengine-flex-align-center storeengine-flex-gap-16">
									<span className="storeengine-icon storeengine-icon--info" />
									<span className="storeengine-title-subtitle">
										{ __(
											'Select specific items for this coupon, or leave blank to apply it to your entire store automatically.',
											'storeengine'
										) }
									</span>
								</div>
							) }
							<Button
								label={ __( 'Add Option', 'storeengine' ) }
								onClick={ () => {
									setFieldValue(
										'meta._storeengine_coupon_valid_prices',
										[
											...values.meta
												._storeengine_coupon_valid_prices,
											{ product_id: '', price_ids: [] },
										]
									);
								} }
							/>
						</div>
					);
				} }
			</FieldArray>
		</div>
	);
};

export default SpecificProduct;
