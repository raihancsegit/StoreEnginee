import { __ } from '@wordpress/i18n';
import Button from '@Components/Button';
import { admin_url, plugin_root_url } from '@Utils/helper';
import { useNavigate } from 'react-router-dom';

import './styles.scss';

const SetupFormSteps = ( {
	steps,
	currentStepIndex,
	handleNext,
	resetForm,
} ) => {
	const navigate = useNavigate();
	return (
		<div className="storeengine-setup-topbar">
			<div className="storeengine-setup-topbar__logo">
				<img
					className="storeengine-setup-topbar--logo"
					src={ `${ plugin_root_url }assets/images/full-logo.svg` }
					alt={ __( 'StoreEngine Logo', 'storeengine' ) }
				/>
			</div>
			<div className="storeengine-setup-steps">
				<div className="storeengine-setup-steps__container">
					<ul className="storeengine-setup-steps__counts">
						{ steps.map( ( step, idx ) => (
							<li
								key={ idx }
								className={ `storeengine-setup-steps__count step--${ idx }${
									currentStepIndex >= idx ? ' active' : ''
								}` }
							>
								<span
									className={ `storeengine-setup-steps__index${
										currentStepIndex >= idx
											? ' is-active'
											: ''
									}` }
								>
									{ currentStepIndex >= idx ? (
										<span className="storeengine-icon storeengine-icon--check" />
									) : (
										<span className="storeengine-setup-steps__index-number">
											{ idx + 1 }
										</span>
									) }
								</span>

								<span
									className={ `storeengine-setup-steps__title${
										currentStepIndex >= idx
											? ' is-active'
											: ''
									}` }
								>
									{ step?.title }
								</span>

								{ idx !== steps.length - 1 && (
									<span
										className={ `storeengine-icon storeengine-icon--arrow-right storeengine-setup-steps__separator${
											currentStepIndex >= idx
												? ' is-active'
												: ''
										}` }
										aria-hidden={ true }
									/>
								) }
							</li>
						) ) }
					</ul>
				</div>
			</div>
			<div className="storeengine-setup-topbar__skip-btn">
				<Button
					suffix="skip"
					onClick={ () => {
						handleNext();
						if ( currentStepIndex === 4 ) {
							navigate( '/congratulation' );
						}
					} }
					label={ __( 'Skip', 'storeengine' ) }
					preset="transparent"
				/>

				<Button
					type={ 'link' }
					link={ admin_url + 'admin.php?page=storeengine' }
					suffix="close"
					icon={
						<span className="storeengine-icon storeengine-icon--close" />
					}
					ariaLabel={ __( 'Close setup wizard', 'storeengine' ) }
					preset="transparent"
				/>
			</div>
		</div>
	);
};

export default SetupFormSteps;
