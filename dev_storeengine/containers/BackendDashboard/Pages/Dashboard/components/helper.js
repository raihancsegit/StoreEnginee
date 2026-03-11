import { __ } from '@wordpress/i18n';
import moment from 'moment';

const dateFormat = 'MMM DD, YYYY';
const valueFormat = 'YYYY-MM-DD';

const makeOptItem = ( label, val, period ) => {
	const from = val && period ? moment().add( val, period ) : moment();
	const to = moment();
	return {
		label,
		value: {
			from: from.format( valueFormat ),
			to: to.format( valueFormat ),
		},
		rangeLabel: `${ from.format( dateFormat ) } - ${ to.format(
			dateFormat
		) }`,
	};
};

export const generateDateRangeOptions = ( startDate ) => {
	startDate = startDate
		? moment( startDate, 'YYYY-MM-DD' )
		: moment().add( -1, 'year' );
	const today = moment();

	return [
		makeOptItem( __( 'Today', 'storeengine' ) ),
		makeOptItem( __( 'Last 7 Days', 'storeengine' ), -1, 'weeks' ),
		makeOptItem( __( 'Last Month', 'storeengine' ), -1, 'month' ),
		{
			label: __( 'All Time', 'storeengine' ),
			value: {
				from: startDate.format( valueFormat ),
				to: today.format( valueFormat ),
			},
			rangeLabel: `${ startDate.format( dateFormat ) } - ${ today.format(
				dateFormat
			) }`,
		},
		{
			label: __( 'Custom', 'storeengine' ),
			value: { from: 'custom', to: 'custom' },
			rangeLabel: __( 'Custom Date Range', 'storeengine' ),
			isDisabled: true,
		},
	];
};

export const compareOptions = [
	{ label: __( 'Last 30 days', 'storeengine' ), value: 30 },
	{ label: __( 'Last 60 days', 'storeengine' ), value: 60 },
	{ label: __( 'Last 90 days', 'storeengine' ), value: 90 },
];
