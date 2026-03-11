import React, { useEffect } from 'react';
import { __, sprintf } from '@wordpress/i18n';
import { copyToClipboard } from '@Utils/helper';
import Text from '@Components/Formik/Text';
import Button from '@Components/Button';
import { showNotification } from '@Redux/Slices/notificationSlice/notificationSlice';
import { useDispatch } from 'react-redux';
import { useFormikContext } from 'formik';

import '../styles.scss';

const General = ( { ID } ) => {
	const dispatch = useDispatch();
	const { values, setFieldValue } = useFormikContext();
	const handleCopy = () => {
		const couponCode = values.meta._storeengine_coupon_name;

		copyToClipboard( couponCode );
		// translators: %s: Coupon code
		dispatch(
			showNotification( {
				message: sprintf(
					__( 'Coupon code "%s" copied to clipboard', 'storeengine' ),
					couponCode
				),
				isShow: true,
				type: 'success',
			} )
		);
	};

	const handleGenerateRandomCode = ( size = 8 ) => {
		const urlAlphabet = 'MSOP0123456789ABCDEFGHNRVQUKYTJLZXIW';
		let code = '';

		while ( code.length < size ) {
			code += urlAlphabet[ ( Math.random() * 36 ) | 0 ];
		}

		setFieldValue( 'meta._storeengine_coupon_name', code );

		if ( ! values?.title ) {
			setFieldValue( 'title', code );
		}
	};

	useEffect( () => {
		if (
			! ID &&
			( values?.meta?._storeengine_coupon_name ||
				values?.meta?._storeengine_coupon_name.trim() === '' )
		) {
			handleGenerateRandomCode();
		}
	}, [] );

	return (
		<div
			id="general"
			className="storeengine-content-section storeengine-content-section__general"
		>
			<p className="storeengine-heading">
				{ __( 'Coupon Details', 'storeengine' ) }
			</p>

			<div className="storeengine-flex storeengine-flex-gap-16 storeengine-flex-align-center">
				<Text
					title={ __( 'Coupon Name', 'storeengine' ) }
					prefix="product-title"
					placeholder={ __( 'Add title here', 'storeengine' ) }
					name="title"
					readOnly={ false }
				/>

				<Text
					title={ __( 'Coupon Code', 'storeengine' ) }
					prefix="product-title"
					placeholder={ __( 'Add coupon code here', 'storeengine' ) }
					name="meta._storeengine_coupon_name"
					readOnly={ false }
				/>

				<Button
					onClick={ handleCopy }
					preset="transparent"
					icon={
						<span
							className="storeengine-icon storeengine-icon--duplicate"
							aria-hidden={ true }
						/>
					}
					suffix="coupon-code"
					isDisabled={ ! values?.meta?._storeengine_coupon_name }
					ariaLabel={ __(
						'Copy coupon code to clipboard',
						'storeengine'
					) }
				/>
				<div className="storeengine-title storeengine-generate-coupon">
					<Button
						type="button"
						preset="transparent"
						onClick={ ( e ) => {
							e.preventDefault();
							handleGenerateRandomCode();
						} }
						label={ __( 'Generate Random Code', 'storeengine' ) }
					/>
				</div>
			</div>
		</div>
	);
};

export default General;
