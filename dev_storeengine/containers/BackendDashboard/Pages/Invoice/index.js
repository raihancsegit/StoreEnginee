import Button from '@Components/Button';
import {
	ajaxurl,
	storeengine_nonce,
	invoice,
	plugin_root_url,
} from '@Utils/helper';
import { __ } from '@wordpress/i18n';
import React, { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { showNotification } from '@Redux/Slices/notificationSlice/notificationSlice';
import './styles.scss';

const ProgressBar = ( {
	show = false,
	close,
	progress = 0,
	isComplete = false,
	title,
	progressMessage,
	successTitle,
	successMessage,
} ) => {
	useEffect( () => {
		if ( show ) {
			document.body.classList.add( 'storeengine-progress-modal--open' );
			if ( progress && progress !== 100 ) {
				window.onbeforeunload = function () {
					return __( 'Process is not complete.' );
				};
			}
		}

		return () => {
			document.body.classList.remove(
				'storeengine-progress-modal--open'
			);
			window.onbeforeunload = null;
		};
	}, [ show, progress ] );

	return (
		show && (
			<dialog
				className="storeengine-progress-modal"
				open={ show }
				role="alertdialog"
				aria-modal={ true }
				aria-live="polite"
			>
				<div className="storeengine-progress-modal__wrapper">
					{ isComplete === true && progress === 100 ? (
						<>
							<img
								src={
									plugin_root_url +
									'assets/images/checkmark-badge.png'
								}
								alt={ __( 'Congratulations', 'storeengine' ) }
							/>
							<p className="storeengine-progress-modal__completed-title">
								{ successTitle }
							</p>
							<p className="storeengine-progress-modal__completed-subtitle">
								{ successMessage }
							</p>
							<div className="storeengine-progress-modal__footer">
								<Button
									type="button"
									label={ __( 'Close', 'storeengine' ) }
									onClick={ close }
									suffix="close"
									preset="white"
									border="gray"
								/>
							</div>
						</>
					) : (
						<>
							<h3 id="progressbar_title">{ title }</h3>
							<p
								id="progressbar_status"
								className="storeengine-mirgation-subtitle"
							>
								{ progressMessage }
							</p>
							<div className="storeengine-progress-modal__progress--wrapper">
								<div
									className="storeengine-progress-modal__progress--bar"
									role="progressbar"
									aria-labelledby="progressbar_title"
									aria-describedby="progressbar_status"
									aria-busy="true"
									aria-valuenow={ progress }
									aria-valuemin={ 0 }
									aria-valuemax={ 100 }
								>
									<div
										className="storeengine-progress-modal__progress--progress"
										style={ { width: `${ progress }%` } }
									/>
								</div>
								<p aria-hidden={ true }>{ progress }%</p>
							</div>
							<div className="storeengine-progress-modal__footer">
								<Button
									type="button"
									label={ __(
										'Cancel Download',
										'storeengine'
									) }
									onClick={ close }
									suffix="close"
									preset="white"
									border="gray"
								/>
							</div>
						</>
					) }
				</div>
			</dialog>
		)
	);
};

const Invoice = () => {
	const addonsSavedData = useSelector( ( state ) => state.addons );
	const isActiveInvoice = addonsSavedData?.invoice;
	const dispatch = useDispatch();
	const hasDownloadedFonts = invoice?.fonts_downloaded;
	const [ showProgressModal, setShowProgressModal ] = useState( false );
	const eventSourceRef = useRef( null );
	const [ downloadProgress, setDownloadProgress ] = useState( {
		message: null,
		percentage: 0,
		isComplete: false,
	} );

	const startFontsDownload = () => {
		setShowProgressModal( true );

		const url = `${ ajaxurl }?action=storeengine_invoice/download_fonts&security=${ storeengine_nonce }`;
		eventSourceRef.current = new EventSource( url, {
			withCredentials: true,
		} );

		eventSourceRef.current.onmessage = ( event ) => {
			const message = JSON.parse( event.data );

			setDownloadProgress( ( prev ) => {
				if ( prev.isComplete ) {
					setShowProgressModal( false );
					return prev;
				}
				if ( message.type === 'percentage' ) {
					return {
						...prev,
						message: `${ message.message }% completed`,
						percentage: parseInt( message.message ),
					};
				}
				if ( message.type === 'message' ) {
					return {
						...prev,
						message: message.message,
					};
				}
				if ( message.type === 'complete' ) {
					eventSourceRef.current?.close();
					dispatch(
						showNotification( {
							message: message?.message,
							isShow: true,
							type: 'success',
						} )
					);
					return {
						message: message.message,
						percentage: 100,
						isComplete: true,
					};
				}
				return prev;
			} );
		};
		eventSourceRef.current.onerror = ( error ) => {
			eventSourceRef.current?.close();
			setShowProgressModal( false );

			dispatch(
				showNotification( {
					message: __( 'Download failed!', 'storeengine' ),
					isShow: true,
					type: 'error',
				} )
			);

			setDownloadProgress( ( prev ) => ( {
				...prev,
				message: 'An error occurred during font download.',
			} ) );
		};
	};

	return (
		isActiveInvoice &&
		! hasDownloadedFonts && (
			<div className="storeengine-invoice-content">
				<div className="storeengine-invoice-content__warning">
					<span className="storeengine-icon storeengine-icon--info-primary"></span>
					<div>
						<h2 className="storeengine-invoice-content__warning-title">
							{ __(
								'Action Required: Download Fonts',
								'storeengine'
							) }
						</h2>
						<span className="storeengine-invoice-content__warning-subtitle">
							{ __(
								'You need to download the required font to generate invoices. Without this font, the invoice PDF cannot be created. Please download it now to continue.',
								'storeengine'
							) }
						</span>
					</div>
				</div>
				<div>
					<Button
						label={ __( 'Download fonts', 'storeengine' ) }
						presets="purple"
						onClick={ startFontsDownload }
						suffix="font-download"
					/>
				</div>
				<ProgressBar
					show={ showProgressModal }
					progress={ downloadProgress?.percentage ?? 0 }
					isComplete={ downloadProgress?.isComplete ?? false }
					title={ __( 'Download in Progress!', 'storeengine' ) }
					progressMessage={ downloadProgress?.message }
					successTitle={ __(
						'Download completed successfully!',
						'storeengine'
					) }
					successMessage={ __(
						'Your Download is successfully done—and you’re good to go now, take a moment to test it now!',
						'storeengine'
					) }
					close={ () => {
						if ( eventSourceRef.current ) {
							eventSourceRef.current.close();
						}
						setShowProgressModal( false );
						window.location.reload();
					} }
				/>
			</div>
		)
	);
};

export default Invoice;
