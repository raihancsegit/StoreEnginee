import React, { useState } from 'react';
import { __ } from '@wordpress/i18n';
import Button from '@Components/Button';
import ReactModal from '@Components/Modal/ReactModal';
import { Field, useFormikContext } from 'formik';
import { makeRequest } from '@Utils/helper';
import Number from '@Components/Formik/Number';

const RefundModal = () => {
	const [ isOpen, setIsOpen ] = useState( false );
	const [ selectedRefundType, setSelectedRefundType ] = useState( '' );
	const [ refundAmount, setRefundAmount ] = useState();
	const { values } = useFormikContext();

	const referralOptions = [
		{
			label: __( 'Full refund', 'storeengine' ),
			value: 'full',
		},
		// {
		// 	label: __( 'Full refund(excluding gateway fees)', 'storeengine' ),
		// 	value: 'egf',
		// },
		{
			label: __( 'Partial refund', 'storeengine' ),
			value: 'partial',
		},
	];

	const handleApplyRefund = () => {
		//logic & ajax call
		const temp = {
			order_id: values?.ID,
			refund_type: values?.refund_type,
			amount: values?.refund_amount,
		};

		makeRequest( 'refund', temp ).then( ( response ) => {
			if ( response.data.success ) {
				// setFieldValue( 'refundType', filteredPurchaseItems );
				// setFieldValue( 'refundAmount', cart_subtotal );
			}
		} );
		// setIsOpen( false );
	};
	return (
		<>
			<Button
				label={ __( 'Refund', 'storeengine' ) }
				onClick={ () => setIsOpen( true ) }
				suffix="payment-add-refund"
				preset="red"
			/>

			<ReactModal
				title={ __( 'Add Refund', 'storeengine' ) }
				isOpen={ isOpen }
				isEnabledHeader={ true }
				onRequestClose={ () => setIsOpen( false ) }
				suffix="shipping-address"
				size="small"
			>
				<p className="storeengine-react-modal__content--statement">
					Refunds take 5-10 days to appear on a customers statement.
				</p>

				<div className="storeengine-react-modal__content--details">
					{ referralOptions.map( ( item, index ) => (
						<label
							className="storeengine-radio-option"
							key={ index }
							htmlFor={ `refund_type-${ index }` }
						>
							<Field
								id={ `refund_type-${ index }` }
								name="refund_type"
								type="radio"
								value={ item.value }
								onClick={ () =>
									setSelectedRefundType( item.value )
								}
							/>
							<span className="storeengine-sub-title-bold storeengine-mr-2">
								{ item.label }
							</span>
						</label>
					) ) }
					{ selectedRefundType === 'partial' && (
						<Number
							title={ __( 'Refund amount', 'storeengine' ) }
							placeholder=""
							name="refund_amount"
							prefix="refund_amount"
							currency
							value={ refundAmount }
							onChange={ ( value ) => setRefundAmount( value ) }
						/>
					) }
				</div>

				<div className="storeengine-react-modal__footer">
					<Button
						type="button"
						onClick={ () => setIsOpen( false ) }
						preset="border-blue"
						label={ __( 'Cancel', 'storeengine' ) }
					/>
					<Button
						type="button"
						label={ __( 'Apply', 'storeengine' ) }
						onClick={ handleApplyRefund }
					/>
				</div>
			</ReactModal>
		</>
	);
};

export default RefundModal;
