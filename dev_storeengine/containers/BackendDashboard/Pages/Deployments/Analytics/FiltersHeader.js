import React, { useEffect, useMemo } from 'react';
import { __ } from '@wordpress/i18n';
import Select from 'react-select';
import { convertToServerTime, get_route_path } from '@Utils/helper';
import {
	compareOptions,
	CustomDateRangeOption,
	generateDateRangeOptions,
} from './helper';
import { useNavigate } from 'react-router-dom';
import moment from 'moment';
import Datepicker from '@kodezen/react-datepicker';
import './styles.scss';

const FiltersHeader = ( {
	product,
	filterType,
	setFilterType,
	from = '',
	to = '',
	compare = '',
	startDate = '',
	onUpdateFilter,
	deploymentItems,
} ) => {
	const navigate = useNavigate();
	const filterDropdownOptions = useMemo(
		() => generateDateRangeOptions( startDate ),
		[ from, to, startDate ]
	);

	useEffect( () => {
		if ( ! filterType && product ) {
			setFilterType( filterDropdownOptions[ 0 ].value );
		}
	}, [ filterType, product ] );

	return (
		<div className="storeengine-analytics-section__filters storeengine-mb-6">
			<div className="storeengine-flex storeengine-analytics-section__filters--filter storeengine-flex-align-center">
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
					// minDate={ startDate }
					maxDate={ moment().format( 'YYYY-MM-DD' ) }
					theme={'light'}
				/>
			</div>
			<Select
				name="compare_to"
				className="storeengine-select"
				classNamePrefix="storeengine-react-select"
				placeholder={ __( 'Compare To', 'storeengine' ) }
				options={ compareOptions }
				isClearable={ false }
				value={ compareOptions.find( ( i ) => i.value === compare ) }
				onChange={ ( { value } ) =>
					onUpdateFilter( { from, to, compare: value } )
				}
			/>
			<div className="storeengine-flex storeengine-analytics-section__filters--filter storeengine-flex-gap-16 storeengine-flex-align-center">
				<Select
					name="deployment"
					className="storeengine-select storeengine-analytics-product"
					classNamePrefix="storeengine-react-select"
					placeholder={ __( 'Select A Product', 'storeengine' ) }
					value={ deploymentItems.find(
						( i ) => i.value === product
					) }
					onChange={ ( { value } ) =>
						navigate(
							get_route_path( {
								page: 'storeengine-deployments',
								path: 'analytics',
								id: value,
							} )
						)
					}
					options={ deploymentItems }
				/>
			</div>
		</div>
	);
};

export default FiltersHeader;
