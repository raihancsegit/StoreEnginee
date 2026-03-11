import React from 'react';
import RecentOrders from './RecentOrders';
import TopSellingProducts from './TopSellingProducts';

const OrderAndProducts = ( { orders, products, timeline } ) => {
	return (
		<div className="storeengine-dashboard-order-products storeengine-flex storeengine-flex-gap-24">
			<RecentOrders orders={ orders } />
			<TopSellingProducts products={ products } timeline={ timeline } />
		</div>
	);
};

export default OrderAndProducts;
