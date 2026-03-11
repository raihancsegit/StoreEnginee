import { useState } from 'react';
import { __ } from '@wordpress/i18n';
import { useFormikContext } from 'formik';
import Button from '@Components/Button';
import Select from 'react-select';
import Label from '@Components/Formik/Label';
import AsyncSelect from 'react-select/async';
import { productPriceTypes } from '../helper';

import './styles.scss';

const ModalFormInner = ( {
	loading,
	loadProductOptions,
	pricesDefaultOptions,
	productsDefaultOptions,
	loadProductPricesOptions,
	setOpenModal,
	setPreviewList,
} ) => {
	const { values, setFieldValue } = useFormikContext();
	const [ selectedType, setSelectedType ] = useState( 'product-price' );
	const [ tempCondition, setTempCondition ] = useState( null );
	const toFormikValue = ( type, id ) => `${ type }>>${ id }`;

	return (
		<>
			<Label title={ __( 'Choose An Item', 'storeengine' ) } />

			<Select
				className="storeengine-select storeengine-mb-6"
				classNamePrefix="storeengine-react-select"
				value={ productPriceTypes.find(
					( p ) => p.value === selectedType
				) }
				options={ productPriceTypes }
				onChange={ ( option ) => {
					setSelectedType( option?.value );
				} }
			/>
			{ selectedType === 'product-price' ? (
				<>
					<Label
						title={ __( 'Select A Price', 'storeengine' ) }
						isRequired={ true }
					/>
					<AsyncSelect
						cacheOptions
						defaultOptions={ pricesDefaultOptions }
						loadOptions={ loadProductPricesOptions }
						isLoading={ loading }
						name="meta._storeengine_order_bump_discount_condition_data"
						className="storeengine-order-bump-price-section__react-select storeengine-mb-6"
						classNamePrefix="storeengine-order-bump-price-section__react-select"
						//if need edit then it will need
						// value={pricesDefaultOptions
						//     .flatMap((group) => group.options)
						//     .find((option) => option.price_id === values?._storeengine_order_bump_discount_condition_data)}
						onChange={ ( option ) => {
							if ( option ) {
								const tempValue = toFormikValue(
									'price',
									option.price_id
								);
								setTempCondition( {
									formValue: tempValue,
									ui: {
										type: 'price',
										id: option.price_id,
										title: option.product_name,
										price_name: option.price_name,
										price: option.price,
										featured_image_url:
											option.featured_image,
									},
								} );
							}
						} }
					/>
				</>
			) : (
				<>
					<Label title={ __( 'Select A Product', 'storeengine' ) } />
					<AsyncSelect
						cacheOptions
						defaultOptions={ productsDefaultOptions }
						loadOptions={ loadProductOptions }
						isLoading={ loading }
						name="meta._storeengine_order_bump_discount_condition_data"
						className="storeengine-order-bump-price-section__react-select storeengine-mb-6"
						classNamePrefix="storeengine-order-bump-price-section__react-select"
						//if need edit then it will need
						// value={productsDefaultOptions.find(
						//     (p) => p.value === values?._storeengine_order_bump_discount_condition_data)}
						onChange={ ( option ) => {
							if ( option ) {
								const tempValue = toFormikValue(
									'product',
									option.value
								);
								setTempCondition( {
									formValue: tempValue,
									ui: {
										type: 'product',
										id: option.value,
										title: option.label,
										featured_image_url:
											option.featured_image,
									},
								} );
							}
						} }
					/>
				</>
			) }
			<div className="storeengine-react-modal__footer">
				<Button
					type="button"
					onClick={ () => setOpenModal( false ) }
					preset="transparent"
					border="gray"
					label={ __( 'Cancel', 'storeengine' ) }
				/>
				<Button
					type="button"
					isDisabled={ ! tempCondition }
					label={ __( 'Add Condition', 'storeengine' ) }
					preset="blue"
					onClick={ () => {
						if ( ! tempCondition ) {
							return;
						}
						setFieldValue(
							'meta._storeengine_order_bump_discount_condition_data',
							[
								...( values?.meta
									?._storeengine_order_bump_discount_condition_data ||
									[] ),
								tempCondition.formValue,
							]
						);
						setPreviewList( ( prev ) => [
							...prev,
							tempCondition.ui,
						] );
						setTempCondition( null );
						setOpenModal( false );
					} }
				/>
			</div>
		</>
	);
};

export default ModalFormInner;
