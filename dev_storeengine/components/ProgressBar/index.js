import Button from '@Components/Button';
import { plugin_root_url } from '@Utils/helper';
import { __ } from '@wordpress/i18n';
import React, { useEffect } from 'react';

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
	isDownload = false,
	downloadUrl = '',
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
					<Button
						icon={
							<span className="storeengine-icon storeengine-icon--close"></span>
						}
						role="presentation"
						preset="transparent"
						onClick={ close }
						suffix="progress-modal-close"
					></Button>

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
								{ isDownload ? (
									<a href={ downloadUrl } download>
										<Button
											type="button"
											label={ __(
												'Download File',
												'storeengine'
											) }
											suffix="download"
											preset="blue"
										/>
									</a>
								) : (
									<Button
										type="button"
										label={ __( 'Close', 'storeengine' ) }
										onClick={ close }
										suffix="close"
										preset="white"
										border="gray"
									/>
								) }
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
									label={ __( 'Cancel', 'storeengine' ) }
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

export default ProgressBar;
