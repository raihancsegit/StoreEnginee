import React, { memo, useMemo } from 'react';
import CountriesTable from './CountriesTable';
import AnalyticsSectionHeader from '@Components/AnalyticsSectionHeader';
import { __, _n, sprintf } from '@wordpress/i18n';
import WorldMapChart from '@Components/WorldMapChart';
import { formatNumberShorthand } from '@Utils/helper';

import './styles.scss';

const mapTooltipFormatter = ( { name, value } ) => {
	const instances = sprintf(
		// translators: %s: Number of active instances in shorthand notation (e.g. 2.5k).
		_n(
			'Active instance: %s',
			'Active Instances: %s',
			value,
			'storeengine'
		),
		formatNumberShorthand( value )
	);

	return `<b>${ name }</b><br>${ instances }`;
};

const CountriesMapAndTable = ( { data = [], timeline } ) => {
	return (
		<div className="storeengine-analytics-countries">
			<AnalyticsSectionHeader
				label={ __( 'Countries', 'storeengine' ) }
				timeline={ timeline }
			/>
			<div className="storeengine-analytics-countries__map-wrapper storeengine-flex storeengine-flex-gap-24">
				<WorldMapChart
					data={ data.filter( ( i ) => i.value > 0 ) }
					name={ __( 'Active Instances', 'storeengine' ) }
					tooltip={ mapTooltipFormatter }
				/>
				<CountriesTable data={ data } />
			</div>
		</div>
	);
};

export default memo( CountriesMapAndTable );
