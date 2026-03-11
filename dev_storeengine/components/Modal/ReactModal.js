import React, { useState } from 'react';
import PropTypes from 'prop-types';
import Button from '@Components/Button';
import Modal from 'react-modal';
import OptionMenu from '@Components/OptionMenu';
import { __ } from '@wordpress/i18n';
import { suffixClassNames, contentClassNames } from './helper';
import './styles.scss';

const propTypes = {
	title: PropTypes.string,
	subtitle: PropTypes.string,
	largeModalMarginTop: PropTypes.string,
	isOpen: PropTypes.bool,
	isEnabledHeader: PropTypes.bool,
	isEnabledResizer: PropTypes.bool,
	onAfterOpen: PropTypes.func,
	onRequestClose: PropTypes.func,
	style: PropTypes.object,
	externalComponent: PropTypes.object,
	suffix: PropTypes.string,
	size: PropTypes.string,
	isSmallAvailable: PropTypes.bool,
	isLargeAvailable: PropTypes.bool,
};

// Need to manage common id - future will be improve here
if ( document.getElementById( 'storeengine-admin' ) ) {
	Modal.setAppElement( '#storeengine-admin' );
}

export default function ReactModal( {
	children,
	externalComponent,
	suffix = '',
	title = '',
	subtitle = '',
	onAfterOpen,
	onRequestClose,
	isOpen = false,
	isEnabledHeader = true,
	isEnabledResizer = true,
	isSmallAvailable = true,
	isLargeAvailable = true,
	size = 'medium',
	largeModalMarginTop = '30px',
	heightRestriction = false,
	style = {
		overlay: {
			background: 'rgba(35, 40, 45, 0.62)',
			overflowY: 'scroll',
			display: 'flex',
			justifyContent: 'center',
			zIndex: 99999,
		},
		content: {
			inset: 'unset',
			padding: 0,
			overflow: 'none',
			border: 0,
			marginTop: '50px',
		},
	},
} ) {
	const [ devicePreview, setDevicePreview ] = useState( {
		expandableSize: size,
		activeIconIndex: 3,
	} );

	const iconOptions = [
		'storeengine-icon storeengine-icon--large-screen',
		'storeengine-icon storeengine-icon--medium-screen',
		'storeengine-icon storeengine-icon--small-screen',
		'storeengine-icon storeengine-icon--menu',
	];

	const toggleIcon = ( index ) => {
		setDevicePreview( ( prevState ) => ( {
			...prevState,
			activeIconIndex: index,
			expandableSize: [ 'large', 'medium', 'small' ][ index ],
		} ) );
	};

	const modalStyle =
		devicePreview?.expandableSize === 'large'
			? {
					...style,
					content: {
						...style.content,
						marginTop: largeModalMarginTop,
					},
			  }
			: style;

	const showLargeTab = isLargeAvailable
		? [
				{
					type: 'button',
					label: <span>{ __( 'Full screen', 'storeengine' ) }</span>,
					icon: (
						<span className="storeengine-icon storeengine-icon--large-screen" />
					),
					onClick: () => toggleIcon( 0 ),
				},
		  ]
		: [];
	const showSmallTab = isSmallAvailable
		? [
				{
					type: 'button',
					label: <span>{ __( 'Small screen', 'storeengine' ) }</span>,
					icon: (
						<span className="storeengine-icon storeengine-icon--small-screen" />
					),
					onClick: () => toggleIcon( 2 ),
				},
		  ]
		: [];

	const modalClass = suffixClassNames(
		suffix,
		devicePreview?.expandableSize
	);
	let contentClass = contentClassNames( devicePreview?.expandableSize );
	if ( heightRestriction ) {
		contentClass += ' storeengine-react-modal__content--restrict-heigth';
	}

	return (
		<React.Fragment>
			<Modal
				isOpen={ isOpen }
				onAfterOpen={ onAfterOpen }
				onRequestClose={ onRequestClose }
				contentLabel={ title }
				style={ modalStyle }
				shouldCloseOnOverlayClick={ false }
				ariaHideApp={ true }
				closeTimeoutMS={ 300 }
			>
				<div className={ modalClass }>
					{ isEnabledHeader && (
						<div className="storeengine-react-modal__head">
							{ title && (
								<>
									<h3 className="storeengine-react-modal__head-title">
										{ title }
									</h3>
									{ subtitle && (
										<p>
											<span className="storeengine-icon storeengine-icon--angle-right"></span>
											{ subtitle }
										</p>
									) }
								</>
							) }
							<div className="storeengine-react-modal-buttons">
								{ isEnabledResizer && (
									<OptionMenu
										icon={
											iconOptions[
												devicePreview?.activeIconIndex
											]
										}
										options={ [
											...showLargeTab,
											{
												type: 'button',
												label: (
													<span>
														{ __(
															'Medium screen',
															'storeengine'
														) }
													</span>
												),
												icon: (
													<span className="storeengine-icon storeengine-icon--medium-screen" />
												),
												onClick: () => toggleIcon( 1 ),
											},
											...showSmallTab,
										] }
									/>
								) }
								{ externalComponent }
								<Button
									type="button"
									onClick={ () => onRequestClose() }
									icon={
										<span className="storeengine-icon storeengine-icon--close" />
									}
									className="storeengine-btn-close-modal"
								/>
							</div>
						</div>
					) }
					<div className={ contentClass }>
						{ ! isEnabledHeader && (
							<Button
								type="button"
								onClick={ () => onRequestClose() }
								icon={
									<span className="storeengine-icon storeengine-icon--close"></span>
								}
								className="storeengine-btn-close-modal"
							/>
						) }
						{ children }
					</div>
				</div>
			</Modal>
		</React.Fragment>
	);
}

ReactModal.propTypes = propTypes;
