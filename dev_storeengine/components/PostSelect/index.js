import React, { useEffect, useState } from 'react';
import { useFormikContext } from 'formik';
import Select2 from 'react-select';
import { __, sprintf } from '@wordpress/i18n';
import { makeRequest2 } from '@Utils/helper';
import debounce from 'just-debounce-it';
import './styles.scss';

import PropTypes from 'prop-types';

const propTypes = {
	name: PropTypes.string,
	postType: PropTypes.string,
	productType: PropTypes.string,
	title: PropTypes.string,
	action: PropTypes.string,
	placeholder: PropTypes.string,
	subtitle: PropTypes.string,
	desc: PropTypes.string,
	isMulti: PropTypes.bool,
};

export default function PostSelect( {
	postType = '',
	productType = '',
	name,
	title = '',
	action = 'fetch_posts',
	placeholder = '',
	subtitle = '',
	desc = '',
	isMulti = false,
	position = 'bottom',
} ) {
	const { values, setFieldValue } = useFormikContext();
	const nameObj = name.split( '.' );
	const value = nameObj[ 1 ]
		? values[ nameObj[ 0 ] ][ nameObj[ 1 ] ]
		: values[ nameObj[ 0 ] ];
	const [ isFetch, setIsFetch ] = useState( false );
	const [ options, setOptions ] = useState( [] );

	const fetchDataHandler = async ( { keyword = '', postId = 0 } = {} ) => {
		// @TODO error handling.
		try {
			setIsFetch( true );

			const response = await makeRequest2( action, {
				postType,
				postId,
				keyword,
			} );

			setOptions( response );
		} catch ( error ) {
			console.error( 'Error fetching data:', error );
		} finally {
			setIsFetch( false );
		}
	};

	useEffect( () => {
		( async () => {
			if ( ! isMulti && parseInt( value ) ) {
				await fetchDataHandler( { postId: parseInt( value ) } );
			}
		} )();
	}, [ value ] );

	const onInputChangeHandler = debounce( async ( keyword ) => {
		const filterData = options.filter( ( item ) =>
			item.label.toLowerCase().includes( keyword )
		);
		if ( filterData.length === 0 ) {
			await fetchDataHandler( { keyword } );
		}
	}, 500 );

	const ID = name;

	const customStyles = {
		control: ( provided ) => ( { ...provided, cursor: 'pointer' } ),
	};

	return (
		<>
			<div className="storeengine-post-form-group">
				<div className="storeengine-post-form-info">
					{ title && <label htmlFor={ ID }>{ title }</label> }
					{ subtitle && (
						<span className="sub-title">{ subtitle }</span>
					) }
				</div>
				<div className="storeengine-post-form-body">
					<Select2
						id={ ID }
						className="storeengine-select--full"
						classNamePrefix="storeengine-react-select"
						placeholder={
							placeholder
								? placeholder
								: sprintf(
										// translators: %s: Post type
										__( 'Select a %s', 'storeengine' ),
										postType
								  )
						}
						menuPlacement={ position }
						name={ name }
						value={
							isMulti
								? value
								: options?.length &&
								  options?.filter(
										( item ) =>
											item.value === parseInt( value )
								  )
						}
						onChange={ ( option ) =>
							isMulti
								? setFieldValue( name, option )
								: setFieldValue(
										name,
										option ? option.value : 0
								  )
						}
						onInputChange={ onInputChangeHandler }
						options={ options }
						maxMenuHeight={ 160 }
						minMenuHeight={ 70 }
						isSearchable={ true }
						isLoading={ isFetch }
						onMenuOpen={ fetchDataHandler }
						theme={ ( theme ) => ( {
							...theme,
							colors: { ...theme.colors, primary: '#6104ff' },
						} ) }
						styles={ customStyles }
						isClearable={ true }
						isMulti={ isMulti }
					/>
					{ desc && <span className="desc">{ desc }</span> }
				</div>
			</div>
		</>
	);
}
PostSelect.propTypes = propTypes;
