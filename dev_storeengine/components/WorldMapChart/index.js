import React, { memo, useEffect, useRef, useState } from 'react';
import {
	formatNumberShorthand,
	get_assets_url,
	isFunction,
} from '@Utils/helper';
import * as echarts from 'echarts';
import { __, _n, sprintf } from '@wordpress/i18n';
import Button from '@Components/Button';
import ReactEChartsCore from 'echarts-for-react/lib/core';

import './styles.scss';

const defaultToolTipFormatter = ( { name, value } ) => {
	value =
		params.value && ! isNaN( params.value ) ? Number( params.value ) : 0;
	if ( value === 0 ) {
		return '';
	}
	const items = sprintf(
		// translators: %s: Item count in shorthand notation (e.g. 2.5k).
		_n( 'Item: %s', 'Items: %s', value, 'storeengine' ),
		formatNumberShorthand( value )
	);

	return `<b>${ name }</b><br>${ items }`;
};

const WorldMapChart = ( { data = [], name, tooltip } ) => {
	const [ mapReady, setMapReady ] = useState( false );
	const [ zoom, setZoom ] = useState( 1.2 );
	const chartRef = useRef( null );

	useEffect( () => {
		fetch( get_assets_url( 'countries.geojson' ) )
			.then( ( r ) => r.json() )
			.then( ( geoJson ) => {
				echarts.registerMap( 'world', geoJson );
				setMapReady( true );
			} );
	}, [] );

	const maxValue = Math.max( ...data.map( ( d ) => d.value ), 1 );
	const chartName = name ? { name } : {};
	const tooltipFormatter =
		tooltip && isFunction( tooltip )
			? {
					formatter: ( params ) => {
						const value =
							params.value && ! isNaN( params.value )
								? Number( params.value )
								: 0;
						if ( value === 0 ) {
							return '';
						}
						return tooltip( {
							name: params.name,
							value,
						} );
					},
			  }
			: true === tooltip
			? { formatter: defaultToolTipFormatter }
			: {};

	const mapOptions = () => ( {
		tooltip: {
			trigger: 'item',
			backgroundColor: '#fff',
			borderColor: '#ddd',
			borderWidth: 1,
			borderRadius: 4,
			textStyle: { color: '#000' },
			...tooltipFormatter,
		},
		visualMap: {
			min: 0,
			max: maxValue,
			left: 'right', // center or 5%
			orient: 'horizontal', // vertical
			calculable: true,
			realtime: true,
			inRange: { color: [ '#d6eaf8', '#008DFF' ] },
			textStyle: { color: '#666' },
		},
		geo: {
			map: 'world',
			roam: 'move',
			zoom,
			itemStyle: {
				areaColor: '#eeeeee',
				borderColor: '#999',
				borderWidth: 0.5,
			},
			emphasis: {
				itemStyle: {
					areaColor: '#aed6f1',
					shadowBlur: 10,
					shadowColor: '#ADB5C2',
				},
				label: {
					show: true,
					fontWeight: 'bold',
					textShadowColor: '#F5F6F7',
					textShadowBlur: 3,
					textShadowOffsetX: 0,
					textShadowOffsetY: 0,
				},
			},
			scaleLimit: {
				min: 1,
				max: 10,
			},
			notMerge: false,
		},
		series: [
			{
				...chartName,
				type: 'map',
				map: 'world',
				geoIndex: 0,
				data,
			},
		],
	} );

	const updateZoom = ( z ) => {
		if ( 10 < z || 0.5 > z ) {
			return;
		}
		setZoom( z );
		const chart = chartRef.current.getEchartsInstance();
		chart.setOption( { series: [ { zoom: z, roam: 'move' } ] } );
	};

	const resetMap = () => {
		setZoom( 1.2 );
		const chart = chartRef.current.getEchartsInstance();
		chart.clear();
		chart.setOption( mapOptions() );
	};

	return (
		<>
			{ mapReady && (
				<div className="storeengine-width-60 storeengine-map-chart__wrapper">
					<div className="storeengine-map-chart__controls">
						<Button
							onClick={ () =>
								updateZoom( Math.min( zoom + 0.5, 10 ) )
							}
							type="button"
							icon={
								<span
									className="storeengine-icon storeengine-icon--add"
									aria-hidden={ true }
								/>
							}
							preset="white"
							border="gray"
							suffix="map-controls"
							ariaLabel={ __( 'Zoom In', 'storeengine' ) }
						/>
						<Button
							onClick={ () =>
								updateZoom( Math.max( zoom - 0.5, 1.2 ) )
							}
							type="button"
							icon={
								<span
									className="storeengine-icon storeengine-icon--minus"
									aria-hidden={ true }
								/>
							}
							preset="white"
							border="gray"
							suffix="map-controls"
							ariaLabel={ __( 'Zoom Out', 'storeengine' ) }
						/>
						<Button
							onClick={ () => resetMap() }
							type="button"
							icon={
								<span
									className="storeengine-icon storeengine-icon--reset"
									aria-hidden={ true }
								/>
							}
							preset="white"
							border="gray"
							suffix="map-controls"
							ariaLabel={ __( 'Reset Map', 'storeengine' ) }
						/>
					</div>
					<div className="storeengine-map-chart__container">
						<ReactEChartsCore
							ref={ chartRef }
							echarts={ echarts }
							option={ mapOptions() }
							style={ { height: 450, width: '100%' } }
							lazyUpdate
						/>
					</div>
				</div>
			) }
		</>
	);
};

export default memo( WorldMapChart );
