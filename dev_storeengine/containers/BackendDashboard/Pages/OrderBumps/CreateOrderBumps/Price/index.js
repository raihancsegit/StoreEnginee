import React, { useEffect, useState } from 'react';
import { useFormikContext } from 'formik';
import AsyncSelect from 'react-select/async';
import Label from '@Components/Formik/Label';
import { useDispatch } from 'react-redux';
import Button from '@Components/Button';
import { __ } from '@wordpress/i18n';
import { makeRequest2, plugin_root_url } from '@Utils/helper';
import { showNotification } from '@Redux/Slices/notificationSlice/notificationSlice';
import { mapPricesToOptions } from '../helper';

import './styles.scss';

const Price = () => {
	const { values, setFieldValue } = useFormikContext();
	const [ pricesDefaultOptions, setPricesDefaultOptions ] = useState( [] );
	const [ loading, setLoading ] = useState( false );
	const [ isEditing, setIsEditing ] = useState( false );
	const dispatch = useDispatch();

	//price default options
	useEffect( () => {
		const fetchPrices = async () => {
			setLoading( true );

			try {
				const res = await makeRequest2( 'get_order_bump_prices', {
					search: '',
				} );
				const options = mapPricesToOptions( res );
				setPricesDefaultOptions( options );
			} catch ( error ) {
				dispatch(
					showNotification( {
						message:
							error?.message ||
							__( 'Something went wrong', 'storeengine' ),
						isShow: true,
						type: 'error',
					} )
				);
			} finally {
				setLoading( false );
			}
		};

		fetchPrices();
	}, [] );

	//price load options
	const loadPriceOptions = async ( inputValue ) => {
		setLoading( true );
		try {
			const res = await makeRequest2( 'get_order_bump_prices', {
				search: inputValue || '',
			} );
			return mapPricesToOptions( res );
		} catch ( error ) {
			dispatch(
				showNotification( {
					message:
						error?.message ||
						__( 'Something went wrong', 'storeengine' ),
					isShow: true,
					type: 'error',
				} )
			);
			return [];
		} finally {
			setLoading( false );
		}
	};

	const selectedPrice = pricesDefaultOptions
		.flatMap( ( group ) => group.options )
		.find(
			( option ) =>
				option.price_id ===
				values?.meta?._storeengine_order_bump_price_id
		);

	return (
		<div className="obprice storeengine-content-section storeengine-order-bump-price-section">
			<p className="storeengine-heading">Order Bump Price</p>

			{ ! isEditing && selectedPrice && (
				<div className="storeengine-order-bump-price-section__preview">
					<div className="storeengine-order-bump-price-section__preview-left">
						<img
							src={
								( selectedPrice?.featured_image
									? selectedPrice?.featured_image
									: values?.price.featured_image_url ) ||
								plugin_root_url +
									'assets/images/thumbnail-placeholder-icon.svg'
							}
							alt="price_img"
						/>

						<div className="storeengine-order-bump-price-section__preview-info">
							<p className="storeengine-title">
								{ selectedPrice.product_name }
							</p>
							<p className="storeengine-title-subtitle">
								{ selectedPrice.price_name }
							</p>
							<p className="storeengine-title-subtitle">
								${ selectedPrice.price }
							</p>
						</div>
					</div>
					<Button
						preset="transparent"
						border="gray"
						label={ __( 'Change', 'storeengine' ) }
						onClick={ () => setIsEditing( true ) }
					/>
				</div>
			) }

			{ ( isEditing || ! selectedPrice ) && (
				<div className="storeengine-order-bump-price-section__select">
					<Label
						title="Select Price"
						className="storeengine-order-bump-price-section__label"
						isRequired={ true }
					/>

					<AsyncSelect
						cacheOptions
						defaultOptions={ pricesDefaultOptions }
						loadOptions={ loadPriceOptions }
						isLoading={ loading }
						name="meta._storeengine_order_bump_price_id"
						className="storeengine-order-bump-price-section__react-select"
						classNamePrefix="storeengine-order-bump-price-section__react-select"
						value={ selectedPrice }
						getOptionLabel={ ( option ) => option.label }
						getOptionValue={ ( option ) =>
							String( option.price_id )
						}
						onChange={ ( option ) => {
							if ( option ) {
								setFieldValue(
									'meta._storeengine_order_bump_price_id',
									option.price_id
								);

								setIsEditing( false );
							}
						} }
					/>
				</div>
			) }
		</div>
	);
};

export default Price;
