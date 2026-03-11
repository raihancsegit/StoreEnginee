import React, { memo } from 'react';
import moment from 'moment/moment';
import { __, _x, sprintf } from '@wordpress/i18n';

const TimeLineLabel = ( { from, to } ) => {
	from = moment( from, 'YYYY-MM-DD' ).format( 'MMM D' );
	to = moment( to, 'YYYY-MM-DD' ).format( 'MMM D' );
	return (
		<>
			<span className="screen-reader-text">
				{ sprintf(
					// translators: %1$s: Start date, %2$s: End date
					__( 'From: %1$s, To: %2$s', 'storeengine' ),
					from,
					to
				) }
			</span>
			<span aria-hidden={ true }>
				{ sprintf(
					// translators: %1$s: Start date, %2$s: End date
					_x(
						'%1$s – %2$s',
						'Analytics start & end date',
						'storeengine'
					),
					from,
					to
				) }
			</span>
		</>
	);
};

export default memo( TimeLineLabel );
