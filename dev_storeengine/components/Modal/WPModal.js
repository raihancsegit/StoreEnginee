import React from 'react';
import PropTypes from 'prop-types';
import { Modal } from '@wordpress/components';

const propTypes = {
	title: PropTypes.string,
	isOpen: PropTypes.bool,
	onRequestClose: PropTypes.func,
	isFullScreen: PropTypes.bool,
	disableFooter: PropTypes.bool,
	disableButtonCancel: PropTypes.bool,
	shouldCloseOnClickOutside: PropTypes.bool,
	buttonCancel: PropTypes.object,
	buttonUpdate: PropTypes.object,
	style: PropTypes.object,
	suffix: PropTypes.string,
	size: PropTypes.string,
};

export default function WPModal( {
	title = '',
	isOpen = false,
	onRequestClose = () => {},
	children,
	isFullScreen = false,
	size = 'medium',
	suffix,
	shouldCloseOnClickOutside = false,
} ) {
	return (
		<React.Fragment>
			{ isOpen && (
				<Modal
					title={ title }
					onRequestClose={ onRequestClose }
					contentLabel={ title }
					isFullScreen={ isFullScreen }
					shouldCloseOnClickOutside={ shouldCloseOnClickOutside }
					className={ `storeengine-wp-modal storeengine-wp-modal--${ size } ${
						suffix && 'storeengine-wp-modal--' + suffix
					}` }
				>
					<div className="storeengine-wp-modal__content">
						{ children }
					</div>
				</Modal>
			) }
		</React.Fragment>
	);
}

WPModal.propTypes = propTypes;
