import React from 'react';
import { Line } from 'react-chartjs-2';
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
	TimeScale,
} from 'chart.js';
import { formatCurrencyShorthand, formatNumberShorthand } from '@Utils/helper';
import { sprintf, __, _x } from '@wordpress/i18n';
import Preloader from '@Components/Loader/Preloader';
import AnalyticsSectionHeader from '@Components/AnalyticsSectionHeader';
import { decodeEntities } from '@wordpress/html-entities';

import '../styles.scss';

ChartJS.register(
	CategoryScale,
	LinearScale,
	PointElement,
	LineElement,
	Title,
	Tooltip,
	Legend,
	ArcElement,
	TimeScale
);

const verticalHoverLine = {
	id: 'verticalHoverLine',
	afterDraw( chart ) {
		if ( ! chart.scales?.y ) {
			return;
		}

		const activeElements = chart.tooltip?.getActiveElements?.() || [];
		if ( activeElements.length > 0 ) {
			const ctx = chart.ctx;
			const { x } = activeElements[ 0 ].element;
			const yAxis = chart.scales.y;

			ctx.save();
			ctx.beginPath();
			ctx.setLineDash( [ 4, 4 ] );
			ctx.moveTo( x, yAxis.top );
			ctx.lineTo( x, yAxis.bottom );
			ctx.lineWidth = 1;
			ctx.strokeStyle = 'rgba(221, 222, 223, 0.8)';
			ctx.stroke();
			ctx.restore();
		}
	},
};

ChartJS.register( verticalHoverLine );

const lineOptions = {
	responsive: true,
	interaction: { mode: 'index', intersect: false },
	plugins: {
		tooltip: {
			callbacks: {
				label: ( tooltipItem ) => {
					if ( tooltipItem.dataset.format ) {
						return sprintf(
							// translators: %1$s: Dataset Tooltip Label, %2$s: Dataset Tooltip Value
							_x(
								'%1$s: %2$s',
								'Chart tooltip label with currency formatting',
								'storeengine'
							),
							tooltipItem.dataset.label,
							decodeEntities(
								formatCurrencyShorthand( tooltipItem.raw )
							)
						);
					}

					return sprintf(
						// translators: %1$s: Dataset Tooltip Label, %2$s: Dataset Tooltip Value
						_x(
							'%1$s: %2$s',
							'Chart tooltip label with number formatting',
							'storeengine'
						),
						tooltipItem.dataset.label,
						formatNumberShorthand( tooltipItem.raw )
					);
				},
			},
			boxPadding: 2,
			boxWidth: 1,
		},
		legend: {
			position: 'top',
			align: 'end',
			labels: {
				usePointStyle: true,
				pointStyle: 'circle',
				boxWidth: 7,
				boxHeight: 7,
			},
		},
	},
	scales: {
		y: {
			ticks: {
				callback( value ) {
					return formatNumberShorthand( value );
				},
			},
		},
		x: {
			ticks: {
				minRotation: 60,
				maxRotation: 60,
				callback( value ) {
					return this.getLabelForValue( value ).split( ',' )[ 0 ];
				},
			},
			grid: { display: false },
		},
	},
};

const SalesGrowth = ( { growth_report, timeline, loading } ) => {
	return (
		<div className="storeengine-dashboard-chart-container storeengine-mb-6">
			<AnalyticsSectionHeader
				label={ __( 'Sales Growth', 'storeengine' ) }
				timeline={ timeline }
			/>
			<div className="storeengine-dashboard-chart-container__chart-wrapper">
				{ loading ? (
					<Preloader />
				) : (
					<div className="storeengine-fade-in">
						{ growth_report?.labels?.length > 0 ? (
							<Line
								data={ growth_report }
								options={ lineOptions }
								plugins={ [ verticalHoverLine ] }
								width={ 1120 }
								height={ 310 }
							/>
						) : (
							<p className="text-center">
								{ __( 'Not Enough Data', 'storeengine' ) }
							</p>
						) }
					</div>
				) }
			</div>
		</div>
	);
};

export default SalesGrowth;
