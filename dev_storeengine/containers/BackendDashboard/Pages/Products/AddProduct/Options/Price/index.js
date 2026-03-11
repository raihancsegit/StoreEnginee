import React, { useEffect, useMemo, useState } from 'react';
import Preloader from '@Components/Loader/Preloader';
import { Field, useFormikContext } from 'formik';
import {
	copyToClipboard,
	getAddonActiveStatus,
	makeRequest2,
	ucwords,
	wait,
} from '@Utils/helper';
import { sortableContainer, sortableElement } from 'react-sortable-hoc';
import { arrayMoveImmutable } from 'array-move';
import OptionMenu from '@Components/OptionMenu';
import { __, sprintf, _n } from '@wordpress/i18n';
import Button from '@Components/Button';
import { useDispatch, useSelector } from 'react-redux';
import EditPrice from './EditPrice';
import EditOneTimePrice from './EditOneTimePrice';
import Currency from '@Components/Currency';
import { showNotification } from '@Redux/Slices/notificationSlice/notificationSlice';
import {
	fetchAllPrices,
	deletePrice,
} from '@Redux/Slices/pricesSlice/pricesSlice';
import classNames from 'classnames';
import Select from 'react-select';
import { shouldCancelStart } from '@Utils/sortable';

const durationTranslations = {
	day: [ __( 'day', 'storeengine' ), __( 'days', 'storeengine' ) ],
	week: [ __( 'week', 'storeengine' ), __( 'weeks', 'storeengine' ) ],
	month: [ __( 'month', 'storeengine' ), __( 'months', 'storeengine' ) ],
	year: [ __( 'year', 'storeengine' ), __( 'years', 'storeengine' ) ],
};

const SortablePriceItem = sortableElement(
	( {
		ID,
		price,
		handleEdit,
		handleDelete,
		handleVisibilityToggle,
		editingPrice,
		setEditingPrice,
		setLoading,
		loading,
		itemIndex
	} ) => {
		const [editTitle, setEditTitle] = useState(false);
		const dispatch = useDispatch();
		const allAddons = useSelector( ( state ) => state.addons );
		const addons = React.useMemo(
			() => ( {
				subscription: getAddonActiveStatus( allAddons, 'subscription' ),
				installment: getAddonActiveStatus(
					allAddons,
					'installment-plan'
				),
				license: getAddonActiveStatus(
					allAddons,
					'license-management'
				),
			} ),
			[ allAddons ]
		);

		const handleCopy = async ( id ) => {
			await copyToClipboard( id );
			dispatch(
				showNotification( {
					message: sprintf(
						// translators: %s: Price ID
						__(
							'Price ID "%s" copied to clipboard',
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
				className={ classNames( {
					'storeengine-single-product storeengine-mb-6': true,
					'is-price-hidden': price.settings.is_hidden,
				} ) }
			>
				<div className={ classNames( { 'storeengine-d-flex': true } ) }>
					<div className="storeengine-product-editor-price-item">
						<div className="storeengine-product-editor-price-item__details">
							<div className="storeengine-product-price-title">
								<a className="drag-handler" href="#">
									<span
										className="storeengine-icon storeengine-icon--drag storeengine-flex"
										aria-hidden={ true }
									/>
									<span className="screen-reader-text">
										{ __(
											'Click here to change sorting order.',
											'storeengine'
										) }
									</span>
								</a>
								<div className="storeengine-flex storeengine-flex-gap-8 storeengine-flex-align-center storeengine-m-0">
									<div className="storeengine-highlight">
										<Button
											type="button"
											onClick={ () =>
												handleCopy(
													String( price?.id )
												)
											}
											label={ `#${ price?.id }` }
											suffix="p-id-copy"
											preset="transparent"
										/>
										<span className="storeengine-highlight__tooltip">
											{ __(
												'Copy Price ID',
												'StoreEngine'
											) }
										</span>
									</div>
									{editTitle ? (
										<Field 
											name={`prices[${itemIndex}.price_name]`}
											className='storeengine-input storeengine-input__price-title'
										/>
									) : (
									<h3 className="storeengine-product-name">
										{ price?.price_name }
									</h3>
									)}
									{ !editTitle ? (
										<Button
											preset="transparent"
											icon={
												<span className="storeengine-icon storeengine-icon--edit" />
											}
											onClick={ () =>
												setEditTitle(true)
											}
											suffix="edit-price storeengine-p-0"
											size="sm"
										/>
									) : (
										<Button
											preset="transparent"
											icon={
												<span className="storeengine-icon storeengine-icon--check" />
											}
											onClick={ () =>
												setEditTitle(false)
											}
											suffix="edit-price storeengine-p-0"
											size="sm"
										/>
									) }
								</div>
							</div>
							<div className="storeengine-flex storeengine-flex-gap-8 storeengine-flex-align-center">
								<h3
									className={
										'storeengine-label-highlight storeengine-m-0 storeengine-label-highlight__' +
										price?.price_type
									}
								>
									<span>
										{ ucwords(
											price?.price_type.replace(
												/[_-]+/g,
												' '
											)
										) }
									</span>
									{ 'subscription' === price?.price_type &&
										addons.subscription &&
										price?.settings?.payment_duration && (
											<span>
												{ price?.settings
													?.payment_duration > 1
													? sprintf(
															// translators: %1$s: subscription duration, %2$s: subscription duration type.
															__(
																'(Every %1$s %2$s)',
																'StoreEngine'
															),
															price?.settings
																?.payment_duration,
															durationTranslations[
																price?.settings
																	?.payment_duration_type
															][ 1 ]
													  )
													: sprintf(
															// translators: %1$s: subscription duration type.
															__(
																'(Every %1$s)',
																'StoreEngine'
															),
															durationTranslations[
																price?.settings
																	?.payment_duration_type
															][ 0 ]
													  ) }
											</span>
										) }
									{ 'installment-plan' ===
										price?.price_type &&
									addons.installment ? (
										<span>
											{ sprintf(
												// translators: %d: Number of installment in the price.
												_n(
													'(Deposit + %d installment)',
													'(Deposit + %d installments)',
													price?.settings
														?.installments
														?.length || 0,
													'StoreEngine'
												),
												price?.settings?.installments
													?.length || 0
											) }
										</span>
									) : null }
								</h3>
								<span className="storeengine-table-sub-title__item--separator">
									&#x25cf;
								</span>
								<p className="storeengine-product-price">
									<Currency value={ price?.price } />
								</p>
								{ price?.compare_price && (
									<p className="storeengine-product-regular-price">
										<Currency
											value={ price?.compare_price }
										/>
									</p>
								) }
							</div>
						</div>
					</div>
					<OptionMenu
						suffix="product-price-menu"
						options={ [
							{
								type: 'button',
								label: __( 'Edit', 'storeengine' ),
								onClick: () =>{
									setEditTitle(false)
									handleEdit( price )
								},
								icon: (
									<span className="storeengine-icon storeengine-icon--edit" />
								),
							},
							{
								type: 'button',
								label: price?.settings.is_hidden
									? __( 'Show In Frontend', 'storeengine' )
									: __( 'Hide In Frontend', 'storeengine' ),
								onClick: () => handleVisibilityToggle( price ),
								icon: (
									<span
										className={ classNames( {
											'storeengine-icon': true,
											'storeengine-icon--eye':
												price?.settings.is_hidden,
											'storeengine-icon--eye-alt':
												! price?.settings.is_hidden,
										} ) }
										aria-hidden={ true }
									/>
								),
							},
							{
								type: 'button',
								label: __( 'Checkout Link', 'storeengine' ),
								onClick: () =>
									window.open(
										price?.checkout_link,
										'_blank'
									),
								icon: (
									<span
										className="storeengine-icon storeengine-icon--link"
										aria-hidden={ true }
									/>
								),
							},
							{
								type: 'button',
								label: __( 'Delete', 'storeengine' ),
								onClick: () => handleDelete( price ),
								icon: (
									<span
										className="storeengine-icon storeengine-icon--trash"
										aria-hidden={ true }
									/>
								),
							},
						] }
					/>
				</div>

				{ editingPrice && editingPrice.id === price.id && (
					<div className="storeengine-product-editor-pricing__form storeengine-mt-6 storeengine-mb-6">
						{ loading ? (
							<Preloader />
						) : (
							<EditPrice
								editingPrice={ editingPrice }
								setLoading={ setLoading }
								setEditingPrice={ setEditingPrice }
								ID={ ID }
							/>
						) }
					</div>
				) }
			</div>
		);
	}
);

const SortablePriceItemContainer = sortableContainer( ( props ) => (
	<div className="storeengine-price-container">{ props.children }</div>
) );

const Pricing = ( { ID } ) => {
	const dispatch = useDispatch();
	const [ editingPrice, setEditingPrice ] = useState( null );
	const [ loading, setLoading ] = useState( false );
	const [ listLoading, setListLoading ] = useState( false );
	const [ formLoading, setFormLoading ] = useState( false );
	const [ filterItem, setFilterItem ] = useState( 'all' );
	const { values, setFieldValue } = useFormikContext();

	const allAddons = useSelector( ( state ) => state.addons );
	const addons = React.useMemo(
		() => ( {
			subscription: getAddonActiveStatus( allAddons, 'subscription' ),
			installment: getAddonActiveStatus( allAddons, 'installment-plan' ),
		} ),
		[ allAddons ]
	);

	const subscriptionTab = addons.subscription
		? [
				{
					label: __( 'Subscription', 'storeengine' ),
					value: 'subscription',
				},
		  ]
		: [];
	const installmentTab = addons.installment
		? [
				{
					label: __( 'Installment', 'storeengine' ),
					value: 'installment-plan',
				},
		  ]
		: [];

	const handleEdit = async ( price ) => {
		setLoading( true );
		setEditingPrice( price );
		await wait( 400 );
		setLoading( false );
	};

	const handleVisibilityToggle = async ( item ) => {
		setLoading( true );

		try {
			await makeRequest2( 'toggle_price_visibility', { id: item?.id } );

			setFieldValue(
				'prices',
				values.prices.map( ( price ) =>
					parseInt( price?.id ) === parseInt( item.id )
						? {
								...price,
								...{
									settings: {
										...price.settings,
										...{
											is_hidden:
												! item.settings.is_hidden,
										},
									},
								},
						  }
						: price
				)
			);
		} catch ( error ) {
			dispatch(
				showNotification( {
					message: error,
					isShow: true,
					type: 'error',
				} )
			);
		}

		setLoading( false );
	};

	const handleDelete = ( item ) => {
		const product_id = values?.id;
		setListLoading( true );

		// remove item from object
		let updatedPrices = { ...values.prices };
		updatedPrices = values.prices.filter(
			( price ) => parseInt( price?.id ) !== parseInt( item.id )
		);
		setFieldValue( 'prices', updatedPrices );
		dispatch( deletePrice( { id: item.id, product_id } ) ).then( () => {
			dispatch( fetchAllPrices( product_id ) );
			setTimeout( () => {
				setListLoading( false );
			}, 1000 );
		} );
	};

	const onSortEnd = ( { oldIndex, newIndex } ) => {
		let sortedPrices = [ ...values.prices ];
		sortedPrices = arrayMoveImmutable( sortedPrices, oldIndex, newIndex );
		setFieldValue( 'prices', sortedPrices );
	};

	const filterTabs = [
		{
			label: __( 'All', 'storeengine' ),
			value: 'all',
		},
		{
			label: __( 'One Time', 'storeengine' ),
			value: 'onetime',
		},
		...subscriptionTab,
		...installmentTab,
	];
	const exitingPriceTypes = useMemo( () => {
		return [ ...new Set( values.prices.map( ( p ) => p.price_type ) ) ];
	}, [ values.prices ] );

	const filteredTabs = filterTabs.filter(
		( item ) =>
			item.value === 'all' || exitingPriceTypes.includes( item.value )
	);

	return (
		<div
			id="pricing"
			className="storeengine-content-section storeengine-content-section__pricing"
		>
			<div className="storeengine-heading storeengine-heading__price storeengine-flex storeengine-flex-justify-between storeengine-flex-align-center">
				<span>{ __( 'Pricing', 'storeengine' ) }</span>
				{ ! editingPrice && values.prices.length >= 1 && (
					<Button
						label={ __( 'Add Price', 'storeengine' ) }
						icon={
							<span
								className="storeengine-icon storeengine-icon--add"
								aria-hidden={ true }
							/>
						}
						type="button"
						preset="white"
						border="gray"
						onClick={ () => setEditingPrice( {} ) }
						suffix="product-price"
					/>
				) }
			</div>
			<div className="storeengine-product-editor-pricing">
				{ ( values.prices.length > 1 || editingPrice ) && (
					<div className="storeengine-product-editor-pricing__lists">
						{ listLoading ? (
							<Preloader />
						) : (
							<SortablePriceItemContainer
								shouldCancelStart={ shouldCancelStart }
								helperClass={ 'sorting-price' }
								onSortEnd={ onSortEnd }
							>
								{ values.prices &&
									values?.prices
										?.filter( ( price ) => {
											if ( filterItem === 'all' ) {
												return price;
											} else if (
												filterItem === price.price_type
											) {
												return price;
											}
										} )
										?.map( ( price, index ) => (
											<SortablePriceItem
												key={ `price-${ index }` }
												ID={ ID }
												price={ price }
												index={ index }
												itemIndex={ index }
												handleEdit={ handleEdit }
												handleDelete={ handleDelete }
												handleVisibilityToggle={
													handleVisibilityToggle
												}
												editingPrice={ editingPrice }
												setEditingPrice={
													setEditingPrice
												}
												loading={ loading }
												setLoading={ setLoading }
											/>
										) ) }
							</SortablePriceItemContainer>
						) }
					</div>
				) }

				{ ID && values.prices.length < 2 && ! editingPrice && (
					<div className="storeengine-product-editor-pricing__form">
						<EditOneTimePrice
							ID={ ID }
							editingPrice={ values?.prices[ 0 ] ?? null }
							setLoading={ setFormLoading }
							setEditingPrice={ setEditingPrice }
							isAnotherFormOpen={
								editingPrice && ! editingPrice.id
							}
						/>
					</div>
				) }

				{ editingPrice && ! editingPrice.id && (
					<div className="storeengine-product-editor-pricing__form">
						{ formLoading ? (
							<Preloader />
						) : (
							<EditPrice
								ID={ ID }
								editingPrice={ editingPrice }
								setLoading={ setFormLoading }
								setEditingPrice={ setEditingPrice }
							/>
						) }
					</div>
				) }

				{ ! ID && (
					<div className="storeengine-warning">
						<span
							className="storeengine-icon storeengine-icon--info-primary"
							aria-hidden={ true }
						/>
						<span className="storeengine-warning--info">
							{ __(
								'Please create the product first to add prices.',
								'storeengine'
							) }
						</span>
					</div>
				) }
			</div>
		</div>
	);
};

export default Pricing;
