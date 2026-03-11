import React, { useEffect, useState, useMemo } from 'react';
import TopBar from '@Components/TopBar';
import { __, _x, sprintf } from '@wordpress/i18n';
import { get_route_path } from '@Utils/helper';
import { getAnalytics } from '@Redux/Slices/analyticsSlice/analyticsSlice';
import { useDispatch, useSelector } from 'react-redux';
import GetHelp from '@Components/GetHelp';
import moment from 'moment';
import SalesGrowth from './components/SalesGrowth/SalesGrowth';
import OverviewCards from './components/OverviewCards/OverviewCard';
import FiltersHeader from './components/FiltersHeader/FiltersHeader';
import OrderAndProducts from './components/OrdersAndProducts';
import SupportLinks from './components/SupportLinks';
import WorldHeatMap from './components/WorldHeatMap';
import { useNavigate } from 'react-router-dom';
import { useLocationQuery } from '@Hooks';
import { showNotification } from '@Redux/Slices/notificationSlice/notificationSlice';
import TimeLineLabel from '@Components/TimeLineLabel';

import './styles.scss';

const Dashboard = () => {
	const [ filterType, setFilterType ] = useState( null );
	/** @member {DashboardAnalyticsData} analyticsData */
	const analyticsData = useSelector( ( state ) => state?.analytics.data );
	const dispatch = useDispatch();
	const navigate = useNavigate();
	const [ loading, setLoading ] = useState( true );

	const location = useLocationQuery();
	const dateFrom = location.getValue(
		'from',
		moment().add( -1, 'months' ).format( 'YYYY-MM-DD' ),
		null,
		'string'
	);
	const dateTo = location.getValue(
		'to',
		moment().format( 'YYYY-MM-DD' ),
		null,
		'string'
	);
	const compareDays = location.getValue( 'compare', 30, null, 'int' );

	const onUpdateFilter = ( filters ) => {
		navigate( get_route_path( { page: 'storeengine', ...filters } ) );
	};

	useEffect( () => {
		( async () => {
			if ( ! filterType ) {
				setFilterType( { from: dateFrom, to: dateTo } );
				return;
			}

			try {
				setLoading( true );
				await dispatch(
					getAnalytics( {
						from: dateFrom,
						to: dateTo,
						compare: compareDays,
					} )
				);
				setLoading( false );
			} catch ( e ) {
				dispatch(
					showNotification( {
						message: e,
						isShow: true,
						type: 'error',
					} )
				);
			} finally {
				setLoading( false );
			}
		} )();
	}, [ filterType, dateFrom, dateTo, compareDays ] );

	useEffect( () => {
		if ( ! filterType ) {
			return;
		}

		if ( 'custom' === filterType.from || 'custom' === filterType.to ) {
			return;
		}

		if ( dateFrom === filterType.from && dateTo === filterType.to ) {
			return;
		}

		onUpdateFilter( { ...filterType, compare: compareDays } );
	}, [ filterType, dateFrom, dateTo ] );

	const timeline = useMemo(
		() => <TimeLineLabel from={ dateFrom } to={ dateTo } />,
		[ dateFrom, dateTo ]
	);

	return (
		<>
			<TopBar
				title="Dashboard"
				render={ () => <GetHelp filterText={ [ 'analytics' ] } /> }
			/>
			<div className="storeengine-dashboard storeengine-page-content">
				<div className="storeengine-dashboard__subheading storeengine-mb-6">
					<h2 className="storeengine-title-bold">
						{ __( 'Dashboard', 'storeengine' ) }
					</h2>
					<p className="storeengine-dashboard__subheading--subtitle">
						{ sprintf(
							// translators: %s: Current user's display name.
							__( 'Welcome back %s', 'storeengine' ),
							window.StoreEngineGlobal.current_user_name
						) }
					</p>
				</div>
				<FiltersHeader
					filterType={ filterType }
					setFilterType={ setFilterType }
					from={ dateFrom }
					to={ dateTo }
					compare={ compareDays }
					onUpdateFilter={ onUpdateFilter }
					startDate={ window.StoreEngineGlobal.first_order }
				/>
				<OverviewCards
					stats={ analyticsData?.stats }
					compareDays={ compareDays }
					loading={ loading }
				/>
				<SalesGrowth
					growth_report={ analyticsData?.growth }
					timeline={ timeline }
					activation_status={ true }
					loading={ loading }
				/>
				<OrderAndProducts
					orders={ analyticsData?.recent_orders }
					products={ analyticsData?.top_products }
					timeline={ timeline }
				/>
				{ analyticsData?.heat_map && (
					<WorldHeatMap
						data={ analyticsData?.heat_map }
						timeline={ timeline }
					/>
				) }
				<SupportLinks />
			</div>
		</>
	);
};

export default Dashboard;
