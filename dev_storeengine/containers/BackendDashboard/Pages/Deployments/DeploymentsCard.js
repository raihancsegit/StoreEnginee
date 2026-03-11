import React, { useEffect, useState } from 'react';
import { sprintf, __, _x } from '@wordpress/i18n';
import { Link } from 'react-router-dom';
import {
	copyToClipboard,
	get_route_path,
	prepare_admin_route_path,
} from '@Utils/helper';
import moment from 'moment';
import Button from '@Components/Button';
import { useNavigate } from 'react-router-dom';
import { useClipboard, useLocationQuery } from '@Hooks';
import DeploymentSettings from './DeploymentsSetting';
import { useDispatch } from 'react-redux';
import { showNotification } from '@Redux/Slices/notificationSlice/notificationSlice';
import Tooltip from '@Components/Tooltip';

/**
 * Deployment Card.
 *
 * @param {DeploymentItem} item
 * @param {boolean}        hasDeploymentId
 * @return {JSX.Element}
 */
const DeploymentsCard = ( { item, hasDeploymentId } ) => {
	const [ openSettingsModal, setOpenSettingsModal ] = useState( false );
	const { copy, isCopied } = useClipboard();
	const dispatch = useDispatch();

	const navigate = useNavigate();
	if ( ! item ) {
		return null;
	}

	useEffect( () => {
		if ( ! item?.product_type && hasDeploymentId ) {
			openSettings();
		}
	}, [ item?.product_type, hasDeploymentId ] );

	const location = useLocationQuery();
	const perPage = location.getValue( 'perPage', null, null, 'number' );
	const searchText = location.getValue( 'search', '' );
	const urlPage = Math.max( 1, location.getValue( 'page_no', 1 ) );

	const openSettings = () => {
		setOpenSettingsModal( true );
		navigate(
			prepare_admin_route_path( 'storeengine-deployments', {
				page: urlPage,
				per_page: perPage,
				search: searchText,
				id: item?.id,
			} )
		);
	};

	const closeSettings = () => {
		setOpenSettingsModal( false );
		navigate(
			prepare_admin_route_path( 'storeengine-deployments', {
				page: urlPage,
				per_page: perPage,
				search: searchText,
			} )
		);
	};
	return (
		<div className="storeengine-content-section">
			<div className="storeengine-deployment-card__header">
				<span className="storeengine-deployment-card__icon">
					<img
						src={ item?.icon.url || item?.thumbnail }
						alt={ item.product_name }
						className="storeengine-deployment-card__icon-img"
					/>
				</span>
				<span className="storeengine-deployment-card__version">
					{ item?.version }
				</span>
				{ item.download && (
					<a
						className="storeengine-deployment-card__link"
						href={ item.download }
						target="_blank"
						onClick={ async ( e ) => {
							e.preventDefault();
							await copy( item.download );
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
						<Tooltip icon="copy">
							{ ! isCopied
								? __(
										'Click to copy the latest version download link.',
										'storeengine'
								  )
								: __( 'Link copied!', 'storeengine' ) }
						</Tooltip>
					</a>
				) }
			</div>
			<div className="storeengine-deployment-card__content">
				<h3 className="storeengine-title">{ item.product_name }</h3>
				<div
					className="storeengine-deployment-card__description"
					dangerouslySetInnerHTML={ { __html: item.description } }
				/>
			</div>
			<div className="storeengine-deployment-card__deployment">
				<span className="storeengine-deployment-card__deployment-label">
					{ __( 'Deployed at: ', 'storeengine' ) }
					<span className="storeengine-deployment-card__deployment-time">
						{ item.deployed_at ? (
							<time
								dateTime={ moment
									.utc( item.deployed_at )
									.local()
									.format( 'YYYY-MM-DD HH:mm:ss' ) }
								dangerouslySetInnerHTML={ {
									__html: moment
										.utc( item.deployed_at )
										.local()
										.format(
											_x(
												'MMM DD, YYYY [at] h:mm A',
												'Moment.js supported date format for user-dashboard order date',
												'storeengine'
											)
										),
								} }
							/>
						) : (
							__( 'N/A', 'storeengine' )
						) }
					</span>
				</span>
			</div>
			<div className="storeengine-deployment-card__footer">
				<div className="storeengine-deployment-card__dual-btn">
					<div className="storeengine-flex storeengine-flex-gap-12">
						<Button
							preset="transparent"
							border="gray"
							onClick={ () => openSettings() }
							icon={
								<span className="storeengine-icon storeengine-icon--setting" />
							}
						/>
						<Link
							className="storeengine-deployment-card__footer-manage-btn"
							to={ get_route_path( {
								page: 'storeengine-deployments',
								path: 'versions',
								id: item.id,
							} ) }
						>
							<span>{ __( 'Manage', 'storeengine' ) }</span>
						</Link>
					</div>
					<Link
						className="storeengine-btn storeengine-btn--md storeengine-btn--preset-blue "
						to={ get_route_path( {
							page: 'storeengine-deployments',
							path: 'analytics',
							id: item.id,
						} ) }
					>
						<span className="storeengine-btn--label storeengine-flex storeengine-flex-gap-4">
							{ __( 'Analytics', 'storeengine' ) }
							<span className="storeengine-icon storeengine-icon--right-arrow"></span>
						</span>
					</Link>
				</div>
			</div>

			<DeploymentSettings
				item={ item }
				openSettingsModal={ openSettingsModal }
				closeSettings={ closeSettings }
			/>
		</div>
	);
};

export default DeploymentsCard;
