import { __ } from '@wordpress/i18n';
import { Field, useFormikContext } from 'formik';
import FormHeading from '../Component/FormHeading';
import Label from '@Components/Formik/Label';

import './styles.scss';

const Product = () => {
	const { values, setFieldValue } = useFormikContext();
	const { decide_later } = values;

	return (
		<div className="storeengine-setup-product">
			<div className="storeengine-setup-header--icon">
				<span className="storeengine-icon storeengine-icon--box" />
			</div>
			<FormHeading
				title={ __( 'Product Type', 'storeengine' ) }
				subHeading={ __(
					'What type of products will you be selling?',
					'storeengine'
				) }
			/>
			<div className="storeengine-setup-product__products storeengine-flex storeengine-flex-gap-16 storeengine-mt-6">
				<div
					className={ `storeengine-flex storeengine-flex-gap-12 storeengine-setup-product__item ${
						values.physical_products ? 'active' : ''
					}` }
				>
					<Label
						htmlFor="physical_products"
						title={ __( 'Physical Products', 'storeengine' ) }
						subtitle={ __(
							'Physical products, Digital products',
							'storeengine'
						) }
					/>
					<Field
						id="physical_products"
						className="storeengine-setup-wizard-checkbox"
						type="checkbox"
						name="physical_products"
						disabled={ decide_later }
					/>
				</div>
				<div
					className={ `storeengine-flex storeengine-flex-gap-12 storeengine-setup-product__item ${
						values.digital_products ? 'active' : ''
					}` }
				>
					<Label
						htmlFor="digital_products"
						title={ __( 'Digital Products', 'storeengine' ) }
						subtitle={ __(
							'Downloadable files, licenses',
							'storeengine'
						) }
					/>
					<Field
						id="digital_products"
						className="storeengine-setup-wizard-checkbox"
						type="checkbox"
						name="digital_products"
						disabled={ decide_later }
					/>
				</div>
			</div>

			<div className="storeengine-setup-product__products storeengine-flex storeengine-flex-gap-16 storeengine-mt-4 storeengine-mb-6">
				<div
					className={ `storeengine-flex storeengine-flex-gap-12 storeengine-setup-product__item ${
						values.service_products ? 'active' : ''
					}` }
				>
					<Label
						htmlFor="service_products"
						title={ __( 'Service', 'storeengine' ) }
						subtitle={ __(
							'Coaching, housekeeping, consulting',
							'storeengine'
						) }
					/>
					<Field
						id="service_products"
						className="storeengine-setup-wizard-checkbox"
						type="checkbox"
						name="service_products"
						disabled={ decide_later }
					/>
				</div>
				<div
					className={ `storeengine-flex storeengine-flex-gap-12 storeengine-setup-product__item ${
						decide_later ? 'active' : ''
					}` }
				>
					<Label
						htmlFor="decide_later"
						title={ __( "I'll decide later", 'storeengine' ) }
					/>
					<Field
						id="decide_later"
						className="storeengine-setup-wizard-checkbox"
						type="checkbox"
						name="decide_later"
						onClick={ () => {
							if ( ! decide_later ) {
								setFieldValue( 'digital_products', false );
								setFieldValue( 'physical_products', false );
								setFieldValue( 'service_products', false );
							}
						} }
					/>
				</div>
			</div>
			<div className="storeengine-setup-product__additional-features">
				<h2>{ __( 'Additional Features', 'storeengine' ) }</h2>
				<div className="storeengine-flex storeengine-flex-gap-16">
					<div
						className={ `storeengine-flex storeengine-flex-gap-12 storeengine-setup-product__item ${
							values.membership_support ? 'active' : ''
						}` }
					>
						<div className="storeengine-flex storeengine-flex-gap-12 storeengine-flex-align-center">
							<span className="storeengine-icon storeengine-icon--membership"></span>
							<Label
								htmlFor="membership_support"
								title={ __(
									'Membership Support',
									'storeengine'
								) }
								subtitle={ __(
									'Create members-only products',
									'storeengine'
								) }
							/>
						</div>
						<Field
							id="membership_support"
							className="storeengine-setup-wizard-checkbox"
							type="checkbox"
							name="membership_support"
						/>
					</div>
					<div
						className={ `storeengine-flex storeengine-flex-gap-12 storeengine-setup-product__item ${
							values.affiliate_support ? 'active' : ''
						}` }
					>
						<div className="storeengine-flex storeengine-flex-gap-12 storeengine-flex-align-center">
							<span className="storeengine-icon storeengine-icon--affiliate-alt"></span>
							<Label
								htmlFor="affiliate_support"
								title={ __(
									'Affiliate Support',
									'storeengine'
								) }
								subtitle={ __(
									'Affiliate marketing and commission',
									'storeengine'
								) }
							/>
						</div>
						<Field
							id="affiliate_support"
							className="storeengine-setup-wizard-checkbox"
							type="checkbox"
							name="affiliate_support"
						/>
					</div>
				</div>
			</div>
		</div>
	);
};

export default Product;
