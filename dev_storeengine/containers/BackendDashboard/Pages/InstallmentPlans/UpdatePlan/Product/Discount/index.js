import React, { useState } from 'react';
import { __ } from '@wordpress/i18n';
import Text from '@Components/Formik/Text';
import Number from '@Components/Formik/Number';
import Button from '@Components/Button';
import ReactModal from '@Components/Modal/ReactModal';

const Discount = ( { ID } ) => {
	const [ addDiscount, setAddDiscount ] = useState( false );

	return (
		<>
			<Button
				label={ __( 'Add Discount', 'storeengine' ) }
				icon={
					<span className="storeengine-icon storeengine-icon--add" />
				}
				preset="transparent"
				onClick={ () => setAddDiscount( ! addDiscount ) }
				suffix="add-coupon-code"
			/>

			<ReactModal
				title={ __( 'Add Discount', 'storeengine' ) }
				isOpen={ addDiscount }
				isEnabledHeader={ true }
				onRequestClose={ () => setAddDiscount( false ) }
				isLargeAvailable={ false }
				suffix="order-discount"
			>
				<div className="storeengine-flex">
					<Text
						title={ __( 'Coupon Name', 'storeengine' ) }
						prefix="product-title"
						placeholder="Add title here"
						name="title"
						readOnly={ false }
					/>
					<Text
						title={ __( 'Coupon Code', 'storeengine' ) }
						prefix="product-title"
						placeholder="Add coupon code here"
						name="meta._storeengine_coupon_name"
						readOnly={ false }
					/>
				</div>
				<Number
					title={ __( 'Payout Amount', 'storeengine' ) }
					name={ 'payout_amount' }
					placeholder={ 'Enter Amount' }
				/>
			</ReactModal>
		</>
	);
};

export default Discount;
