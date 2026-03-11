import React from 'react';
import { __ } from '@wordpress/i18n';

import './styles.scss';

const items = [
	{
		icon: 'book',
		title: __( 'Guided Setup', 'storeengine' ),
		subtitle: __( 'Get started with StoreEngine', 'storeengine' ),
		link: 'https://storeengine.pro/docs/',
	},
	{
		icon: 'question-alt',
		title: __( 'Help Center', 'storeengine' ),
		subtitle: __( 'Find answers', 'storeengine' ),
		link: 'https://storeengine.pro/faqs/',
	},
	{
		icon: 'users',
		title: __( 'Join Our Community', 'storeengine' ),
		subtitle: __( 'Connect with other store owners', 'storeengine' ),
		link: 'https://community.kodezen.com/',
	},
	{
		icon: 'star',
		title: __( 'Leave Us a Review', 'storeengine' ),
		subtitle: __( 'Share your experience', 'storeengine' ),
		link: 'https://wordpress.org/plugins/storeengine/',
	},
];

const SupportLink = React.memo( ( { icon, title, subtitle, link } ) => {
	return (
		<a
			href={ link }
			target="_blank"
			rel="noopener noreferrer"
			className="storeengine-dashboard-links__item"
		>
			<div
				className={ `storeengine-icon storeengine-icon--${ icon }` }
				aria-hidden={ true }
			/>
			<div className="storeengine-dashboard-links__content">
				<h4 className="storeengine-dashboard-links__title">
					{ title }
				</h4>
				<p className="storeengine-dashboard-links__subtitle">
					{ subtitle }
				</p>
			</div>
		</a>
	);
} );

const SupportLinks = () => {
	return (
		<div className="storeengine-dashboard-links">
			{ items.map( ( item, index ) => (
				<SupportLink key={ index } { ...item } />
			) ) }
		</div>
	);
};

export default React.memo( SupportLinks );
