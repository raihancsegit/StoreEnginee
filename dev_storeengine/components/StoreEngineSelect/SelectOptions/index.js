import React from 'react';
import Option from './Option';
import GroupedOptions from './GroupedOptions';
import { __ } from '@wordpress/i18n';

const SelectOptions = ( {
	isGrouped,
	value,
	options,
	isMulti,
	multiSelectValue,
	searchOptions,
	handleSelectValue,
} ) => {
	return (
		<>
			{ isGrouped ? (
				<>
					{ options.length > 0 ? (
						<>
							{ options
								.filter( ( item ) => item.options.length > 0 )
								.map( ( groupItems, groupItemsIndex ) => (
									<GroupedOptions
										groupItems={ groupItems }
										handleSelectValue={ handleSelectValue }
										searchOptions={ searchOptions }
										multiSelectValue={ multiSelectValue }
										isMulti={ isMulti }
										groupItemsIndex={ groupItemsIndex }
										key={ groupItemsIndex }
									/>
								) ) }
						</>
					) : (
						<span className="storeengine-custom-select--default-text">
							{ __( 'No items found', 'storeengine' ) }
						</span>
					) }
				</>
			) : (
				<>
					{ options.length > 0 ? (
						<>
							{ isMulti ? (
								options
									?.filter( ( option ) => {
										const hasItem = multiSelectValue.filter(
											( item ) =>
												item.value === option.value
										);

										if ( hasItem.length !== 0 ) {
											return false;
										}
										return true;
									} )
									?.filter( ( option ) => {
										return option?.label
											?.toLowerCase()
											?.includes(
												searchOptions.toLowerCase()
											);
									} )
									.map( ( option, index ) => (
										<Option
											option={ option }
											index={ index }
											key={ index }
											handleSelectValue={
												handleSelectValue
											}
										/>
									) )
							) : (
								<>
									{ options
										?.filter( ( option ) => {
											const hasItem =
												option.value === value;

											if ( hasItem ) {
												return false;
											}
											return true;
										} )
										?.filter( ( option ) => {
											return option?.label
												?.toLowerCase()
												?.includes(
													searchOptions.toLowerCase()
												);
										} )
										?.map( ( option, index ) => {
											const suffix =
												value === option.value &&
												options.findIndex(
													( optionItem ) =>
														optionItem.value ===
														option.value
												) === index
													? 'storeengine-custom-select--option--active'
													: '';
											return (
												<Option
													option={ option }
													index={ index }
													key={ index }
													suffix={ suffix }
													handleSelectValue={
														handleSelectValue
													}
												/>
											);
										} ) }
								</>
							) }
						</>
					) : (
						<span className="storeengine-custom-select--default-text">
							{ __( 'No items found', 'storeengine' ) }
						</span>
					) }
				</>
			) }
		</>
	);
};

export default SelectOptions;
