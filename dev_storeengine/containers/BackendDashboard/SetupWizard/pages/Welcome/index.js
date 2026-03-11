import React, { useState } from 'react';
import { admin_url, makeRequest2, plugin_root_url } from '@Utils/helper';
import Button from '@Components/Button';
import { __ } from '@wordpress/i18n';
import { Link, useNavigate } from 'react-router-dom';

import './styles.scss';

const propTypes = {};

export default function Welcome() {
	const [ isLoading, setIsLoading ] = useState( false );
	const [ showMessage, setShowMessage ] = useState( false );
	const navigate = useNavigate();
	const redirectHandler = () => {
		setIsLoading( false );
		setTimeout( () => {
			navigate( '/settings' );
		}, 500 );
	};

	return (
		<div className="storeengine-welcome">
			<img
				className="storeengine-welcome__log"
				src={ `${ plugin_root_url }assets/images/full-logo.svg` }
				alt={ __( 'StoreEngine Logo', 'storeengine' ) }
			/>

			<div className="storeengine-welcome__heading">
				<h2 className="storeengine-welcome__title">
					{ __( 'Welcome to StoreEngine!', 'storeengine' ) }
				</h2>
				<p className="storeengine-welcome__subtitle">
					{ __(
						'You are just a few clicks away from transforming your website into a',
						'storeengine'
					) }
					<br />
					{ __( 'powerful e-commerce platform.', 'storeengine' ) }
				</p>
			</div>

			<img
				className="storeengine-welcome__banner"
				src={ `${ plugin_root_url }assets/images/setup/welcome.png` }
				alt={ __( 'Welcome to StoreEngine!', 'storeengine' ) }
			/>
			<div className="storeengine-welcome__bottom">
				<div className="storeengine-welcome__bottom-subtitle">
					<span className="storeengine-welcome--declaration">
						{ __(
							'By Processing, You grant permission for this plugin to collect your information.',
							'storeengine'
						) }
						<Button
							label={ __( 'What we collect?', 'storeengine' ) }
							onClick={ () => setShowMessage( ! showMessage ) }
							preset="transparent"
							suffix="declaration"
						/>
					</span>
					{ showMessage && (
						<>
							<p
								dangerouslySetInnerHTML={ {
									__html: __(
										'We collect your <strong>site URL, plugin version, WordPress version, PHP version</strong>, and <strong>admin email</strong> to better tailor our updates and improve plugin performance.',
										'storeengine'
									),
								} }
							></p>
							<p>
								<em>
									{ __(
										'No sensitive or personal data is collected. You can unsubscribe at any time.',
										'storeengine'
									) }
								</em>
							</p>
						</>
					) }
				</div>
				<div className="storeengine-flex storeengine-flex-justify-center">
					<Button
						onClick={ () => {
							// don't catch.
							makeRequest2( null, {
								action: 'insights_optin',
								slug: 'storeengine',
								optin: true,
							} );
							redirectHandler();
							setIsLoading( true );
						} }
						isLoading={ isLoading }
						label={ __( 'Process to Next Step', 'storeengine' ) }
					/>
				</div>
				<Button
					suffix="setup-skip"
					label={ __( 'Skip This Step', 'storeengine' ) }
					preset="transparent"
					onClick={ () => {
						redirectHandler();
					} }
				/>
			</div>
		</div>
	);
}

Welcome.propTypes = propTypes;
