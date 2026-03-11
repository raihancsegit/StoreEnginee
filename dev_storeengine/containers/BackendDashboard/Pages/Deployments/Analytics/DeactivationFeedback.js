import React from 'react';
import { Pie } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { __, _x, sprintf } from '@wordpress/i18n';
import Preloader from '@Components/Loader/Preloader';
import { formatNumberShorthand } from '@Utils/helper';
import AnalyticsSectionHeader from '@Components/AnalyticsSectionHeader';

import './styles.scss';

ChartJS.register( ArcElement, Tooltip, Legend );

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
						// translators: %1$s: Dataset Tooltip Label, %2$s: Dataset Tooltip Value (percentage)
						_x(
							'%1$s: %2$s%%',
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

const DeactivationFeedback = ( { data, timeline, loading } ) => {
	return (
		<div className="storeengine-feedback-section storeengine-mb-6">
			<div className="storeengine-feedback-section__chart-card">
				<AnalyticsSectionHeader
					label={ __( 'Deactivation Feedbacks', 'storeengine' ) }
					timeline={ timeline }
				/>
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
			<div className="storeengine-feedback-section__list-card">
				<AnalyticsSectionHeader
					label={ __( 'Deactivation Feedbacks', 'storeengine' ) }
					timeline={ timeline }
				/>

				<div className="storeengine-feedback-section__scrollable">
					{ loading ? (
						<Preloader />
					) : data?.list_table?.length > 0 ? (
						data.list_table.map( ( feedback, index ) => (
							<div
								key={ index }
								className="storeengine-feedback-section__feedback-item"
							>
								<div className="feedback-label">
									<h4>{ feedback.reason }</h4>
									<span className="feedback-time">
										<span
											className="storeengine-flex storeengine-icon storeengine-icon--clock"
											aria-hidden={ true }
										/>
										<span>{ feedback.since }</span>
									</span>
								</div>
								<div
									className="feedback-details"
									dangerouslySetInnerHTML={ {
										__html: feedback.details,
									} }
								/>
							</div>
						) )
					) : (
						<p className="text-center">
							{ __( 'Not Enough Data', 'storeengine' ) }
						</p>
					) }
				</div>
			</div>
		</div>
	);
};

export default DeactivationFeedback;
