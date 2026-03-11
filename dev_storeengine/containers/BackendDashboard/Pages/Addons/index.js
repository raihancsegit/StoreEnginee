import React, { useEffect, useMemo } from 'react';
import SubTopBar from '@Components/SubTopBar';
import AddonCard from './AddonCard';
import CustomTableMessage from '@Components/Oops/CustomTableMessage';
import { Formik } from 'formik';
import Search from '@Components/Search';
import TopBar from '@Components/TopBar';
import GetHelp from '@Components/GetHelp';
import { __ } from '@wordpress/i18n';
import { useDispatch, useSelector } from 'react-redux';
import { fetchAddons } from '@Redux/Slices/addonSlice/addonSlice';
import { useLocationQuery } from '@Hooks';
import { useNavigate } from 'react-router-dom';
import { getAddonActiveStatus, prepare_admin_route_path } from '@Utils/helper';
import classNames from 'classnames';
import FilterOption from './FilterOption.js';
import { addonList, filterOptions } from './utils.js';

import './styles.scss';

const Addons = () => {
	const location = useLocationQuery();
	const navigate = useNavigate();
	const search = location
		.getValue( 'search', '' )
		.toString()
		.trim()
		.toLowerCase();
	const filter = location
		.getValue( 'filter', 'all' )
		.toString()
		.trim()
		.toLowerCase();
	const addonsSavedData = useSelector( ( state ) => state.addons );
	const dispatch = useDispatch();

	// addonsSavedData doesn't have new addon keys.
	const addonStates = useMemo( () => {
		const data = { ...addonsSavedData };
		addonList.forEach( ( { name } ) => {
			if ( undefined === data[ name ] ) {
				data[ name ] = getAddonActiveStatus( addonsSavedData, name );
			}
		} );
		return data;
	}, [ addonsSavedData ] );
	const filterAddons = ( params ) =>
		navigate( prepare_admin_route_path( 'storeengine-addons', params ) );

	useEffect( () => {
		dispatch( fetchAddons() );
	}, [] );

	/**
	 *
	 * @param {{[key:string]:boolean|undefined}} values
	 * @return {AddonData[]}
	 */
	const getAddonLists = ( values ) => {
		return addonList.filter( ( { label, name, details, tags, is_pro } ) => {
			if ( search ) {
				const _label = label.toLowerCase();
				const _details = details.toLowerCase();
				const found = [
					_label.includes( search ),
					name.includes( search ),
					details.includes( search ),
					tags.includes( search ),
					tags.join( ' ' ).includes( search ),
					tags.join( '' ).includes( search ),
				];

				for ( const _search of search
					.split( /[\s-_]/g )
					.filter( ( s ) => s.length >= 3 ) ) {
					found.push( _label.includes( _search ) );
					found.push( _details.includes( _search ) );
					found.push( tags.includes( _search ) );
					found.push( tags.join( ' ' ).includes( _search ) );
					found.push( tags.join( '' ).includes( _search ) );
				}

				// any match found.
				if ( ! found.includes( true ) ) {
					return false;
				}
			}

			switch ( filter ) {
				case 'active':
					return !! values[ name ];
				case 'inactive':
					return ! values[ name ];
				case 'pro':
					return !! is_pro;
				case 'free':
					return ! is_pro;
				case 'all':
				default:
					return true;
			}
		} );
	};

	return (
		<>
			<TopBar
				title={ __( 'Add-ons', 'storeengine' ) }
				render={ () => <GetHelp filterText={ [ 'addon' ] } /> }
			/>
			<SubTopBar heading={ __( 'Add-ons', 'storeengine' ) }></SubTopBar>
			<div className="storeengine-page-content ">
				<div className="storeengine-content-section storeengine-content-section--addons">
					<div className="storeengine-addons-wrap">
						<div className="storeengine-addons-filter-options">
							{ filterOptions.map( ( { title, slug }, index ) => (
								<FilterOption
									key={ index }
									title={ title }
									slug={ slug }
									isCurrent={ filter === slug }
									onClick={ ( f ) =>
										filterAddons( { search, filter: f } )
									}
								/>
							) ) }
						</div>
						<Search
							placeholder={ __(
								'Search Add-ons',
								'storeengine'
							) }
							onSearchHandler={ ( s ) =>
								filterAddons( { search: s, filter } )
							}
							defaultValue={ search }
						/>
					</div>
					<div className="storeengine-addons">
						<Formik
							enableReinitialize={ true }
							initialValues={ addonStates }
						>
							{ ( { setFieldValue, values } ) => {
								const addonLists = getAddonLists( values );
								return (
									<form>
										<div className="storeengine-dashboard-addon-cards">
											{ addonLists.length ? (
												addonLists.map(
													( item, index ) => (
														<AddonCard
															item={ item }
															key={ index }
															index={ index }
															value={
																values[
																	item.name
																]
															}
															setFieldValue={
																setFieldValue
															}
														/>
													)
												)
											) : (
												<div className="storeengine-dashboard-addon-cards-message">
													<CustomTableMessage
														title={ __(
															'No Addons Found!',
															'storeengine'
														) }
													/>
												</div>
											) }
										</div>
									</form>
								);
							} }
						</Formik>
					</div>
				</div>
			</div>
		</>
	);
};

export default Addons;
