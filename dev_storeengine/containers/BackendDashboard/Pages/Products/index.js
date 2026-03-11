import React from 'react';
import Button from '@Components/Button';
import TopBar from '@Components/TopBar';
import { __ } from '@wordpress/i18n';
import ProductsTable from './ProductsTable';
import { get_route_path } from '@Utils/helper';
import SubTopBar from '@Components/SubTopBar';
import { Link } from 'react-router-dom';
import GetHelp from '@Components/GetHelp';

import './styles.scss';

const Products = () => {
	return (
		<>
			<TopBar
				title={ __( 'All Products', 'storeengine' ) }
				render={ () => <GetHelp filterText={ [ 'products' ] } /> }
			/>

			<SubTopBar heading={ __( 'Product', 'storeengine' ) }>
				<Link
					to={ get_route_path( {
						page: 'storeengine-products',
						action: 'new',
					} ) }
				>
					<Button
						type="button"
						label={ __( 'Add New Product', 'storeengine' ) }
						preset="blue"
						suffix="add-new-product"
					/>
				</Link>
			</SubTopBar>

			<div className="storeengine-page-content storeengine-page-content--product-page">
				<ProductsTable />
			</div>
		</>
	);
};

export default Products;
