import React, { useState, useEffect } from 'react';
import TopBar from '@Components/TopBar';
import { sprintf, __ } from '@wordpress/i18n';
import SubTopBar from '@Components/SubTopBar';
import GetHelp from '@Components/GetHelp';
import VersionsTable from './VersionsTable';
import Button from '@Components/Button';
import { useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { createDeploymentVersion } from '@Redux/Slices/deploymentVersionsSlice/deploymentVersionsSlice';
import { Link } from 'react-router-dom';
import { getDeployment } from '@Redux/Slices/deploymentsSlice/deploymentsSlice';
import { createInterpolateElement } from '@wordpress/element';
import { get_route_path } from '@Utils/helper';
import DeploymentSettings from '../DeploymentsSetting';
import Preloader from '@Components/Loader/Preloader';
import { showNotification } from '@Redux/Slices/notificationSlice/notificationSlice';
import Tooltip from '@Components/Tooltip';
import { useClipboard } from '@Hooks';

const ManageDeployment = ( { id } ) => {
	/** @member {DeploymentItemStore} */
	const deployments = useSelector( ( state ) => state.deployments );
	const [ fileName, setFileName ] = useState( '' );
	const [ file, setFile ] = useState( null );
	const fileInputRef = useRef( null );
	const dispatch = useDispatch();
	const [ openSettingsModal, setOpenSettingsModal ] = useState( false );
	const [ currentDeployment, setCurrentDeployment ] = useState( null );
	const [ createDeploymentsLoading, setCreateDeploymentsLoading ] =
		useState( false );
	const { copy, isCopied } = useClipboard();

	const handleFileChange = async ( e ) => {
		if ( e?.target?.files?.length ) {
			const selectedFile = e.target.files[ 0 ];
			setFile( selectedFile );
			setFileName( selectedFile.name );
			setCreateDeploymentsLoading( true );
			const formData = new FormData();
			formData.append( 'file', selectedFile );
			formData.append( 'deployment_id', id );
			await dispatch( createDeploymentVersion( formData ) );
			setCreateDeploymentsLoading( false );
			setFile( null );
			setFileName( '' );
			fileInputRef.current.value = null;
		}
	};

	const handleAddVersionClick = ( e ) => {
		e.preventDefault();

		if ( fileInputRef.current ) {
			fileInputRef.current.click();
		}
	};

	useEffect( () => {
		( async () => {
			const currentItem = deployments.data.find( ( d ) => d.id === id );
			if ( currentItem ) {
				setCurrentDeployment( currentItem );
				return;
			}

			setCurrentDeployment(
				await dispatch( getDeployment( id ) ).then(
					( action ) => action.payload
				)
			);
		} )();
	}, [] );

	return (
		<>
			<TopBar
				title={ sprintf(
					// translators: %s Deployment/product name.
					__( 'Deployment: %s', 'storeengine' ),
					currentDeployment?.product_name
				) }
				render={ () => <GetHelp filterText={ [ 'deployments' ] } /> }
			/>
			<SubTopBar
				heading={ createInterpolateElement(
					__( 'Manage <ProductEditLink/> version', 'storeengine' ),
					{
						ProductEditLink: (
							<Link
								to={ get_route_path( {
									page: 'storeengine-products',
									id,
									action: 'edit',
								} ) }
							>
								{ currentDeployment?.product_name }
							</Link>
						),
					}
				) }
			>
				{ currentDeployment && currentDeployment.download && (
					<a
						className="storeengine-deployment-copy-link"
						href={ currentDeployment.download }
						target="_blank"
						onClick={ async ( e ) => {
							e.preventDefault();
							await copy( currentDeployment.download );
							// translators: %s: Coupon code
							dispatch(
								showNotification( {
									message: __(
										'Download link copied to clipboard.',
										'storeengine'
									),
									isShow: true,
									type: 'success',
								} )
							);
						} }
						rel="noreferrer"
					>
						<Tooltip
							icon="copy"
							style={ { '--bottom-position': '120%' } }
						>
							{ ! isCopied
								? __(
										'Click to copy the latest version download link.',
										'storeengine'
								  )
								: __( 'Link copied!', 'storeengine' ) }
						</Tooltip>
					</a>
				) }
				<Button
					suffix="add-version"
					type="button"
					icon={
						<span
							className="storeengine-icon storeengine-icon--add"
							aria-hidden={ true }
						/>
					}
					label={ __( 'Add New Version', 'storeengine' ) }
					preset="blue"
					onClick={ handleAddVersionClick }
					isLoading={ createDeploymentsLoading }
				/>
				<Button
					label={ __( 'Settings', 'storeengine' ) }
					icon={
						<span
							className="storeengine-icon storeengine-icon--setting"
							aria-hidden={ true }
						/>
					}
					preset="gray"
					border="gray"
					onClick={ () => setOpenSettingsModal( true ) }
					suffix="manage-settings"
				/>
				<DeploymentSettings
					openSettingsModal={ openSettingsModal }
					closeSettings={ setOpenSettingsModal }
					item={ currentDeployment }
				/>
				<input
					type="file"
					ref={ fileInputRef }
					className="storeengine-deployment--deploy-new-version"
					name="deploymentFile"
					accept="application/zip"
					onChange={ handleFileChange }
				/>
			</SubTopBar>
			<div className="storeengine-page-content storeengine-page-content--manage-version">
				<VersionsTable deployment_id={ id } />
			</div>
		</>
	);
};

export default ManageDeployment;
