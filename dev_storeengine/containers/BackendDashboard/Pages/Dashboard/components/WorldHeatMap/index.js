import React, { memo, useMemo } from 'react';
import { __, _n, sprintf } from '@wordpress/i18n';
import AnalyticsSectionHeader from '@Components/AnalyticsSectionHeader';
import CountriesTable from './CountriesTable';
import WorldMapChart from '@Components/WorldMapChart';
import { formatNumberShorthand } from '@Utils/helper';

import './styles.scss';

const mapTooltipFormatter = ( { name, value } ) => {
	const orders = sprintf(
		// translators: %s: Orders count in shorthand notation (e.g. 2.5k).
		_n( 'Order: %s', 'Orders: %s', value, 'storeengine' ),
		formatNumberShorthand( value )
	);

	return `<b>${ name }</b><br>${ orders }`;
};

const WorldHeatMap = ( { data = [], timeline } ) => {
	data = data.filter( ( i ) => i.value > 0 );
	return (
		<div className="storeengine-dashboard-map">
			<AnalyticsSectionHeader
				label={ __( 'World Heat Map', 'storeengine' ) }
				timeline={ timeline }
			/>
			<div className="storeengine-dashboard-map__map-wrapper storeengine-flex storeengine-flex-gap-24">
				<WorldMapChart
					data={ data }
					name={ __( 'Orders', 'storeengine' ) }
					tooltip={ mapTooltipFormatter }
				/>
				<CountriesTable data={ data } />
			</div>
		</div>
	);
};

export default memo( WorldHeatMap );
