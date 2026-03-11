import React from 'react';
import { __ } from '@wordpress/i18n';
import Button from '@Components/Button';
import { useNavigate } from 'react-router-dom';

// import './styles/form-footer.scss'

export default function FormFooter( {
	isPrevDisabled,
	isLastStep,
	handlePrev,
	handleNext,
	loading,
} ) {
	const navigate = useNavigate();
	return (
		<div className="storeengine-setup-form__footer storeengine-flex storeengine-flex-justify-between storeengine-mt-10">
			<Button
				suffix="previous"
				preset="none"
				onClick={ handlePrev }
				iconPosition="left"
				icon={
					<span
						className="storeengine-icon storeengine-icon--arrow-left"
						aria-hidden={ true }
					/>
				}
				label={ __( 'Back', 'storeengine' ) }
				border="none"
				isDisabled={ isPrevDisabled }
			/>
			<Button
				onClick={ () =>
					isLastStep
						? setTimeout( () => {
								handleNext();
								navigate( '/congratulation' );
						  }, 500 )
						: handleNext()
				}
				label={
					isLastStep
						? __( 'Finish', 'storeengine' )
						: __( 'Continue', 'storeengine' )
				}
				icon={
					<span
						className="storeengine-icon storeengine-icon--right-arrow"
						aria-hidden={ true }
					/>
				}
				iconPosition="right"
				isLoading={ loading }
			/>
		</div>
	);
}
