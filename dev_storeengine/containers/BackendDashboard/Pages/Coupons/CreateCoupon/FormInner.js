import React from 'react';
import General from './Options/General';
import Duration from './Options/Duration';
import Amount from './Options/Amount';
import Redemptions from './Options/Redemptions';
import MinimumPurchase from './Options/MinimumPurchase';
import WhoCanUse from './Options/WhoCanUse';
import { Form } from 'formik';
import { __ } from '@wordpress/i18n';
import SubTopBar from '@Components/SubTopBar';

import './styles.scss';
import SpecificProduct from './Options/SpecificProduct';

const FormInner = ( { ID } ) => {
	return (
		<div className="storeengine-page-content storeengine-page-content__coupon">
			<SubTopBar heading={ __( 'Create Coupon', 'storeengine' ) } />

			<Form className="storeengine-page-content--coupon-list">
				<div className="storeengine-page-content__left">
					<General ID={ ID } />
					<MinimumPurchase />
					{ /* <CouponProductManager /> */ }
					<Duration />
					<SpecificProduct />
				</div>
				<div className="storeengine-page-content__right">
					<Amount />
					<Redemptions />
					<WhoCanUse />
				</div>
			</Form>
		</div>
	);
};

export default FormInner;
