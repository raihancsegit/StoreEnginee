import React from 'react';
import countryCodeEmoji from 'country-code-emoji';
import { decodeEntities } from '@wordpress/html-entities';
import { __ } from '@wordpress/i18n';
import ChangeRate from '@Components/ChangeRate';

const TableRow = React.memo( ( { cc, name, value, rate = 0 } ) => {
	return (
		<tr>
			<td className="flag-column">
				<span>{ countryCodeEmoji( cc ) }</span>
			</td>
			<td className="country-column">
				<b>{ decodeEntities( name ) }</b>
			</td>
			<td>{ value }</td>
			<td>
				<ChangeRate rate={ rate } />
			</td>
		</tr>
	);
} );

const NoData = () => (
	<tr className="storeengine-width-full">
		<td colSpan={ 4 }>
			<p className="text-center">
				{ __( 'Not Enough Data', 'storeengine' ) }
			</p>
		</td>
	</tr>
);

const CountriesTable = ( { data = [] } ) => {
	return (
		<div className="storeengine-analytics-chart-container__chart-card">
			<div className="storeengine-analytics-version-table">
				<table>
					<thead>
						<tr>
							<th className="flag-column" />
							<th>{ __( 'Country', 'storeengine' ) }</th>
							<th>{ __( 'Active Count', 'storeengine' ) }</th>
							<th>{ __( 'Change Rate', 'storeengine' ) }</th>
						</tr>
					</thead>
					<tbody>
						{ data && data.length ? (
							data.map( ( item, idx ) => (
								<TableRow key={ idx } { ...item } />
							) )
						) : (
							<NoData />
						) }
					</tbody>
				</table>
			</div>
		</div>
	);
};

export default CountriesTable;
