import React, { useRef } from 'react';
import Button from '@Components/Button';
import { __, sprintf } from '@wordpress/i18n';
import { showNotification } from '@Redux/Slices/notificationSlice/notificationSlice';
import { useDispatch } from 'react-redux';

const ShortCodeItem = ( { shortCodeItem } ) => {
	const { title, shortCode, description, url } = shortCodeItem;
	const shortCodeRef = useRef( null );
	const dispatch = useDispatch();
	const copyToClipboard = ( e ) => {
		shortCodeRef.current.select();
		document.execCommand( 'copy' );
		e.target.focus();
		dispatch(
			showNotification( {
				message: sprintf(
					// translators: %s. Shortcode.
					__( '"%s" Shortcode Copied', 'storeengine' ),
					title
				),
				isShow: true,
				type: 'success',
			} )
		);
	};

	return (
		<div className="storeengine-short-code-item">
			<div className="storeengine-short-code-item__info">
				<h3>{ title }</h3>
			</div>

			<div className="storeengine-short-code-item__body">
				<div className="storeengine-short-code-details">
					<div className="storeengine-short-code-text">
						<input
							type="text"
							ref={ shortCodeRef }
							className="storeengine-short-code-text__shortcode"
							onClick={ ( e ) => e.target.select() }
							value={ shortCode }
							readOnly
						/>
						<Button
							onClick={ copyToClipboard }
							className="storeengine-btn--copy"
							icon={
								<span
									className="storeengine-icon storeengine-icon--copy"
									aria-hidden={ true }
								/>
							}
						/>
					</div>
					{ url && (
						<Button
							className="storeengine-btn--link"
							link={ url }
							target="_blank"
							type="link"
							icon={
								<span
									className="storeengine-icon storeengine-icon--question"
									aria-hidden={ true }
								/>
							}
						/>
					) }
				</div>
				<div className="storeengine-short-code-description">
					<p>
						<span>{ __( 'You can use: ', 'storeengine' ) }</span>
						{ description }
					</p>
				</div>
			</div>
		</div>
	);
};

export default ShortCodeItem;
