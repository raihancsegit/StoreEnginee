import React from 'react';
import Details from './Options/Details';
import Price from './Options/Price';
import { Form, useFormikContext } from 'formik';
import { __ } from '@wordpress/i18n';
import ProductOrganize from './Options/ProductOrganize';
import SubTopBar from '@Components/SubTopBar';
import Publishing from './Options/Publishing';
// import BasicSEO from './Options/BasicSEO';
import Images from './Options/Images';
import Integration from './Options/Integration';
import Shipping from './Options/Shipping';
import VariantsAndLinked from './Options/VariantsAndLinked';
import PurchaseRedirect from './Options/PurchaseRedirect';
import { enable_after_purchase_redirect } from '@Utils/helper';

import './styles.scss';
import LinkedProducts from './Options/LinkedProducts';

const FormInner = ( { ID } ) => {
	const { values } = useFormikContext();
	return (
		<div className="storeengine-page-content">
			<SubTopBar
				heading={
					ID
						? __( 'Update Product', 'storeengine' )
						: __( 'Add New Product', 'storeengine' )
				}
				status={ values?.status ?? 'draft'}
			/>
			<Form className="storeengine-page-content--add-product">
				<div className="storeengine-page-content__left">
					<Details />
					<Price ID={ ID } />
					{ values.meta._storeengine_product_shipping_type ===
						'physical' && <VariantsAndLinked ID={ ID } /> }
					<Integration ID={ ID } />
				</div>
				<div className="storeengine-page-content__right">
					<Publishing />
					<Shipping />
					<ProductOrganize />
					<LinkedProducts />
					{ enable_after_purchase_redirect && <PurchaseRedirect /> }
					<Images />
				</div>
			</Form>
		</div>
	);
};

export default FormInner;
