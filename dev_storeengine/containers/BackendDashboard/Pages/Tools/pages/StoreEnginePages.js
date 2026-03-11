import React, { useEffect, useState } from 'react';
import { makeRequest2 } from '@Utils/helper';
import { useDispatch, useSelector } from 'react-redux';
import { showNotification } from '@Redux/Slices/notificationSlice/notificationSlice';
import StoreEnginePageTable from './../components/StoreEnginePageTable';
import Button from '@Components/Button';
import { __ } from '@wordpress/i18n';
import { getStoreEnginePages } from '@Redux/Slices/toolsSlice/toolsSlice';

const StoreEnginePages = () => {
	const [ isFetchPages, setIsFetchPages ] = useState( false );
	const [ isLoading, setIsLoading ] = useState( false );
	const pages = useSelector( ( state ) => state.tools.pages );
	const dispatch = useDispatch();

	useEffect( () => {
		( async () => {
			if ( ! pages.length ) {
				setIsFetchPages( true );
				await dispatch( getStoreEnginePages() );
				setIsFetchPages( false );
			}
		} )();
	}, [] );

	const reGeneratePageHandler = async () => {
		setIsLoading( true );
		try {
			await makeRequest2( 'regenerate_storeengine_pages' );
			dispatch(
				showNotification( {
					message: __( 'Successfully Re-Generate Pages.' ),
					isShow: true,
					type: 'success',
				} )
			);
			await dispatch( getStoreEnginePages() );
		} catch ( e ) {
			dispatch(
				showNotification( {
					message: e,
					isShow: true,
					type: 'error',
				} )
			);
		}
		setIsLoading( false );
	};

	return (
		<div className="storeengine-tools-page--storeengine-pages">
			<h3 className="storeengine-heading">
				{ __( 'StoreEngine Pages', 'storeengine' ) }
			</h3>
			<div className="storeengine-warning">
				<span className="storeengine-icon storeengine-icon--info-primary"></span>
				<span className="storeengine-warning--info">
					{ __(
						'This program will set up the remaining or missing Pages. Pages that have been established and configured will not be changed.',
						'storeengine'
					) }
				</span>
			</div>
			<div className="storeengine-tools-page-storeengine__body">
				<StoreEnginePageTable
					data={ pages }
					isFetchPages={ isFetchPages }
				/>
				<Button
					isLoading={ isLoading }
					suffix="regenerate"
					presets="purple"
					onClick={ reGeneratePageHandler }
					label={ __( 'Re-Generate Pages', 'storeengine' ) }
				/>
			</div>
		</div>
	);
};

export default StoreEnginePages;
