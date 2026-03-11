import React, { memo } from 'react';
import { sprintf, __ } from '@wordpress/i18n';

import './styles.scss';

const ChangeRate = memo( ( { rate } ) => {
	const icon = rate === 0 ? '–' : rate > 0 ? '↑' : '↓';
	const type = rate === 0 ? 'na' : rate > 0 ? 'up' : 'down';

	return (
		<span className={ `change-rate rate-${ type }` }>
			{ sprintf(
				// translators: %1%s Up/down arrow icon char, %2$d: rate of change (percentage)
				__( '%1$s %2$d%%', 'storeengine' ),
				icon,
				rate
			) }
		</span>
	);
} );

export default ChangeRate;
