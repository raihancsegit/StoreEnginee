import React, { useEffect } from 'react';
import { CheckboxControl } from '@wordpress/components';
import { useDispatch, useSelector } from 'react-redux';
import { fetchAllCategories } from '@Redux/Slices/categorySlice/categorySlice';
import NewCategory from './NewCategory';
import { prepare_term_data } from '@Utils/helper';
import './styles.scss';

const propTypes = {};

const TermItem = ( { termItem, values, onChangeCategory } ) => {
	const nestedTerms = ( termItem.children || [] ).map( ( childItem ) => {
		return (
			<TermItem
				termItem={ childItem }
				key={ childItem.id }
				values={ values }
				onChangeCategory={ onChangeCategory }
				type="child"
			/>
		);
	} );

	return (
		<div className="term-list__item">
			<CheckboxControl
				__nextHasNoMarginBottom={ true }
				label={ termItem.name }
				value={ termItem.id }
				onChange={ ( status ) => onChangeCategory( status, termItem ) }
				checked={ values?.includes( termItem.id ) }
			/>
			{ nestedTerms }
		</div>
	);
};

const Categories = ( props ) => {
	const { values, saveValueHandler, type, label } = props;
	const productCategories = useSelector( ( state ) => state.categories );
	const dispatch = useDispatch();

	useEffect( () => {
		if ( type === 'product' ) {
			if (
				! productCategories.data ||
				( productCategories.data && productCategories.data.length <= 1 )
			) {
				dispatch( fetchAllCategories( {} ) );
			}
		}
	}, [] );

	const categoryAllData = 'product' === type ? productCategories.data : [];
	const onChangeCategory = ( status, item ) => {
		const name = type === 'product' && 'storeengine_product_category';
		if ( status ) {
			saveValueHandler( name, [ ...values, item.id ] );
		} else {
			saveValueHandler(
				name,
				values.filter(
					( catID ) => parseInt( catID ) !== parseInt( item.id )
				)
			);
		}
	};

	return (
		<div className="storeengine-widget storeengine-widget--category">
			<h4 className="storeengine-title">{ label }</h4>
			{ categoryAllData && categoryAllData.length > 0 && (
				<div className="storeengine-widget__body">
					<div className="term-list">
						{ prepare_term_data( categoryAllData ).map(
							( item, index ) => (
								<TermItem
									termItem={ item }
									key={ index }
									values={ values }
									onChangeCategory={ onChangeCategory }
								/>
							)
						) }
					</div>
				</div>
			) }

			<NewCategory
				data={ prepare_term_data( categoryAllData ) }
				type={ type }
			/>
		</div>
	);
};

Categories.propTypes = propTypes;
export default Categories;
