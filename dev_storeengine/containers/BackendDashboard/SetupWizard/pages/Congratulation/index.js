import { __ } from '@wordpress/i18n';
import Button from '@Components/Button';
import { plugin_root_url, admin_url, customize_url } from '@Utils/helper';
import { useEffect } from 'react';
import { generateConfetti } from './generateConfetti';

import './styles.scss';

const Congratulation = () => {
	useEffect( () => {
		const config = {
			quantity: 100,
			minSize: 5,
			maxSize: 10,
			colorsArray: [ '#e7b4e8', '#cc6cd5', '#2f3437' ],
			velocity: 0.1,
			infiniteLoop: true,
			minOpacity: 0.6,
			maxOpacity: 1,
		};

		generateConfetti( config, 'vanillaConfettiCanvas' );

		return () => {
			const canvas = document.getElementById( 'vanillaConfettiCanvas' );
			if ( canvas ) {
				const ctx = canvas.getContext( '2d' );
				ctx && ctx.clearRect( 0, 0, canvas.width, canvas.height );
			}
		};
	}, [] );

	return (
		<div
			className="storeengine-setup-screen--congrats"
			style={ {
				minHeight: `${ window.innerHeight - 16 }px`,
				position: 'relative',
			} }
		>
			{ /* Confetti Canvas */ }
			<canvas
				id="vanillaConfettiCanvas"
				style={ {
					position: 'fixed',
					top: 0,
					left: 0,
					width: '100vw',
					height: '100vh',
					pointerEvents: 'none',
					zIndex: 999,
				} }
			></canvas>

			<div className="storeengine-setup-screen-modal">
				<img
					className="storeengine-setup-screen-modal__image"
					src={ `${ plugin_root_url }assets/images/setup/congratulations.png` }
					alt="Congratulations"
				/>

				<div className="storeengine-setup-screen-modal__text">
					<h2 className="storeengine-setup-screen-modal__title">
						{ __( 'Congratulations!', 'storeengine' ) }
					</h2>
					<p className="storeengine-setup-screen-modal-text">
						{ __(
							'Your StoreEngine is ready to launch',
							'storeengine'
						) }
					</p>

					<div className="storeengine-flex storeengine-flex-gap-16">
						<Button
							type="link"
							label={ __( 'Go To Dashboard', 'storeengine' ) }
							preset="transparent"
							border="gray"
							link={ `${ admin_url }admin.php?page=storeengine` }
							suffix="to-dashboard"
						/>
						<Button
							type="link"
							label={ __(
								'Customize Your Website',
								'storeengine'
							) }
							link={ customize_url }
							suffix="customize"
						/>
					</div>
				</div>
			</div>
		</div>
	);
};

export default Congratulation;
