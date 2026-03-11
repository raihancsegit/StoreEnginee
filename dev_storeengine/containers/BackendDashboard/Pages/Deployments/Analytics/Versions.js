import React from 'react';
import { Pie } from 'react-chartjs-2';
import {
	Chart as ChartJS,
	CategoryScale,
	LinearScale,
	PointElement,
	LineElement,
	Title,
	Tooltip,
	Legend,
	ArcElement,
} from 'chart.js';
import { formatNumberShorthand } from '@Utils/helper';
import { sprintf, __, _x } from '@wordpress/i18n';
import Preloader from '@Components/Loader/Preloader';
import ChangeRate from '@Containers/BackendDashboard/Pages/Deployments/Analytics/ChangeRate';
import AnalyticsSectionHeader from '@Components/AnalyticsSectionHeader';

import './styles.scss';

ChartJS.register(
	CategoryScale,
	LinearScale,
	PointElement,
	LineElement,
	Title,
	Tooltip,
	Legend,
	ArcElement
);

const pieOptions = {
	responsive: true,
	maintainAspectRatio: false,
	layout: {
		autoPadding: false,
		// padding: 0,
		left: 0,
		right: 0,
		top: -50,
		bottom: -50,
	},
	plugins: {
		legend: {
			position: 'right',
			labels: {
				usePointStyle: true,
				pointStyle: 'circle',
				boxWidth: 12,
				boxHeight: 12,
			},
		},
		tooltip: {
			boxPadding: 2,
			boxWidth: 1,
			callbacks: {
				title: () => '',
				label: ( tooltipItem ) => {
					return sprintf(
						// translators: %1$s: Dataset Tooltip Label, %2$s: Dataset Tooltip Value
						_x(
							'%1$s: %2$s',
							'Chart tooltip label formatting',
							'storeengine'
						),
						tooltipItem.label,
						formatNumberShorthand( tooltipItem.raw )
					);
				},
			},
		},
	},
};

/**
 * labels
 * datasets
 * @param {null | {chart_data: {labels: string[], datasets: []}, change_rate: number[]}} data
 * @param                                                                                timeline
 * @param {boolean}                                                                      [isSdkVersion]
 */
const Versions = ( { data, timeline, isSdkVersion = false, loading } ) => {
	const label = ! isSdkVersion
		? __( 'Versions', 'storeengine' )
		: __( 'SDK Versions', 'storeengine' );
	const columnLabel = ! isSdkVersion
		? __( 'Version', 'storeengine' )
		: __( 'SDK Version', 'storeengine' );

	return (
		<div
			className={ `storeengine-analytics-versions software-${
				isSdkVersion ? 'sdk-versions' : 'versions'
			} storeengine-analytics-chart-container storeengine-mb-6` }
		>
			<div className="storeengine-analytics-chart-container__chart-card">
				<AnalyticsSectionHeader label={ label } timeline={ timeline } />
				<div className="storeengine-analytics-chart-container__chart-wrapper">
					<div>
						{ loading ? (
							<Preloader />
						) : data?.chart_data?.labels?.length > 0 ? (
							<Pie
								data={ data.chart_data }
								options={ pieOptions }
								width={ 570 }
								height={ 285 }
							/>
						) : (
							<p className="text-center">
								{ __( 'Not Enough Data', 'storeengine' ) }
							</p>
						) }
					</div>
				</div>
			</div>
			<div className="storeengine-analytics-chart-container__chart-card">
				<AnalyticsSectionHeader label={ label } timeline={ timeline } />
				<div className="storeengine-analytics-version-table">
					<table>
						<thead>
							<tr>
								<th>{ columnLabel }</th>
								<th>{ __( 'Active Count', 'storeengine' ) }</th>
								<th>
									{ __( 'Change Rate (%)', 'storeengine' ) }
								</th>
							</tr>
						</thead>
						<tbody>
							{ loading ? (
								<tr>
									<td colSpan={ 3 }>
										<Preloader />
									</td>
								</tr>
							) : data?.chart_data?.labels?.length > 0 ? (
								data.chart_data.labels.map( ( item, index ) => (
									<tr key={ index }>
										<td>
											<span
												className="color-dot"
												style={ {
													background:
														data?.chart_data
															?.datasets?.[ 0 ]
															?.backgroundColor?.[
															index
														],
												} }
											/>
											{ item }
										</td>
										<td>
											{
												data?.chart_data
													?.datasets?.[ 0 ]?.data?.[
													index
												]
											}
										</td>
										<td>
											<ChangeRate
												rate={
													data?.change_rate?.[ index ]
												}
											/>
										</td>
									</tr>
								) )
							) : (
								<tr>
									<td colSpan={ 3 }>
										<p className="text-center">
											{ __(
												'Not Enough Data',
												'storeengine'
											) }
										</p>
									</td>
								</tr>
							) }
						</tbody>
					</table>
				</div>
			</div>
		</div>
	);
};

export default Versions;
