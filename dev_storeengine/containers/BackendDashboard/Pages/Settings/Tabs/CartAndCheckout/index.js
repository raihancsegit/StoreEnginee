import React from 'react';
import { useFormikContext } from 'formik';
import { __, _x } from '@wordpress/i18n';
import {
	TabContent,
	ContentSection,
} from '@Containers/BackendDashboard/Pages/Settings/Layouts';
import Select from 'react-select';
import Label from '@Components/Formik/Label';
import countries from '@Utils/countries';
import './styles.scss';
import Checkbox from '@Components/Formik/Checkbox';

const CountryListWithDefault = [
	{ label: __( 'Default', 'storeengine' ), value: 'none' },
	...countries,
];

const CartAndCheckout = () => {
	const {
		values: { checkout_default_country: country },
		setFieldValue,
	} = useFormikContext();

	return (
		<TabContent>
			<ContentSection
				slug={ 'cart' }
				label={ __( 'Cart', 'storeengine' ) }
			>
				<Checkbox
					title={ __( 'Mini Cart', 'storeengine' ) }
					name={ 'enable_floating_cart' }
				/>
			</ContentSection>
			<ContentSection
				slug={ 'checkout' }
				label={ __( 'Checkout', 'storeengine' ) }
			>
				<Checkbox
					title={ __(
						'Enable After Purchase Redirect',
						'storeengine'
					) }
					name={ 'enable_after_purchase_redirect' }
				/>
				<div className={ `storeengine-form-group` }>
					<Label title={ __( 'Default Country', 'storeengine' ) } />
					<Select
						id="checkout_default_country"
						name="checkout_default_country"
						className="storeengine-select storeengine-mt-2"
						classNamePrefix="storeengine-react-select"
						placeholder={ __( 'Select country', 'storeengine' ) }
						value={
							country
								? countries?.filter(
										( item ) => item.value === country
								  )
								: CountryListWithDefault[ 0 ]
						}
						options={ CountryListWithDefault }
						onChange={ ( option ) => {
							setFieldValue(
								'checkout_default_country',
								'none' === option.value ? '' : option.value
							);
						} }
						menuPlacement={ 'auto' }
					/>
				</div>
			</ContentSection>
		</TabContent>
	);
};

export default CartAndCheckout;
