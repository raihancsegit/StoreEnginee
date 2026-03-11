import React from 'react';
import Price from './Price';
import DisplayConditions from './DisplayConditions';
import Text from '@Components/Formik/Text';
import { __ } from '@wordpress/i18n';
import Number from '@Components/Formik/Number';
import { useFormikContext } from 'formik';
import Select from 'react-select';
import Checkbox from '@Components/Formik/Checkbox';
import Label from '@Components/Formik/Label';

import './styles.scss';

const discountOptions = [
	{ value: 'percentage', label: __( 'Percentage', 'storeengine' ) },
	{ value: 'fixed', label: __( 'Fixed', 'storeengine' ) },
];

const FormInner = () => {
	const { values, setFieldValue } = useFormikContext();

	return (
		<div className="storeengine-page-content storeengine-page-content--create-order-bumps">
			<div className="storeengine-content-section">
				<p className="storeengine-heading">
					{ __( 'Name', 'storeengine' ) }
				</p>
				<Text
					title={ __( 'Bump Name', 'storeengine' ) }
					name="title"
					value={ values?.title.rendered }
					placeholder={ __( 'Enter Here bump name', 'storeengine' ) }
					isRequired={ true }
				/>
			</div>

			<Price />
			<DisplayConditions />

			<div className="storeengine-content-section">
				<p className="storeengine-heading">
					{ __( 'Discount', 'storeengine' ) }
				</p>
				<div className="storeengine-flex storeengine-flex-gap-12">
					<Select
						className="storeengine-select storeengine-react-select--discount-type"
						classNamePrefix="storeengine-react-select"
						name="meta._storeengine_order_bump_discount_type"
						placeholder={ __( 'Select', 'storeengine' ) }
						value={ discountOptions.filter(
							( item ) =>
								item.value ===
								values?.meta
									?._storeengine_order_bump_discount_type
						) }
						options={ discountOptions }
						onChange={ ( e ) =>
							setFieldValue(
								'meta._storeengine_order_bump_discount_type',
								e.value
							)
						}
					/>
					{ values?.meta?._storeengine_order_bump_discount_type ===
					'percentage' ? (
						<Number
							name="meta._storeengine_order_bump_discount_amount"
							suffix="bump-discount"
							percentage
							step={ 1 }
							min={ 0 }
							isRequired
						/>
					) : (
						<Number
							name="meta._storeengine_order_bump_discount_amount"
							suffix="bump-discount"
							currency
							step={ 1 }
							min={ 0 }
							isRequired
						/>
					) }
				</div>
				<Checkbox
					title={ __( 'Auto Apply Discount', 'storeengine' ) }
					subtitle={ __(
						'When enabled, the discount applies automatically at checkout. When disabled, it applies only if the customer clicks the bump.',
						'storeengine'
					) }
					name="meta._storeengine_order_bump_discount_auto_apply"
					suffix="bump-discount"
				/>
			</div>

			<div className="storeengine-content-section">
				<p className="storeengine-heading">
					{ __( 'Add a description', 'storeengine' ) }
				</p>
				<Label title={ __( 'Bump description', 'storeengine' ) } />
				<textarea
					name="content"
					cols="55"
					rows="10"
					className="storeengine-textarea"
					value={ values?.content.raw }
					onChange={ ( e ) =>
						setFieldValue( 'content', e.target.value )
					}
				/>
				<small className="storeenginem-m-0">
					{ __(
						'Add a description that will get your customers excited about the offer.',
						'storeengine'
					) }
				</small>
			</div>

			<div className="storeengine-content-section">
				<p className="storeengine-heading">
					{ __( 'Custom call to action', 'storeengine' ) }
				</p>
				<Text
					title={ __( 'Call to action', 'storeengine' ) }
					name="meta._storeengine_order_bump_call_to_action"
					value={
						values?.meta?._storeengine_order_bump_call_to_action
					}
					placeholder={ __( 'Enter call to action', 'storeengine' ) }
				/>
				<small className="storeenginem-m-0">
					{ __(
						'Set a custom call to action for the bump.',
						'storeengine'
					) }
				</small>
			</div>

			<div className="storeengine-content-section">
				<p className="storeengine-heading">
					{ __( 'Priority', 'storeengine' ) }
				</p>
				<Number
					name="meta._storeengine_order_bump_priority"
					value={ values?.meta?._storeengine_order_bump_priority }
					step={ 1 }
					min={ 0 }
					max={ 10 }
				/>
				<small className="storeenginem-m-0">
					{ __(
						'Set the priority for the bump 0-10.',
						'storeengine'
					) }
				</small>
			</div>
		</div>
	);
};

export default FormInner;
