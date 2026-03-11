import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import StatusCard from './../components/StatusCard';
import Preloader from '@Components/Loader/Preloader';
import Button from '@Components/Button';
import { __ } from '@wordpress/i18n';
import { getStoreEngineStatus } from '@Redux/Slices/toolsSlice/toolsSlice';
import { useLocationQuery } from '@Hooks';
import { useNavigate } from 'react-router-dom';
import { get_route_path } from '@Utils/helper';

const tabs = [
	{
		label: __( 'WordPress Environment', 'storeengine' ),
		value: 'wordpress',
	},
	{
		label: __( 'Server Environment', 'storeengine' ),
		value: 'server',
	},
];

const StoreEngineStatus = () => {
	const status = useSelector( ( state ) => state.tools.status );
	const [ isFetchStatus, setFetchStatus ] = useState(
		! status?.wordpress?.length || ! status?.server?.length
	);
	const dispatch = useDispatch();

	const navigate = useNavigate();
	const location = useLocationQuery();
	const section = location.getValue(
		'section',
		'wordpress',
		tabs.map( ( t ) => t.value )
	);

	useEffect( () => {
		navigate(
			get_route_path( {
				page: 'storeengine-tools',
				path: 'status',
				section,
			} ),
			{ replace: true }
		);
	}, [ section ] );

	useEffect( () => {
		( async () => {
			if ( ! status?.wordpress?.length || ! status?.server?.length ) {
				setFetchStatus( true );
				await dispatch( getStoreEngineStatus() );
				setFetchStatus( false );
			}
		} )();
	}, [] );

	return (
		<div className="storeengine-tools-page--status">
			<h3 className="storeengine-heading">
				{ __( 'Status', 'storeengine' ) }
			</h3>
			{ isFetchStatus ? (
				<div className="storeengine-tools-page__loader">
					<Preloader />
				</div>
			) : (
				<>
					<div className="storeengine-tools-page__tabs">
						{ tabs.map( ( tab ) => (
							<Button
								key={ tab.value }
								className={ `storeengine-tools-tab ${
									section === tab.value
										? 'is-storeengine-active'
										: 'is-storeengine-default'
								}` }
								label={ tab.label }
								onClick={ () => {
									navigate(
										get_route_path( {
											page: 'storeengine-tools',
											path: 'status',
											section: tab.value,
										} ),
										{ replace: true }
									);
								} }
							/>
						) ) }
					</div>
					<div className="storeengine-tools-page--status__item">
						<div className="storeengine-tools-page--status__item__container">
							{ status[ section ].map(
								( { label, value, hint }, index ) => (
									<StatusCard
										key={ index }
										title={ label }
										value={ value }
										hint={ hint }
									/>
								)
							) }
						</div>
					</div>
				</>
			) }
		</div>
	);
};

export default StoreEngineStatus;
