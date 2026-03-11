import React from 'react';
import { useLocationQuery } from '@Hooks';

import Products from './Pages/Products';
import Orders from './Pages/Orders';
import OrderEditor from './Pages/Orders/OrderEditor';
import Attributes from './Pages/Attributes';
import Tag from './Pages/Tag';
import Coupons from './Pages/Coupons';
import Customers from './Pages/Customers';
import Settings from './Pages/Settings';
import Dashboard from './Pages/Dashboard';
import Notification from '@Components/Notification';
import Category from './Pages/Category';
import CreateCoupon from './Pages/Coupons/CreateCoupon';
import AddProduct from './Pages/Products/AddProduct';
import Tools from './Pages/Tools';
import Addons from './Pages/Addons';
import Payments from './Pages/Payments';
import UpdateSubscriptions from './Pages/Subscriptions/UpdateSubscriptions/index';
import Subscriptions from './Pages/Subscriptions';
import EditCustomer from './Pages/Customers/EditCustomer';
import Affiliate from './Pages/Affiliate';
import Clicks from './Pages/Affiliate/Clicks';
import Commissions from './Pages/Affiliate/Commissions';
import Payouts from './Pages/Affiliate/Payouts';
import AccessGroup from './Pages/AccessGroup';
import AccessGroupCreate from './Pages/AccessGroup/AccessGroupCreate';
import ScrollToTop from '../../components/ScrollToTop';
import Webhooks from './Pages/Webhooks';
import Licenses from './Pages/Licenses';
import Deployments from './Pages/Deployments';
import ManageDeployment from './Pages/Deployments/Manage';
import InstallationEvent from './Pages/Licenses/InstallationEvent';
import UsageLogs from './Pages/Licenses/UsageLogs';
import Analytics from '@Containers/BackendDashboard/Pages/Deployments/Analytics';
import AbandonedCarts from './Pages/AbandonedCarts';
import AbandonedCartDetails from './Pages/AbandonedCarts/AbandonedCartDetails';
import CreateOrderBumps from './Pages/OrderBumps/CreateOrderBumps';
import OrderBumps from './Pages/OrderBumps';
import AdminNotices from '@Components/AdminNotices';
import InstallmentsPlans from './Pages/InstallmentPlans';
import UpdatePlan from './Pages/InstallmentPlans/UpdatePlan';

export default function BackendDashboard() {
	const query = useLocationQuery();

	const renderSwitch = ( page, id, action, path ) => {
		switch ( page ) {
			case 'storeengine':
				return <Dashboard />;
			case 'storeengine-products':
				if ( id || action ) {
					return <AddProduct id={ id } />;
				} else if ( 'category' === path ) {
					return <Category />;
				} else if ( 'tags' === path ) {
					return <Tag />;
				} else if ( 'attributes' === path ) {
					return <Attributes />;
				}
				return <Products />;
			case 'storeengine-orders':
				if ( ! path && ( id || action ) ) {
					return <OrderEditor ID={ id } />;
				} else if ( 'abandoned-cart' === path ) {
					if ( id || action ) {
						return <AbandonedCartDetails ID={ id } />;
					}
					return <AbandonedCarts />;
				}
				return <Orders />;
			case 'storeengine-order-bumps':
				if ( id || action ) {
					return <CreateOrderBumps ID={ id } />;
				}
				return <OrderBumps />;
			case 'storeengine-coupons':
				if ( id || action ) {
					return <CreateCoupon id={ id } />;
				}
				return <Coupons />;
			case 'storeengine-customers':
				if ( id || action ) {
					return <EditCustomer ID={ id } />;
				}
				return <Customers />;
			case 'storeengine-payments':
				return <Payments />;
			case 'storeengine-subscriptions':
				if ( id || action ) {
					return <UpdateSubscriptions id={ id } />;
				}
				return <Subscriptions />;
			case 'storeengine-installment-plans':
				if ( id || action ) {
					return <UpdatePlan ID={ id } />;
				}
				return <InstallmentsPlans />;
			case 'storeengine-addons':
				return <Addons />;
			case 'storeengine-tools':
				return <Tools />;
			case 'storeengine-settings':
				return <Settings />;
			case 'storeengine-affiliates':
				if ( 'clicks' === path ) {
					return <Clicks />;
				} else if ( 'commissions' === path ) {
					return <Commissions />;
				} else if ( 'payouts' === path ) {
					return <Payouts />;
				}
				return <Affiliate />;
			case 'storeengine-webhooks':
				return <Webhooks />;
			case 'storeengine-membership_rules':
				if ( id || action ) {
					return <AccessGroupCreate id={ id } action={ action } />;
				}
				return <AccessGroup />;
			case 'storeengine-deployments':
				if ( id && 'versions' === path ) {
					return <ManageDeployment id={ id } />;
				}
				if ( 'analytics' === path ) {
					return <Analytics product={ id } />;
				}

				return <Deployments />;
			case 'storeengine-manage-licenses':
				if ( id || action ) {
					return <Licenses />;
				} else if ( 'installation-events' === path ) {
					return <InstallationEvent />;
				} else if ( 'usage-logs' === path ) {
					return <UsageLogs />;
				}
				return <Licenses />;
			default:
				return null;
		}
	};

	const page = query.getValue( 'page', null, null, 'string' );
	const path = query.getValue( 'path', null, null, 'string' );
	const id = query.getValue( 'id', null, null, 'id' );
	const action = query.getValue( 'action', null, null, 'string' );

	let transitionKey = `${ page }-${ path }-${ id }-${ action }`;

	if ( page === 'storeengine-settings' || page === 'storeengine-tools' ) {
		transitionKey = page;
	}

	return (
		<>
			<AdminNotices />
			<Notification />
			<div className="storeengine-page-transition" key={ transitionKey }>
				{ renderSwitch( page, id, action, path ) }
			</div>
		</>
	);
}
