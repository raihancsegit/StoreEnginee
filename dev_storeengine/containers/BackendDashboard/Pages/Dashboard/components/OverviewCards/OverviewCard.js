import React, { memo } from 'react';
import { sprintf, __ } from '@wordpress/i18n';
import Price from '@Components/Currency';
import ChangeRate from '@Components/ChangeRate';

import './styles.scss';

const OverviewCard = memo(
	( { label, icon, data: { count, rate, format = false }, days } ) => {
		return (
			<div className="storeengine-dashboard-section__card">
				<div className="storeengine-dashboard-section__card-header storeengine-flex">
					<h4 className="storeengine-dashboard-section--subTitle storeengine-m-0">
						{ label }
					</h4>
					<span
						className={ `storeengine-flex storeengine-icon storeengine-icon--${ icon }` }
						style={ {
							marginInlineStart: 'auto',
							fontSize: '1.316em',
							color: '#515A62',
						} }
						aria-hidden={ true }
					/>
				</div>
				<div className="storeengine-dashboard-section__card-value">
					{ format ? <Price value={ count } /> : count }
				</div>
				<div className="storeengine-dashboard-section__card-change">
					<ChangeRate rate={ rate } />
					<span className="storeengine-dashboard-section__card-compare">
						{ days }
					</span>
				</div>
			</div>
		);
	}
);

const OverviewCards = ( { stats = [], compareDays, loading } ) => {
	// translators: %s number of days (analytics filter)
	const days = sprintf( __( 'from %d days', 'storeengine' ), compareDays );

	return (
		<div className="storeengine-dashboard-section__cards storeengine-mb-6">
			{ loading ? (
				<div className="storeengine-flex storeengine-flex-gap-16 storeengine-width-full">
					{ [ ...Array( 4 ) ].map( ( _, i ) => (
						<div
							key={ i }
							className="storeengine-dashboard-section__skeleton-card"
						>
							<div className="storeengine-dashboard-section__skeleton-card--line short storeengine-skeleton-pulse" />
							<div className="storeengine-dashboard-section__skeleton-card--line large storeengine-skeleton-pulse" />
							<div className="storeengine-dashboard-section__skeleton-card--line storeengine-skeleton-pulse" />
						</div>
					) ) }
				</div>
			) : (
				<div className="storeengine-flex storeengine-flex-gap-16 storeengine-width-full storeengine-fade-in">
					{ stats
						? stats.map( ( stat, index ) => (
								<OverviewCard key={ index } { ...stat } days={ days } />
						  ) )
						: null }
				</div>
			) }
		</div>
	);
};

export default OverviewCards;
