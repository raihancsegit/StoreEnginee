import React, { useEffect, useMemo } from 'react';
import { __ } from '@wordpress/i18n';
import Select from 'react-select';
import { convertToServerTime } from '@Utils/helper';
import { CustomDateRangeOption } from '../../../Deployments/Analytics/helper';
import { generateDateRangeOptions, compareOptions } from './../helper';
import moment from 'moment';

import Datepicker from '@kodezen/react-datepicker';
import './styles.scss';

const FiltersHeader = ( {
	filterType,
	setFilterType,
	from = '',
	to = '',
	compare = '',
	startDate = '',
	onUpdateFilter,
} ) => {
	const filterDropdownOptions = useMemo(
		() => generateDateRangeOptions( startDate ),
		[ from, to, startDate ]
	);

	useEffect( () => {
		if ( ! filterType ) {
			setFilterType( filterDropdownOptions[ 0 ].value );
		}
	}, [ filterType ] );

	return (
		<div className="storeengine-dashboard-section__filters storeengine-flex storeengine-flex-justify-between storeengine-mb-6">
			<div className="storeengine-flex storeengine-dashboard-section__filters--filter storeengine-flex-gap-16 storeengine-flex-align-center">
				<Datepicker
					value={ { startDate: from, endDate: to } }
					onChange={ ( { startDate, endDate } ) => {
						setFilterType( {
							from: startDate,
							to: endDate,
						} );
					} }
					showShortcuts={ true }
					showFooter={ true }
					suffix="dashboard"
					minDate={ startDate }
					maxDate={ moment().format( 'YYYY-MM-DD' ) }
					theme={'light'}
				/>
			</div>
			<div className="storeengine-flex storeengine-flex-gap-16 storeengine-flex-align-center">
					<span className="storeengine-title">{__('Compare To:', 'storeengine')}</span>
					<div className="storeengine-flex storeengine-dashboard-section__filters--filter storeengine-flex-gap-16 storeengine-flex-align-center">
						<Select
							name="compare_to"
							className="storeengine-select"
							classNamePrefix="storeengine-react-select"
							placeholder={ __( 'Compare To', 'storeengine' ) }
							options={ compareOptions }
							isClearable={ false }
							value={ compareOptions.find(
								( i ) => i.value === compare
							) }
							onChange={ ( { value } ) =>
								onUpdateFilter( { from, to, compare: value } )
							}
						/>
					</div>
			</div>
			
		</div>
	);
};

export default FiltersHeader;
