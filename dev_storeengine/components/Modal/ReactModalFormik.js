import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { Form, Formik } from 'formik';
import Button from '@Components/Button';
import Modal from 'react-modal';
import { __ } from '@wordpress/i18n';
import OptionMenu from '@Components/OptionMenu';
import { suffixClassNames, contentClassNames } from './helper';
import './styles.scss';

const propTypes = {
	title: PropTypes.oneOfType( [ PropTypes.object, PropTypes.string ] ),
	isOpen: PropTypes.bool,
	isLoading: PropTypes.bool,
	isLargeAvailable: PropTypes.bool,
	isSmallAvailable: PropTypes.bool,
	onAfterOpen: PropTypes.func,
	onRequestClose: PropTypes.func,
	cancelButtonLabel: PropTypes.string,
	submitButtonLabel: PropTypes.string,
	style: PropTypes.object,
	suffix: PropTypes.string,
	size: PropTypes.string,
	formik: PropTypes.object,
	isEnabledFooter: PropTypes.bool,
};

// Need to manage common id - future will be improve here
// if (document.getElementById('storeenginewrap')) {
// 	Modal.setAppElement('#storeenginewrap');
// }

export default function ReactModalFormik( {
	children,
	suffix = '',
	title = '',
	isOpen = false,
	isSmallAvailable = true,
	isLargeAvailable = true,
	isEnabledFooter = true,
	onAfterOpen,
	onRequestClose,
	cancelButtonLabel = __( 'Cancel', 'storeengine' ),
	submitButtonLabel = __( 'Update', 'storeengine' ),
	size = 'medium',
	formik = {},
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
			border: 0,
			overflow: 'none',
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
		devicePreview.expandableSize === 'large'
			? {
					...style,
					content: {
						...style.content,
						marginTop: '30px',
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
	const contentLabel =
		typeof title === 'object' ? title.props.children[ 0 ] : title;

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
				contentLabel={ contentLabel }
				style={ modalStyle }
				shouldCloseOnOverlayClick={ false }
				ariaHideApp={ true }
			>
				<Formik { ...formik }>
					{ ( { isSubmitting } ) => (
						<Form>
							<div className={ modalClass }>
								<div className="storeengine-react-modal__head">
									{ title && (
										<h3 className="storeengine-react-modal__head-title">
											{ title }
										</h3>
									) }
									<div className="storeengine-react-modal-buttons">
										<OptionMenu
											icon={
												iconOptions[
													devicePreview
														?.activeIconIndex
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
													onClick: () =>
														toggleIcon( 1 ),
												},
												...showSmallTab,
											] }
										/>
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
								<div className={ contentClass }>
									{ children }
								</div>
								{ isEnabledFooter && (
									<div className="storeengine-react-modal__footer">
										<Button
											type="button"
											onClick={ () => onRequestClose() }
											preset="tranparent"
											border="gray"
											label={ cancelButtonLabel }
										/>
										<Button
											type="submit"
											label={ submitButtonLabel }
											isLoading={ isSubmitting }
										/>
									</div>
								) }
							</div>
						</Form>
					) }
				</Formik>
			</Modal>
		</React.Fragment>
	);
}

ReactModalFormik.propTypes = propTypes;
