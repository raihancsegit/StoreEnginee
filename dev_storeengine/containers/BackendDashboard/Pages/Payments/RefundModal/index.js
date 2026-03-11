import React, { useEffect, useState } from 'react';
import { __, sprintf } from '@wordpress/i18n';
import Button from '@Components/Button';
import Text from '@Components/Formik/Text';
import ReactModal from '@Components/Modal/ReactModal';
import { Field, useFormikContext } from 'formik';
import { makeRequest2 } from '@Utils/helper';
import Number from '@Components/Formik/Number';
import Label from '@Components/Formik/Label';
import { useDispatch } from 'react-redux';
import { showNotification } from '@Redux/Slices/notificationSlice/notificationSlice';
import SwitchControl from '@Components/Formik/Checkbox/SwitchControl';
import Tooltip from '@Components/Tooltip';
import { applyRefund } from '@Redux/Slices/paymentsSlice/paymentsSlice';

import '../styles.scss';

const referralOptions = [
	{
		label: __( 'Full refund', 'storeengine' ),
		value: 'full',
	},
	{
		label: __( 'Partial refund', 'storeengine' ),
		value: 'partial',
	},
];

const RefundModal = ( { row, isOpen, setIsOpen } ) => {
	const [ selectedRefundType, setSelectedRefundType ] = useState( '' );
	const [ maxRefund, setMaxRefund ] = useState( 0 );
	const [ orderStatus, setOrderStatus ] = useState( '' );

	const { values, setFieldValue, setValues } = useFormikContext();
	const dispatch = useDispatch();

	// useEffect(() => {
	// 	if (row?.status) {
	// 		setOrderStatus(row.status);
	// 	}
	// }, [row]);

	const resetForm = () => {
		const possibleMaxRefund = row.total_amount - row.refunded_amount;
		setSelectedRefundType( '' );
		setFieldValue( 'refund_type', 'full' );
		//setRefundAmount( possibleMaxRefund );
		setMaxRefund( possibleMaxRefund );
		setFieldValue( 'refund_amount', possibleMaxRefund );
		setFieldValue( 'api_refund', false );
		setFieldValue( 'reason', '' );
	};

	const handleCloseModal = () => {
		resetForm();
		setIsOpen( false );
	};

	const handleApplyRefund = async () => {
		//logic & ajax call
		const payload = {
			order_id: row.id,
			refund_type: values?.refund_type,
			refund_amount: values?.refund_amount,
			refund_reason: values?.reason,
			api_refund: values?.api_refund,
			refunded_amount: row.refunded_amount,
		};

		try {
			await makeRequest2( 'refund', payload ).then( ( response ) => {
				dispatch(
					showNotification( {
						message: __( 'Refund Successful.', 'storeengine' ),
						isShow: true,
						type: 'success',
					} )
				);
				handleCloseModal();
				// setOrderStatus(response?.status);
				dispatch( applyRefund( response ) );
			} );
		} catch ( err ) {
			dispatch(
				showNotification( {
					message: err,
					isShow: true,
					type: 'error',
				} )
			);
		}
	};

	return (
		<>
			<ReactModal
				title={ __( 'Add Refund', 'storeengine' ) }
				isOpen={ isOpen }
				isEnabledHeader={ true }
				onRequestClose={ handleCloseModal }
				suffix="add-refund"
				size="small"
			>
				<div className="storeengine-react-modal__content--details storeengine-m-0 storeengine-mb-6">
					{ row.gateway_can_refund_order && (
						<div className="storeengine-checkbox-wrap storeengine-mb-6">
							<div className="storeengine-title-container">
								<label
									htmlFor="api_refund"
									className="storeengine-title-subtitle"
								>
									<span className="storeengine-title">
										{ sprintf(
											// translators: %s. Gateway name
											__(
												'Refund Via Payment Gateway: “%s”',
												'storeengine'
											),
											row.gateway_name
										) }
									</span>
								</label>
							</div>
							<div className="storeengine-radio-container">
								<Field
									id="api_refund"
									type="checkbox"
									name="api_refund"
									component={ SwitchControl }
									value={ values.api_refund }
									onChange={ () =>
										setFieldValue(
											'api_refund',
											! values.api_refund
										)
									}
								/>
							</div>
						</div>
					) }
					<div
						className="refund-options storeengine-mb-6 storeengine-flex-column"
						style={ { gap: '5px' } }
					>
						{ referralOptions.map( ( item, index ) => (
							<label
								className="storeengine-radio-option"
								htmlFor={ `refund_type-${ index }` }
								key={ index }
							>
								<Field
									id={ `refund_type-${ index }` }
									name="refund_type"
									type="radio"
									value={ item.value }
									onClick={ () => {
										setSelectedRefundType( item.value );
										if ( item.value === 'full' ) {
											setFieldValue(
												'refund_amount',
												maxRefund
											);
										}
									} }
								/>
								<span className="storeengine-sub-title-bold storeengine-mr-2">
									{ item.label }
								</span>
							</label>
						) ) }
					</div>
					<Number
						title={ __( 'Refund amount', 'storeengine' ) }
						name="refund_amount"
						prefix="refund_amount"
						currency={ row.currency }
						min={ 0.1 }
						max={ maxRefund ? maxRefund : null }
						isDisabled={ selectedRefundType !== 'partial' }
						onChange={ ( value ) =>
							setFieldValue( 'refund_amount', value )
						}
					/>
					<Text
						title={ __( 'Refund Reason', 'storeengine' ) }
						name="reason"
						tooltip={ __(
							'Note: The refund reason will be visible to the customer.',
							'storeengine'
						) }
						autocomplete="none"
					/>

					{ ! row.gateway_can_refund_order || ! values.api_refund ? (
						<div
							className="storeengine-notice storeengine-notice--warning"
							style={ { marginBottom: 0 } }
							role="alert"
							aria-live="polite"
						>
							<h4
								className="storeengine-notice--heading"
								style={ { marginBottom: '14px' } }
							>
								<span
									className="storeengine-notice--icon storeengine-icon storeengine-icon--info"
									aria-hidden={ true }
								/>
								{ __(
									'Manual Refund Required',
									'storeengine'
								) }
							</h4>
							<div className="storeengine-notice--content">
								<div className="storeengine-notice--message">
									<p>
										{ __(
											'This action does not process the actual payment refund. You must manually issue the refund through your payment gateway afterwards.',
											'storeengine'
										) }
									</p>
								</div>
							</div>
						</div>
					) : null }
					{ row.gateway_can_refund_order && values.api_refund ? (
						<div
							className="storeengine-notice storeengine-notice--info"
							style={ { marginBottom: 0 } }
							role="alert"
							aria-live="polite"
						>
							<h4
								className="storeengine-notice--heading"
								style={ { marginBottom: '14px' } }
							>
								<span
									className="storeengine-notice--icon storeengine-icon storeengine-icon--info"
									aria-hidden={ true }
								/>
								{ __(
									'Refund Processing Time',
									'storeengine'
								) }
							</h4>
							<div className="storeengine-notice--content">
								<div className="storeengine-notice--message">
									<p>
										{ sprintf(
											// translators: %s. Gateway name
											__(
												'Refunds may take several days to appear on a customer’s statement, depending on the gateway’s policy. Please refer to the %s documentation for details.',
												'storeengine'
											),
											row.gateway_name
										) }
									</p>
								</div>
							</div>
						</div>
					) : null }
				</div>
				<div
					className="storeengine-react-modal__footer"
					style={ { alignItems: 'center' } }
				>
					<Button
						label={ __( 'Cancel', 'storeengine' ) }
						type="button"
						preset="border-blue"
						onClick={ handleCloseModal }
					/>
					<Button
						type="button"
						label={
							row.gateway_can_refund_order && values.api_refund
								? sprintf(
										// translators: %s. Gateway name
										__( 'Refund via %s', 'storeengine' ),
										row.gateway_name
								  )
								: __( 'Refund manually', 'storeengine' )
						}
						onClick={ handleApplyRefund }
					/>
				</div>
			</ReactModal>
		</>
	);
};

export default RefundModal;
