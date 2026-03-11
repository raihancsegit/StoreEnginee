import React, { useState } from 'react';
import { __, sprintf } from '@wordpress/i18n';
import { copyToClipboard } from '@Utils/helper';
import Text from '@Components/Formik/Text';
import Button from '@Components/Button';
import { showNotification } from '@Redux/Slices/notificationSlice/notificationSlice';
import { useDispatch } from 'react-redux';
import { useFormikContext } from 'formik';
import ReactModal from '@Components/Modal/ReactModal';
import './styles.scss';

const Coupon = ( { ID } ) => {
	const [ addCoupon, setAddCoupon ] = useState( false );
	const [ coupons, setCoupons ] = useState( [] );
	const dispatch = useDispatch();
	const { values } = useFormikContext();

	const handleCopy = ( couponCode ) => {
		copyToClipboard( couponCode );
		dispatch(
			showNotification( {
				message: sprintf(
					// translators: %s: Coupon code
					__( 'Coupon code "%s" copied to clipboard', 'storeengine' ),
					couponCode
				),
				isShow: true,
				type: 'success',
			} )
		);
	};

	const handleAddCoupon = () => {
		const couponName = values.meta._storeengine_coupon_name;
		if ( couponName ) {
			setCoupons( [ ...coupons, couponName ] );
			setAddCoupon( false );
		}
	};

	const handleRemoveCoupon = ( couponToRemove ) => {
		setCoupons( coupons.filter( ( coupon ) => coupon !== couponToRemove ) );
	};

	return (
		<div className="storeengine-flex storeengine-order-create-coupon">
			<Button
				label={ __( 'Add Coupon Code', 'storeengine' ) }
				icon={
					<span className="storeengine-icon storeengine-icon--add" />
				}
				preset="transparent"
				onClick={ () => setAddCoupon( true ) }
				suffix="add-coupon-code"
			/>

			{ coupons.length > 0 && (
				<>
					{ coupons.map( ( coupon, index ) => (
						<div key={ index } className="storeengine-flex">
							<span className="storeengine-title">
								{ coupon }
							</span>
							<Button
								icon={
									<span className="storeengine-icon storeengine-icon--duplicate" />
								}
								preset="transparent"
								onClick={ () => handleCopy( coupon ) }
								suffix="copy-coupon"
								border="gray"
							/>

							<Button
								label={ __( 'Remove', 'storeengine' ) }
								onClick={ () => handleRemoveCoupon( coupon ) }
								suffix="remove-coupon"
							/>
						</div>
					) ) }
				</>
			) }

			<ReactModal
				title={ __( 'Add Coupon Code', 'storeengine' ) }
				isOpen={ addCoupon }
				isEnabledHeader={ true }
				onRequestClose={ () => setAddCoupon( false ) }
				isLargeAvailable={ false }
				suffix="order-coupon"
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
				<Button
					label={ __( 'Add Coupon', 'storeengine' ) }
					onClick={ handleAddCoupon }
					// preset="primary"
					suffix="add-coupon"
				/>
			</ReactModal>
		</div>
	);
};

export default Coupon;
