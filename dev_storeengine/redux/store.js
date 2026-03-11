import { configureStore } from '@reduxjs/toolkit';
// reducers
import notificationReducer from './Slices/notificationSlice/notificationSlice';
import adminNoticeReducer from './Slices/adminNoticeSlice/adminNoticeSlice';
import menuReducer from './Slices/menuSlice/menuSlice';
import addonReducer from './Slices/addonSlice/addonSlice';
import settingsReducer from './Slices/settingsSlice/settingsSlice';
import toolsReducer from './Slices/toolsSlice/toolsSlice';
import accessGroupsReducer from './Slices/accessGroupsSlice/accessGroupsSlice';
import affiliatesReducer from './Slices/affiliatesSlice/affiliatesSlice';
import referralReducer from './Slices/referralsSlice/referralsSlice';
import commissionsReducer from './Slices/commissionsSlice/commissionsSlice';
import payoutsReducer from './Slices/payoutsSlice/payoutsSlice';
import couponsReducer from './Slices/couponsSlice/couponsSlice';
import paymentsReducer from './Slices/paymentsSlice/paymentsSlice';
import analyticsReducer from './Slices/analyticsSlice/analyticsSlice';
import userReducer from './Slices/userSlice/userSlice';
import clicksReducer from './Slices/clicksSlice/clicksSlice';
import webHookReducer from './Slices/webHookSlice/webHookSlice';
import subscriptionsReducer from './Slices/subscriptionSlice/subscriptionSlice';
import productReducer from './Slices/productsSlice/productsSlice';
import categoryReducer from './Slices/categorySlice/categorySlice';
import tagReducer from './Slices/tagsSlice/tagsSlice';
import attributesReducer from './Slices/attributesSlice/attributesSlice';
import ordersReducer from './Slices/ordersSlice/ordersSlice';
import installmentPlansReducer from './Slices/installmentPlansSlice/installmentPlansSlice';
import customersReducer from './Slices/customersSlice/customersSLice';
import pricesReducer from './Slices/pricesSlice/pricesSlice';
import licensesReducer from './Slices/licensesSlice/licensesSlice';
import installationEventsReducer from './Slices/installationEventsSlice/installationEventsSlice';
import deploymentVersionsReducer from './Slices/deploymentVersionsSlice/deploymentVersionsSlice';
// import upgradeToProReducer from "./Slices/upgradeToProSlice/upgradeToProSlice";
import deploymentsReducers from './Slices/deploymentsSlice/deploymentsSlice';
import usageLogsReducers from './Slices/usageLogsSlice/usageLogsSlice';
import abandonedCartReducers from './Slices/abandonedCartSlice/abandonedCartSlice';
import orderBumpsReducers from './Slices/orderBumsSlice/orderBumsSlice';

import logger from 'redux-logger';

let middleware = [];

if ( process.env.NODE_ENV !== 'production' ) {
	middleware = [ logger ];
}

const store = configureStore( {
	reducer: {
		abandonedCarts: abandonedCartReducers,
		accessGroups: accessGroupsReducer,
		analytics: analyticsReducer,
		referrals: referralReducer,
		payouts: payoutsReducer,
		payments: paymentsReducer,
		subscriptions: subscriptionsReducer,
		coupons: couponsReducer,
		commissions: commissionsReducer,
		affiliates: affiliatesReducer,
		settings: settingsReducer,
		clicks: clicksReducer,
		adminmenu: menuReducer,
		tools: toolsReducer,
		addons: addonReducer,
		notification: notificationReducer,
		adminNotice: adminNoticeReducer,
		user: userReducer,
		webHooks: webHookReducer,
		products: productReducer,
		categories: categoryReducer,
		tags: tagReducer,
		attributes: attributesReducer,
		orders: ordersReducer,
		installmentPlans: installmentPlansReducer,
		orderBumps: orderBumpsReducers,
		customers: customersReducer,
		prices: pricesReducer,
		licenses: licensesReducer,
		installationEvents: installationEventsReducer,
		deploymentVersions: deploymentVersionsReducer,
		deployments: deploymentsReducers,
		usageLogs: usageLogsReducers,
		// upgradeToPro: upgradeToProReducer,
	},
	middleware: ( getDefaultMiddleware ) =>
		getDefaultMiddleware().concat( ...middleware ),
} );

export default store;
