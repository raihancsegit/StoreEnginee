import React from 'react';
import PropTypes from 'prop-types';
import { plugin_root_url } from '@Utils/helper';
import { __ } from '@wordpress/i18n';
import Invoice from '@Containers/BackendDashboard/Pages/Invoice';

import './styles.scss';

const propTypes = {
	title: PropTypes.string,
	suffix: PropTypes.string,
	render: PropTypes.func,
};

export default function TopBar( props ) {
	const { title = '', suffix = '' } = props;

	return (
		<React.Fragment>
			<div
				className={ `storeengine-topbar ${
					suffix && 'storeengine-topbar--' + suffix
				}` }
			>
				<div className="storeengine-topbar__entry-left">
					<img
						className="storeengine-logo"
						src={ plugin_root_url + 'assets/images/full-logo.svg' }
						alt={ __( 'StoreEngine', 'storeengine' ) }
					/>
					{ title && (
						<>
							<div className="separator"></div>
							<h3 className="storeengine-topbar-page-title">
								{ title }
							</h3>
						</>
					) }
				</div>
				<div className="storeengine-topbar__entry-right">
					{ props.render && props.render() }
				</div>
			</div>
			<div className="storeengine-cart-topbar--placeholder"></div>
			<Invoice />
		</React.Fragment>
	);
}

TopBar.propTypes = propTypes;
