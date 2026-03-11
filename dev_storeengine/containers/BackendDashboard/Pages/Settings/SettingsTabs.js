import React, { useMemo, useEffect } from 'react';
import { get_route_path } from '@Utils/helper';
import { __ } from '@wordpress/i18n';
import { useFormikContext } from 'formik';
import { Link, useNavigate } from 'react-router-dom';
import { useLocationQuery } from '@Hooks';

// eslint-disable-next-line
/*global window */

const SettingsTabs = ( { tabs, setPath, path } ) => {
	const location = useLocationQuery();
	const navigate = useNavigate();
	const {
		values: { enable_product_tax },
	} = useFormikContext();

	const computedTabs = useMemo( () => {
		const tempTabs = [ ...tabs ];
		if ( enable_product_tax && window.StoreEngineGlobal.is_tax_enabled ) {
			return tempTabs;
		} else if (
			enable_product_tax &&
			! window.StoreEngineGlobal.is_tax_enabled
		) {
			tempTabs.push( {
				slug: 'tax',
				icon: 'tax',
				title: __( 'Tax', 'storeengine' ),
				className: 'tax',
				priority: 50,
			} );
		} else if ( false === enable_product_tax ) {
			return tempTabs.filter( ( tab ) => tab.slug !== 'tax' );
		}

		return tempTabs;
	}, [ enable_product_tax ] );

	useEffect( () => {
		const currentPath = location.getValue(
			'path',
			'general',
			computedTabs.map( ( i ) => i.slug )
		);
		navigate(
			get_route_path( {
				page: 'storeengine-settings',
				path: currentPath,
			} ),
			{ replace: true }
		);
		setPath( currentPath );
	}, [ location, computedTabs, path ] );

	const sortTabs = ( a, b ) => ( a.priority || 0 ) - ( b.priority || 0 );

	return (
		<>
			{ computedTabs.sort( sortTabs ).map( ( tabItem, tabIndex ) => {
				return (
					<div
						className={ `storeengine-tab-panel-control storeengine-tab-panel__item ${
							tabItem.name === path
								? 'storeengine-tab-panel__item--is-open'
								: ''
						}` }
						key={ tabIndex }
					>
						<Link
							to={ get_route_path( {
								page: 'storeengine-settings',
								path: tabItem.slug,
							} ) }
							className={ `storeengine-tab-item ${
								path === tabItem.slug
									? 'storeengine-tab-item--is-active'
									: ''
							}` }
						>
							<span
								className={ `storeengine-icon storeengine-icon--${ tabItem.icon }` }
								aria-hidden={ true }
							/>
							<div>
								<h3 className="storeengine-tab-item--title">
									{ tabItem.title }
								</h3>
								<p className="storeengine-tab-item--sub-title">
									{ tabItem.subtitle }
								</p>
							</div>
						</Link>
					</div>
				);
			} ) }
		</>
	);
};

export default SettingsTabs;
