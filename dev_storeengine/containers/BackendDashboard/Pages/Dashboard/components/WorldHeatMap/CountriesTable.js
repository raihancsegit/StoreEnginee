import React, { memo } from 'react';
import countryCodeEmoji from 'country-code-emoji';
import { decodeEntities } from '@wordpress/html-entities';
import { __ } from '@wordpress/i18n';

const TableRow = memo( ( { cc, name, value } ) => {
	return (
		<tr>
			<td className="flag-column">{ countryCodeEmoji( cc ) }</td>
			<td className="country-column">{ decodeEntities( name ) }</td>
			<td>{ value }</td>
		</tr>
	);
} );

const NoData = () => (
	<tr className="storeengine-width-full">
		<td colSpan={ 3 }>
			<p className="text-center">
				{ __( 'Not Enough Data', 'storeengine' ) }
			</p>
		</td>
	</tr>
);

const CountriesTable = ( { data = [] } ) => {
	return (
		<div className="storeengine-analytics-chart-container__chart-card storeengine-width-40">
			<div className="storeengine-analytics-version-table">
				<table>
					<thead>
						<tr>
							<th className="flag-column" />
							<th>{ __( 'Country', 'storeengine' ) }</th>
							<th>{ __( 'Orders', 'storeengine' ) }</th>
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

export default memo( CountriesTable );
