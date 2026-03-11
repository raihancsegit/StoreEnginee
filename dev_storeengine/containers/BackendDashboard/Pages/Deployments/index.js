import React, { useEffect, useState } from 'react';
import { __ } from '@wordpress/i18n';
import TopBar from '@Components/TopBar';
import SubTopBar from '@Components/SubTopBar';
import GetHelp from '@Components/GetHelp';
import DeploymentsCard from './DeploymentsCard';
import Pagination from '@Components/Pagination';
import Search from '@Components/Search';
import CustomTableMessage from '@Components/Oops/CustomTableMessage';
import { useLocationQuery } from '@Hooks';
import { prepare_admin_route_path } from '@Utils/helper';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { fetchAllDeployments } from '@Redux/Slices/deploymentsSlice/deploymentsSlice';
import Preloader from '@Components/Loader/Preloader';

import './styles.scss';

const Deployments = () => {
	/** @member {DeploymentItemStore} */
	const deployments = useSelector( ( state ) => state.deployments );
	const dispatch = useDispatch();
	const navigate = useNavigate();
	const location = useLocationQuery();

	const deployment_id = location.getValue( 'id', null, null, 'number' );
	const perPage = location.getValue( 'perPage', deployments.rowsPerPage );
	const searchText = location.getValue( 'search', '' );
	const urlPage = Math.max( 1, location.getValue( 'page_no', 1 ) );
	const [ dataFetchingStatus, setDataFetchingStatus ] = useState(
		! deployments?.data?.length
	);

	const handleNavigate = ( page = 1, per_page = 10, search = '' ) => {
		navigate(
			prepare_admin_route_path( 'storeengine-deployments', {
				page,
				per_page,
				search,
			} )
		);
	};

	const handleTableDataFetch = async (
		page = 1,
		per_page = 10,
		search = '',
		deployment_id = null
	) => {
		setDataFetchingStatus( true );
		await dispatch(
			fetchAllDeployments( { page, per_page, search, deployment_id } )
		);
		setDataFetchingStatus( false );
	};
	useEffect( () => {
		( async () => {
			if (
				deployments?.data.length <= 1 ||
				perPage !== deployments.rowsPerPage ||
				urlPage !== deployments.page ||
				searchText !== deployments.search
			) {
				await handleTableDataFetch(
					urlPage,
					perPage,
					searchText,
					deployment_id
				);
			}
		} )();
	}, [ urlPage, perPage, searchText, deployment_id ] );

	const handlePageChange = ( page, perPage ) => {
		handleNavigate( page, perPage, searchText );
	};

	const searchHandler = ( value ) => {
		handleNavigate( urlPage, perPage, value );
	};

	return (
		<>
			<TopBar
				title={ __( 'Deployment', 'storeengine' ) }
				render={ () => <GetHelp filterText={ [ 'deployments' ] } /> }
			/>
			<SubTopBar heading={ __( 'Deployment', 'storeengine' ) }>
				<Search
					placeholder={ __( 'Search deployments…', 'storeengine' ) }
					defaultValue={ searchText }
					onSearchHandler={ searchHandler }
				/>
			</SubTopBar>
			<div className="storeengine-deployment">
				{ dataFetchingStatus ? (
					<Preloader />
				) : deployments?.data?.length > 0 ? (
					<div className="storeengine-deployment-card-container">
						{ deployments?.data?.map( ( item ) => (
							<DeploymentsCard
								hasDeploymentId={ deployment_id === item?.id }
								key={ item?.id }
								item={ item }
							/>
						) ) }
					</div>
				) : (
					<CustomTableMessage
						title={ __(
							'Please, First create a downloadable (digital) product with `Download Type` type versioned.',
							'storeengine'
						) }
					/>
				) }
			</div>
			{ deployments.totalItems > deployments.rowsPerPage && (
				<Pagination
					totalItems={ deployments.totalItems }
					currentPageNumber={ urlPage }
					rowsPerPage={ deployments.rowsPerPage }
					fetchHandler={ handlePageChange }
				/>
			) }
		</>
	);
};

export default Deployments;
