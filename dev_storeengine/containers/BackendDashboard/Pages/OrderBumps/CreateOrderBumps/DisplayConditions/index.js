import { useEffect, useState } from 'react';
import { __ } from '@wordpress/i18n';
import { useFormikContext } from 'formik';
import ReactModal from '@Components/Modal/ReactModal';
import Button from '@Components/Button';
import Select from 'react-select';
import Label from '@Components/Formik/Label';
import { useDispatch } from 'react-redux';
import {
	conditionOptions,
	mapPricesToOptions,
	mapProductsToSelectOptions,
} from '../helper';
import { plugin_root_url, makeRequest2 } from '@Utils/helper';
import ModalFormInner from './ModalFormInner';
import { showNotification } from '@Redux/Slices/notificationSlice/notificationSlice';

import './styles.scss';

const DisplayConditions = () => {
	const { values, setFieldValue } = useFormikContext();
	const dispatch = useDispatch();
	const [ openModal, setOpenModal ] = useState( false );
	const [ pricesDefaultOptions, setPricesDefaultOptions ] = useState( [] );
	const [ productsDefaultOptions, setProductsDefaultOptions ] = useState(
		[]
	);
	const [ loading, setLoading ] = useState( false );
	const [ previewList, setPreviewList ] = useState( [] );

	//price options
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

	//product options
	useEffect( () => {
		const fetchProducts = async () => {
			try {
				const res = await makeRequest2( 'get_order_bump_products', {
					search: '',
				} );

				const options = mapProductsToSelectOptions( res );
				setProductsDefaultOptions( options );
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
			}
		};
		fetchProducts();
	}, [] );

	useEffect( () => {
		setPreviewList( values?.formatted_conditional_data || [] );
	}, [ values?.formatted_conditional_data ] );

	//price load options
	const loadProductPricesOptions = async ( inputValue ) => {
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

	//product load options
	const loadProductOptions = async ( inputValue ) => {
		setLoading( true );
		try {
			const res = await makeRequest2( 'get_order_bump_products', {
				search: inputValue || '',
			} );
			return mapProductsToSelectOptions( res );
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

	return (
		<div className="storeengine-content-section storeengine-order-bump-display-conditions">
			<p className="storeengine-heading">
				{ __( 'Display Conditions', 'storeengine' ) }
			</p>
			{ values.meta._storeengine_order_bump_discount_condition_data
				.length > 0 ? (
				<>
					<Label title={ __( 'Choose An Item', 'storeengine' ) } />
					<Select
						className="storeengine-select storeengine-mb-6"
						classNamePrefix="storeengine-react-select"
						name="meta._storeengine_order_bump_discount_condition"
						value={ conditionOptions.find(
							( option ) =>
								option.value ===
								values?.meta
									?._storeengine_order_bump_discount_condition
						) }
						options={ conditionOptions }
						onChange={ ( option ) => {
							setFieldValue(
								'meta._storeengine_order_bump_discount_condition',
								option.value
							);
						} }
					/>
				</>
			) : (
				<p className="storeengine-title-subtitle  storeengine-text-center">
					{ __(
						'Add some conditions to display this bump.',
						'storeengine'
					) }
				</p>
			) }
			<div className="storeengine-display-conditions">
				{ previewList.map( ( item, index ) => (
					<>
						<p className="storeengine-title storeengine-mb-2">
							{ item.type.charAt( 0 ).toUpperCase() +
								item.type.slice( 1 ) }
						</p>

						<div className="storeengine-display-conditions__item">
							<div className="storeengine-flex storeengine-flex-gap-12 storeengine-flex-align-center">
								<img
									src={
										item?.featured_image_url
											? item?.featured_image_url
											: plugin_root_url +
											  'assets/images/thumbnail-placeholder-icon.svg'
									}
									alt="price_img"
								/>

								<div className="storeengine-order-bump-price-section__preview-info">
									<p className="storeengine-title">
										{ item.title }
									</p>
									<p className="storeengine-title-subtitle">
										{ item.type === 'price'
											? item.price_name
											: __( 'Any Price', 'storeengine' ) }
									</p>
									<p className="storeengine-title-subtitle">
										{ item.price ? '$' + item.price : '' }
									</p>
								</div>
							</div>

							<Button
								preset="transparent"
								icon={
									<span className="storeengine-icon storeengine-icon--trash"></span>
								}
								onClick={ () => {
									setPreviewList(
										previewList.filter(
											( _, i ) => i !== index
										)
									);

									const updated =
										values.meta._storeengine_order_bump_discount_condition_data.filter(
											( _, i ) => i !== index
										);
									setFieldValue(
										'meta._storeengine_order_bump_discount_condition_data',
										updated
									);
								} }
							/>
						</div>
					</>
				) ) }
			</div>

			<Button
				type="submit"
				label={ __( 'Add A Condition', 'storeengine' ) }
				onClick={ () => setOpenModal( true ) }
				preset="blue"
			/>

			<ReactModal
				title={ __( 'Add A Condition', 'storeengine' ) }
				isOpen={ openModal }
				isEnabledHeader={ true }
				onRequestClose={ () => setOpenModal( false ) }
				suffix="display-conditions"
				size="small"
			>
				<ModalFormInner
					loading={ loading }
					loadProductOptions={ loadProductOptions }
					pricesDefaultOptions={ pricesDefaultOptions }
					productsDefaultOptions={ productsDefaultOptions }
					loadProductPricesOptions={ loadProductPricesOptions }
					setOpenModal={ setOpenModal }
					previewList={ previewList }
					setPreviewList={ setPreviewList }
				/>
			</ReactModal>
		</div>
	);
};

export default DisplayConditions;
