import React, { useState } from 'react';
import { __ } from '@wordpress/i18n';
import Checkbox from '@Components/Formik/Checkbox';
import Button from '@Components/Button';
import Number from '@Components/Formik/Number';
import StoreEngineSeparator from '@Components/StoreEngineSeparator';
import Select from 'react-select';
import { Field, useFormikContext } from 'formik';
import ReactModal from '@Components/Modal/ReactModal';
import { SortableConfigOptions } from './SortableConfigOption';

import './styles.scss';

const layoutOptions = [
	{
		label: __( 'None', 'storeengine' ),
		value: 'none',
	},
	{
		label: __( 'Left Sidebar', 'storeengine' ),
		value: 'left',
	},
	{
		label: __( 'Right Sidebar', 'storeengine' ),
		value: 'right',
	},
];

const productArchiveOrder = [
	{
		label: __( 'Default Sorting', 'storeengine' ),
		value: '',
	},
	{
		label: __( 'Sort By Menu Order', 'storeengine' ),
		value: 'menu_order',
	},
	{
		label: __( 'Sort By Product Name', 'storeengine' ),
		value: 'title',
	},
	{
		label: __( 'Sort By Publish Date', 'storeengine' ),
		value: 'date',
	},
	{
		label: __( 'Sort By Modified Date', 'storeengine' ),
		value: 'modified',
	},
	{
		label: __( 'Sort By ID', 'storeengine' ),
		value: 'ID',
	},
];

const multiPriceDisplaySettings = [
	{
		label: __( 'Dropdown', 'storeengine' ),
		value: 'dropdown',
	},
	{
		label: __( 'Price Range', 'storeengine' ),
		value: 'price-range',
	},
];

const Products = () => {
	const { values, setFieldValue } = useFormikContext();
	const [ modalIsOpen, setIsOpen ] = useState( false );
	const [ productFilterWidgets, setProductFilterWidgets ] = useState( [
		{
			label: __( 'Search', 'storeengine' ),
			slug: 'search',
			status: values?.product_archive_filters?.search?.status ?? true,
			order: values?.product_archive_filters?.search?.order ?? 0,
		},
		{
			label: __( 'Category', 'storeengine' ),
			slug: 'category',
			status: values?.product_archive_filters?.category?.status ?? true,
			order: values?.product_archive_filters?.category?.order ?? 0,
		},
		{
			label: __( 'Tags', 'storeengine' ),
			slug: 'tags',
			status: values?.product_archive_filters?.tags?.status ?? true,
			order: values?.product_archive_filters?.tags?.order ?? 0,
		},
	] );

	function closeModal() {
		setIsOpen( false );
	}

	return (
		<div className="storeengine-content-section storeengine-content-section--products storeengine-pb-0">
			<h2 className="storeengine-heading">
				{ __( 'Products', 'storeengine' ) }
			</h2>
			<Checkbox
				title={ __( 'Enable Direct Checkout', 'storeengine' ) }
				name="enable_direct_checkout"
			/>
			<Checkbox
				title={ __( 'Enable reviews', 'storeengine' ) }
				name="enable_product_reviews"
				suffix="all-checkbox"
			/>
			<Checkbox
				title={ __( 'Enable Comments', 'storeengine' ) }
				name="enable_product_comments"
				suffix="all-checkbox"
			/>
			{ /*<Checkbox
				title={ __( 'Enable related products', 'storeengine' ) }
				name="enable_related_products"
				suffix="all-checkbox"
			/>*/ }
			<Checkbox
				title={ __( 'Enable Tax calculation', 'storeengine' ) }
				name="enable_product_tax"
				suffix="tax-calculations"
			/>
			<StoreEngineSeparator isBottom={ true } />
			<Number
				name="product_archive_products_per_page"
				title={ __( 'Product Archive Per Page', 'storeengine' ) }
				min={ 1 }
				suffix="archive-per-page"
			/>
			<div className="storeengine-flex">
				<div className="storeengine-title-subtitle">
					<h3 className="storeengine-title">
						{ __( 'Multi Price Display Settings', 'storeengine' ) }
					</h3>
				</div>
				<Select
					name="product_archive_multi_price_display"
					className="storeengine-select storeengine-custom-select--archive-order"
					classNamePrefix="storeengine-react-select"
					options={ multiPriceDisplaySettings }
					value={ multiPriceDisplaySettings.find(
						( item ) =>
							item.value ===
							values?.product_archive_multi_price_display
					) }
					onChange={ ( option ) => {
						setFieldValue(
							'product_archive_multi_price_display',
							option.value
						);
					} }
				/>
			</div>

			<StoreEngineSeparator isBottom={ true } />

			<div className="storeengine-d-flex storeengine-mb-6">
				<p className="storeengine-title-subtitle">
					<span className="storeengine-title">
						{ __(
							'Product Archive Per Row (Desktop)',
							'storeengine'
						) }
					</span>
					<span className="storeengine-sub-title">
						{ __(
							'Set the number of products to show on the desktop view.',
							'storeengine'
						) }
					</span>
				</p>
				<Field
					name="product_archive_products_per_row.desktop"
					type="number"
					min={ 1 }
					className="storeengine-input"
				/>
			</div>

			<div className="storeengine-d-flex storeengine-mb-6">
				<p className="storeengine-title-subtitle">
					<span className="storeengine-title">
						{ __(
							'Product Archive Per Row (Tablet)',
							'storeengine'
						) }
					</span>
					<span className="storeengine-sub-title">
						{ __(
							'Set the number of products to show on the mobile view.',
							'storeengine'
						) }
					</span>
				</p>
				<Field
					name="product_archive_products_per_row.tablet"
					type="number"
					min={ 1 }
					className="storeengine-input"
				/>
			</div>

			<div className="storeengine-d-flex storeengine-mb-6">
				<p className="storeengine-title-subtitle">
					<span className="storeengine-title">
						{ __(
							'Product Archive Per Row (Mobile)',
							'storeengine'
						) }
					</span>
					<span className="storeengine-sub-title">
						{ __(
							'Set the number of products to show on the mobile view.',
							'storeengine'
						) }
					</span>
				</p>
				<Field
					name="product_archive_products_per_row.mobile"
					type="number"
					min={ 1 }
					className="storeengine-input"
				/>
			</div>

			<StoreEngineSeparator isBottom={ true } />

			<div className="storeengine-flex storeengine-settings-config-filters storeengine-mb-6">
				<p className="storeengine-title-subtitle">
					<span className="storeengine-title">
						{ __( 'Product archive filters', 'storeengine' ) }
					</span>
					<span className="storeengine-sub-title">
						{ __(
							'Choose preferred filter options to display on the product archive page.',
							'storeengine'
						) }
					</span>
				</p>

				<Button
					onClick={ () => setIsOpen( true ) }
					label={ __( 'Config Filters', 'storeengine' ) }
					border="gray"
					preset="transparent"
					size="md"
					icon={
						<span
							className="storeengine-icon storeengine-icon--build"
							aria-hidden={ true }
						/>
					}
					iconPosition="left"
					suffix="config-filter"
				/>
			</div>

			<ReactModal
				isOpen={ modalIsOpen }
				onRequestClose={ closeModal }
				title={ __( 'Config filter', 'storeengine' ) }
				size="small"
				suffix="settings-sort"
			>
				<SortableConfigOptions
					name="product_archive_filters"
					value={ productFilterWidgets }
					setProductFilterWidgets={ setProductFilterWidgets }
				/>
			</ReactModal>

			<div className="storeengine-d-flex storeengine-mb-6">
				<h3 className="storeengine-title">
					{ __( 'Product Archive Sidebar Widgets', 'storeengine' ) }
				</h3>
				<div className="storeengine-flex storeengine-flex-gap-12">
					{ layoutOptions.map( ( item, index ) => (
						<label
							className="storeengine-radio-option"
							key={ index }
							htmlFor={ `product_archive_sidebar_position-${ index }` }
						>
							<Field
								id={ `product_archive_sidebar_position-${ index }` }
								name="product_archive_sidebar_position"
								type="radio"
								value={ item.value }
							/>
							<span>{ item.label }</span>
						</label>
					) ) }
				</div>
			</div>

			<div className="storeengine-flex storeengine-mb-6">
				<div className="storeengine-title-subtitle">
					<h3 className="storeengine-title">
						{ __( 'Product Archive Order', 'storeengine' ) }
					</h3>
					<span className="storeengine-sub-title">
						{ __(
							'Select product Archive default order',
							'storeengine'
						) }
					</span>
				</div>
				<Select
					name="product_archive_products_order"
					className="storeengine-custom-select--archive-order storeengine-select"
					classNamePrefix="storeengine-react-select"
					options={ productArchiveOrder }
					value={ productArchiveOrder.find(
						( item ) =>
							item.value ===
							values?.product_archive_products_order
					) }
					onChange={ ( option ) => {
						setFieldValue(
							'product_archive_products_order',
							option.value
						);
					} }
				/>
			</div>
		</div>
	);
};

export default Products;
