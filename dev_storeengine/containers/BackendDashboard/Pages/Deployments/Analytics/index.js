import React, { useEffect, useState, useMemo } from 'react';
import { __ } from '@wordpress/i18n';
import TopBar from '@Components/TopBar';
import SubTopBar from '@Components/SubTopBar';
import GetHelp from '@Components/GetHelp';
import FiltersHeader from './FiltersHeader';
import { useLocationQuery } from '@Hooks';
import moment from 'moment';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import StatsCard from './StatsCard';
import {
	fetchAllDeployments,
	getAnalytics,
} from '@Redux/Slices/deploymentsSlice/deploymentsSlice';
import GrowthAndStatusCharts from './GrowthAndStatusCharts';
import DeactivationFeedback from './DeactivationFeedback';
import { get_route_path } from '@Utils/helper';
import { showNotification } from '@Redux/Slices/notificationSlice/notificationSlice';
import Versions from './Versions';
import CountriesMapAndTable from './CountriesMapAndTable';
import TimeLineLabel from '@Components/TimeLineLabel';

import './styles.scss';

const Analytics = ( { product } ) => {
	/** @member {DeploymentItemStore} */
	const [ filterType, setFilterType ] = useState( null );
	// @TODO: Make the product dropdown searchable.
	const [ deploymentItems, setDeploymentItems ] = useState( [] );
	const deployments = useSelector( ( state ) => state.deployments );
	const [ fetched, setFetched ] = useState( false );
	const analyticsData = useSelector(
		( state ) => state?.deployments.analytics
	);
	const [ loading, setLoading ] = useState( false );
	const dispatch = useDispatch();
	const navigate = useNavigate();

	const onUpdateFilter = ( filters ) => {
		navigate(
			get_route_path( {
				page: 'storeengine-deployments',
				path: 'analytics',
				id: product,
				...filters,
			} )
		);
	};

	const location = useLocationQuery();
	//const filterType = location.getValue( 'type', 'current-month', null, 'string' );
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

	useEffect( () => {
		( async () => {
			if ( deployments?.data.length <= 1 && ! fetched ) {
				setLoading( true );
				await dispatch( fetchAllDeployments( { per_page: 100 } ) );
				setFetched( true );
				setLoading( false );
			}

			if ( deployments.data.length ) {
				setDeploymentItems(
					deployments.data.map( ( i ) => ( {
						label: i.product_name,
						value: i.id,
					} ) )
				);
			}
		} )();
	}, [ deployments.data ] );

	useEffect( () => {
		if ( ! product && StoreEngineGlobal.top_software_product ) {
			navigate(
				get_route_path( {
					page: 'storeengine-deployments',
					path: 'analytics',
					id: StoreEngineGlobal.top_software_product,
				} )
			);
		}
	}, [ product ] );

	useEffect( () => {
		( async () => {
			try {
				if ( ! product ) {
					return;
				}

				if ( ! filterType ) {
					setFilterType( { from: dateFrom, to: dateTo } );
				}

				await dispatch(
					getAnalytics( {
						id: product,
						from: dateFrom,
						to: dateTo,
						compare: compareDays,
					} )
				);
			} catch ( e ) {
				dispatch(
					showNotification( {
						message: error,
						isShow: true,
						type: 'error',
					} )
				);
				//navigate( prepare_admin_route_path( 'storeengine-deployments' ) );
			}
		} )();
	}, [ filterType, product, dateFrom, dateTo, compareDays ] );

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
		<div className="storeengine-analytics">
			<TopBar
				title={ __( 'Deployment Analytics', 'storeengine' ) }
				render={ () => (
					<GetHelp filterText={ [ 'deployment-analytics' ] } />
				) }
			/>
			<SubTopBar
				heading={ __( 'Deployment Analytics', 'storeengine' ) }
			/>
			<div className="storeengine-page-content storeengine-container-fluid">
				<FiltersHeader
					product={ product }
					filterType={ filterType }
					setFilterType={ setFilterType }
					from={ dateFrom }
					to={ dateTo }
					compare={ compareDays }
					onUpdateFilter={ onUpdateFilter }
					deploymentItems={ deploymentItems }
					startDate={
						window.StoreEngineGlobal.first_deploy_event ||
						window.StoreEngineGlobal.first_order
					}
				/>
				<StatsCard
					stats={ analyticsData?.stats }
					compareDays={ compareDays }
				/>
				<GrowthAndStatusCharts
					growth_report={ analyticsData?.growth_report }
					activation_status={ analyticsData?.activation_status }
					timeline={ timeline }
					loading={ loading }
				/>
				<DeactivationFeedback
					data={ analyticsData?.deactivation_feedback }
					timeline={ timeline }
					loading={ loading }
				/>
				<Versions
					data={ analyticsData?.version_report }
					timeline={ timeline }
					loading={ loading }
				/>
				<Versions
					data={ analyticsData?.sdk_version_report }
					timeline={ timeline }
					isSdkVersion
					loading={ loading }
				/>
				<CountriesMapAndTable
					data={ analyticsData?.heat_map || [] }
					timeline={ timeline }
				/>
			</div>
		</div>
	);
};

export default Analytics;
