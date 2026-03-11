import React, { memo } from 'react';
import { sprintf, __ } from '@wordpress/i18n';
import ChangeRate from './ChangeRate';

import './styles.scss';

const StatCard = memo( ( { label, icon, data: { count, rate }, days } ) => {
	return (
		<div className="storeengine-analytics-section__card">
			<div className="storeengine-analytics-section__card-header storeengine-flex">
				<h4 className="storeengine-analytics-section--subTitle">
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
			<div className="storeengine-analytics-section__card-value">
				{ count }
			</div>
			<div className="storeengine-analytics-section__card-change">
				<ChangeRate rate={ rate } />
				<span className="storeengine-analytics-section__card-compare">
					{ days }
				</span>
			</div>
		</div>
	);
} );

const StatsCard = ( { stats = [], compareDays } ) => {
	// translators: %s number of days (analytics filter)
	const days = sprintf( __( 'from %d days', 'storeengine' ), compareDays );

	return (
		<div className="storeengine-analytics-section__cards storeengine-mb-6">
			{ stats
				? stats.map( ( stat, index ) => (
						<StatCard key={ index } { ...stat } days={ days } />
				  ) )
				: null }
		</div>
	);
};

export default StatsCard;
