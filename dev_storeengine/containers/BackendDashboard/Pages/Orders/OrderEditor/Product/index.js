import React, { useCallback, useState } from 'react';
import { __, sprintf } from '@wordpress/i18n';
import { useDispatch } from 'react-redux';
import { useFormikContext } from 'formik';
import { namespace, API, plugin_root_url, get_api_route } from '@Utils/helper';
import { showNotification } from '@Redux/Slices/notificationSlice/notificationSlice';
import debounce from 'just-debounce-it';
import PaymentSummary from '@Components/PaymentSummary';
import { getOrderInitialValues } from '../helper';
import PurchaseTable from '@Components/PurchaseTable';
import moment from 'moment';

import './styles.scss';

const renderPaymentIcon = ( method ) => {
	switch ( method ) {
		case 'cod':
			return (
				<img
					src={
						plugin_root_url +
						'assets/images/payment-methods/cod.svg'
					}
					alt="Cash on Delivery"
				/>
			);
		case 'check':
			return (
				<img
					src={
						plugin_root_url +
						'assets/images/payment-methods/check.svg'
					}
					alt="Take payments in person via checks. This offline gateway can also be useful to test purchases."
				/>
			);
		case 'bacs':
			return (
				<img
					src={
						plugin_root_url +
						'assets/images/payment-methods/bacs.svg'
					}
					alt="Direct bank transfer"
				/>
			);
		case 'stripe':
			return (
				<img
					src={
						plugin_root_url +
						'assets/images/payment-methods/stripe.svg'
					}
					alt="Stripe"
				/>
			);
		case 'paypal':
			return (
				<img
					src={
						plugin_root_url +
						'assets/images/payment-methods/paypal.svg'
					}
					alt="Paypal"
				/>
			);
		case 'razorpay':
			return (
				<img
					width={ 100 }
					src={
						plugin_root_url +
						'assets/images/payment-methods/razorpay-alt.svg'
					}
					alt="Razorpay"
				/>
			);
		case 'paddle':
			return (
				<img
					width={ 80 }
					src={
						plugin_root_url +
						'assets/images/payment-methods/paddle-alt.svg'
					}
					alt="Razorpay"
				/>
			);
		default:
	}
};

const Product = () => {
	const { values, setValues } = useFormikContext();
	const dispatch = useDispatch();
	const [ addCoupon, setAddCoupon ] = useState( false );
	const [ isVerifying, setIsVerifying ] = useState( false );

	const removeOrderItem = ( payload ) =>
		API.post(
			get_api_route( `order/${ values.ID }/order_item`, {
				context: 'edit',
			} ),
			payload,
			{ headers: { 'X-HTTP-Method-Override': 'DELETE' } }
		);

	const addOrderItem = ( payload ) =>
		API.post(
			get_api_route( `order/${ values.ID }/order_item`, {
				context: 'edit',
			} ),
			payload
		);

	const updateOrderItem = async ( { id, quantity } ) => {
		try {
			const { data } = await API.post(
				get_api_route( `order/${ values.ID }/order_item/${ id }`, {
					context: 'edit',
				} ),
				{ quantity }
			);
			setValues( getOrderInitialValues( data.id, [ data ] ) );
		} catch ( error ) {
			dispatch(
				showNotification( {
					message: error,
					isShow: true,
					type: 'error',
				} )
			);
		}
	};

	const addOrderItemProduct = async (
		price_id,
		variation = 0,
		quantity = 1
	) => {
		try {
			const { data } = await addOrderItem( {
				price_id,
				variation,
				quantity,
				type: 'product',
			} );
			setValues( getOrderInitialValues( data.id, [ data ] ) );
		} catch ( error ) {
			dispatch(
				showNotification( {
					message: error,
					isShow: true,
					type: 'error',
				} )
			);
		}
	};

	const addOrderItemCoupon = async ( code ) => {
		try {
			const { data } = await addOrderItem( { code, type: 'coupon' } );
			setValues( getOrderInitialValues( data.id, [ data ] ) );
		} catch ( error ) {
			dispatch(
				showNotification( {
					message: error,
					isShow: true,
					type: 'error',
				} )
			);
		}
	};

	const removeOrderItemProduct = async ( item_id ) => {
		try {
			const { data } = await removeOrderItem( { item_id } );
			setValues( getOrderInitialValues( data.id, [ data ] ) );
		} catch ( error ) {
			dispatch(
				showNotification( {
					message: error,
					isShow: true,
					type: 'error',
				} )
			);
		}
	};

	const removeCoupon = async ( item_id ) => {
		try {
			const { data } = await removeOrderItem( {
				item_id,
				type: 'coupon',
			} );
			setValues( getOrderInitialValues( data.id, [ data ] ) );
		} catch ( error ) {
			dispatch(
				showNotification( {
					message: error,
					isShow: true,
					type: 'error',
				} )
			);
		}
	};

	const handleAddCoupon = useCallback(
		debounce( async ( event ) => {
			if ( event.target.value && event.target.value.length >= 3 ) {
				setIsVerifying( true );
				await addOrderItemCoupon( event.target.value );
				event.target.value = '';
				setIsVerifying( false );
			}
		}, 1000 ),
		[ addOrderItemCoupon ]
	);

	return (
		<>
			<div className="storeengine-content-section">
				<div className="storeengine-order-details">
					<div className="storeengine-order-details__left-section">
						<div className="storeengine-order-details__order-id">
							{ __( 'Order ID: ' ) } { `#${ values?.ID }` }
						</div>
						{ values?.date_paid_gmt && (
							<time
								dateTime={ moment
									.utc( values?.date_paid_gmt )
									.local()
									.toISOString() }
							>
								{ sprintf(
									// translators: %1$s: Payment date, %2$s: Payment time.
									__(
										'Payment Confirmed on: %1$s at %2$s',
										'storeengine'
									),
									moment
										.utc( values?.date_paid_gmt )
										.local()
										.format( 'MMMM Do[,] YYYY' ),
									moment
										.utc( values?.date_paid_gmt )
										.local()
										.format( 'hh:mm A' )
								) }
							</time>
						) }
					</div>
					<div className="storeengine-order-details__right-section">
						<div className="">
							{ renderPaymentIcon( values?.payment_method ) }
						</div>
						<div className="storeengine-order-details__transaction-id">
							{ values?.transaction_id }
						</div>
					</div>
				</div>
				<PurchaseTable
					removeOrderItemProduct={ removeOrderItemProduct }
					addOrderItemProduct={ addOrderItemProduct }
					updateOrderItem={ updateOrderItem }
					currency={ values.currency }
				/>
			</div>

			<PaymentSummary
				removeCoupon={ removeCoupon }
				handleAddCoupon={ handleAddCoupon }
				isVerifying={ isVerifying }
				addCoupon={ addCoupon }
				setAddCoupon={ setAddCoupon }
				removeOrderItemProduct={ removeOrderItemProduct }
			/>
		</>
	);
};

export default Product;
