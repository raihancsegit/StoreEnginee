import React, { useEffect, useState } from 'react';
import { FormTokenField } from '@wordpress/components';
import { useDispatch, useSelector } from 'react-redux';
import { createNewTags, fetchAllTags } from '@Redux/Slices/tagsSlice/tagsSlice';
import { getTagSuggestions, prepareSavedTags } from '@Utils/helper';
import './styles.scss';

const Tags = ( props ) => {
	const { values, saveValueHandler, type, label } = props;
	const [ suggestions, setSuggestions ] = useState( [] );

	const productTags = useSelector( ( state ) => state.tags );

	const dispatch = useDispatch();
	const tagsAllData = type === 'product' ? productTags.data : [];

	useEffect( () => {
		if ( type === 'product' ) {
			if (
				! productTags.data ||
				( productTags && productTags.data.length <= 1 )
			) {
				dispatch( fetchAllTags( {} ) );
			}
		}
	}, [] );

	useEffect( () => {
		if ( type === 'product' ) {
			if ( productTags.data?.length ) {
				setSuggestions( getTagSuggestions( productTags?.data ) );
			}
		}
	}, [ tagsAllData ] );

	const onChangeSavedValue = ( allTags ) => {
		const name = type === 'product' && 'storeengine_product_tag';

		const existingTags = tagsAllData.filter( ( item ) =>
			allTags.includes( item.name )
		);

		const existingIds = existingTags.map( ( item ) => item.id );

		const newTags = allTags.filter(
			( tag ) => ! existingTags.some( ( item ) => item.name === tag )
		);
		if ( values && allTags.length < values.length ) {
			saveValueHandler( name, existingIds );
			return;
		}

		if ( existingIds.length > 0 ) {
			saveValueHandler(
				name,
				values ? [ ...values, ...existingIds ] : [ ...existingIds ]
			);
		}

		if ( newTags.length > 0 && type === 'product' ) {
			Promise.all(
				newTags.map( ( tag ) => {
					return dispatch( createNewTags( { name: tag } ) ).then(
						( { payload: data } ) => data?.id || data?.term_id
					);
				} )
			).then( ( newTagIds ) => {
				saveValueHandler(
					name,
					values ? [ ...values, ...newTagIds ] : newTagIds
				);
			} );
		}
	};

	return (
		<div className="storeengine-widget storeengine-widget--tags">
			<h4 className="storeengine-title">{ label }</h4>
			<div className="storeengine-widget__body">
				<FormTokenField
					__next40pxDefaultSize={ true }
					__nextHasNoMarginBottom={ true }
					value={ prepareSavedTags( tagsAllData, values ) }
					suggestions={ suggestions }
					onChange={ ( allTags ) => {
						onChangeSavedValue( allTags );
					} }
				/>
			</div>
		</div>
	);
};

export default Tags;
