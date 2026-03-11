import Button from '@Components/Button';
import { plugin_root_url } from '@Utils/helper';
import { __ } from '@wordpress/i18n';
import React, { useEffect } from 'react';

import './styles.scss';

const FreemiusProgressBar = ( {
	show = false,
	close,
	isComplete = false,
	hasError = false,
	onRetry,
	title,
	progressMessage,
	successTitle,
	successMessage,
} ) => {
	useEffect( () => {
		if ( show ) {
			document.body.classList.add( 'storeengine-progress-modal--open' );
			if ( ! isComplete ) {
				window.onbeforeunload = function () {
					return __( 'Process is not complete.', 'storeengine' );
				};
			}
		}

		return () => {
			document.body.classList.remove(
				'storeengine-progress-modal--open'
			);
			window.onbeforeunload = null;
		};
	}, [ show, isComplete ] );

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
					/>

					{ isComplete ? (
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

							{ ! hasError && (
								<div className="storeengine-progress-modal__progress--wrapper">
									<div
										className="storeengine-progress-modal__infinity-loader"
										role="progressbar"
										aria-busy="true"
									></div>
								</div>
							) }

							<div className="storeengine-progress-modal__footer">
								{ hasError ? (
									<Button
										type="button"
										label={ __( 'Retry', 'storeengine' ) }
										onClick={ onRetry }
										suffix="retry"
										preset="blue"
									/>
								) : (
									<Button
										type="button"
										label={ __( 'Cancel', 'storeengine' ) }
										onClick={ close }
										suffix="close"
										preset="white"
										border="gray"
									/>
								) }
							</div>
						</>
					) }
				</div>
			</dialog>
		)
	);
};

export default FreemiusProgressBar;
