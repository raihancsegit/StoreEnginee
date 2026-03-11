import React, { useEffect, useRef } from 'react';
import { __ } from '@wordpress/i18n';
import Button from '@Components/Button';
import { useSelector, useDispatch } from 'react-redux';
import { createPortal } from 'react-dom';
import { showNotification } from '@Redux/Slices/notificationSlice/notificationSlice';

const iconType = ( type ) => {
	switch ( type ) {
		case 'success':
			return 'notify-success';
		case 'warning':
			return 'notify-warning';
		case 'error':
			return 'notify-error';
		case 'info':
		default:
			return 'notify-information';
	}
};

const Notification = () => {
	const notificationRef = useRef( null );
	const targetElement =
		document.querySelector( '#storeenginewrap' ) ||
		document.querySelector( '#storeengineFrontendDashWrap' ) ||
		document.querySelector( '#storeengine-admin' ) ||
		document.querySelector( '#storeengine_setup_screen_wrap' );
	const notification = useSelector( ( state ) => state.notification );

	const dispatch = useDispatch();

	useEffect( () => {
		if ( notification.isShow && targetElement ) {
			notificationRef.current.style.position = 'fixed';
			notificationRef.current.style.left = '45%';
			notificationRef.current.style.bottom = '50px';
			notificationRef.current.style.transform = 'translateX(-39%)';
			document.body.appendChild( notificationRef.current );
		} else if (
			notificationRef.current &&
			notificationRef.current.parentNode === document.body
		) {
			document.body.removeChild( notificationRef.current );
		}

		return () => {
			if (
				notificationRef.current &&
				notificationRef.current.parentNode === document.body
			) {
				document.body.removeChild( notificationRef.current );
			}
		};
	}, [ notification.isShow ] );

	useEffect( () => {
		if ( notification.isShow ) {
			const timeout_id = setTimeout( () => {
				closeHandler();
			}, 6000 );

			return () => clearTimeout( timeout_id );
		}
	}, [ notification.isShow ] );

	const closeHandler = () => {
		dispatch(
			showNotification( {
				message: '',
				isShow: false,
				type: '',
			} )
		);
	};

	return (
		<>
			{ notification?.isShow &&
				createPortal(
					<div
						className={ `storeengine-notification ${
							notification.type &&
							`storeengine-notification--${ notification.type }`
						}` }
						ref={ notificationRef }
					>
						<div className="storeengine-notification__message">
							<span
								className={
									'storeengine-icon storeengine-icon--' +
									iconType( notification.type )
								}
								style={ { fontSize: '20px' } }
								aria-hidden={ true }
							/>
							{ notification.isHtml ? (
								<div
									dangerouslySetInnerHTML={ {
										__html: notification.message,
									} }
								/>
							) : (
								notification.message
							) }
						</div>
						<Button
							icon={
								<span
									className="storeengine-icon storeengine-icon--close"
									aria-hidden={ true }
								/>
							}
							preset="transparent"
							suffix="close-notification"
							onClick={ closeHandler }
							ariaLabel={ __(
								'Close notification',
								'storeengine'
							) }
						/>
					</div>,
					document.body
				) }
		</>
	);
};

export default Notification;
