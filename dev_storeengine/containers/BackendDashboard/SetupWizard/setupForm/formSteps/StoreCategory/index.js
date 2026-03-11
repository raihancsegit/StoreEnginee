import { __ } from '@wordpress/i18n';
import FormHeading from '../../Component/FormHeading';
import { Field, useFormikContext } from 'formik';
import Label from '@Components/Formik/Label';

import './styles.scss';

const StoreCategory = () => {
	const {
		values: { store_category },
		setFieldValue,
	} = useFormikContext();
	return (
		<div className="storeengine-setup-store-category">
			<div className="storeengine-setup-header--icon">
				<span
					className="storeengine-icon storeengine-icon--box"
					aria-hidden={ true }
				/>
			</div>
			<FormHeading
				title={ __( 'Store Category', 'storeengine' ) }
				subHeading={ __(
					'What best describes your store?',
					'storeengine'
				) }
			/>
			<div className="storeengine-flex storeengine-flex-gap-16 storeengine-mt-6 storeengine-mb-4">
				<div
					className={ `storeengine-flex storeengine-flex-gap-12 storeengine-setup-store-category__item ${
						store_category?.ecommerce ? 'active' : ''
					}` }
				>
					<div className="storeengine-flex storeengine-flex-gap-12 storeengine-flex-align-center">
						<span
							className="storeengine-icon storeengine-icon--house"
							aria-hidden={ true }
						/>
						<Label
							htmlFor="store_category.ecommerce"
							title={ __( 'E-commerce', 'storeengine' ) }
							subtitle={ __(
								'Physical products, Digital products',
								'storeengine'
							) }
						/>
					</div>
					<Field
						className="storeengine-setup-wizard-checkbox"
						type="checkbox"
						id="store_category.ecommerce"
						name="store_category.ecommerce"
					/>
				</div>
				<div className="storeengine-flex storeengine-flex-gap-12 storeengine-setup-store-category__item">
					<div className="storeengine-flex storeengine-flex-gap-12 storeengine-flex-align-center">
						<span
							className="storeengine-icon storeengine-icon--graduation-cap"
							aria-hidden={ true }
						/>
						<Label
							htmlFor="store_category.education"
							title={ __( 'Education', 'storeengine' ) }
							subtitle={ __(
								'Courses, mentorship, live sessions',
								'storeengine'
							) }
						/>
					</div>
					<Field
						className="storeengine-setup-wizard-checkbox"
						type="checkbox"
						id="store_category.education"
						name="store_category.education"
					/>
				</div>
			</div>
			<div className="storeengine-flex storeengine-flex-gap-16 storeengine-mb-4">
				<div
					className={ `storeengine-flex storeengine-flex-gap-12 storeengine-setup-store-category__item ${
						store_category.business ? 'active' : ''
					}` }
				>
					<div className="storeengine-flex storeengine-flex-gap-12 storeengine-flex-align-center">
						<span
							className="storeengine-icon storeengine-icon--briefcase"
							aria-hidden={ true }
						/>
						<Label
							htmlFor="store_category.business"
							title={ __( 'Business', 'storeengine' ) }
							subtitle={ __(
								'Consulting, services, freelancing'
							) }
						/>
					</div>
					<Field
						className="storeengine-setup-wizard-checkbox"
						type="checkbox"
						id="store_category.business"
						name="store_category.business"
					/>
				</div>
				<div className="storeengine-flex storeengine-flex-gap-12 storeengine-setup-store-category__item">
					<div className="storeengine-flex storeengine-flex-gap-12 storeengine-flex-align-center">
						<span
							className="storeengine-icon storeengine-icon--tv"
							aria-hidden={ true }
						/>
						<Label
							htmlFor="store_category.agency"
							title={ __( 'Agency', 'storeengine' ) }
							subtitle={ __(
								'Marketing, design, consulting',
								'storeengine'
							) }
						/>
					</div>
					<Field
						className="storeengine-setup-wizard-checkbox"
						type="checkbox"
						id="store_category.agency"
						name="store_category.agency"
					/>
				</div>
			</div>
			<div className="storeengine-flex storeengine-flex-gap-16 storeengine-mt-6">
				<div
					className={ `storeengine-flex storeengine-flex-gap-12 storeengine-setup-store-category__item ${
						store_category?.personal ? 'active' : ''
					}` }
				>
					<div className="storeengine-flex storeengine-flex-gap-12 storeengine-flex-align-center">
						<span
							className="storeengine-icon storeengine-icon--user-alt"
							aria-hidden={ true }
						/>
						<Label
							htmlFor="store_category.personal"
							title={ __( 'Personal', 'storeengine' ) }
							subtitle={ __(
								'Portfolio, Personal introduction',
								'storeengine'
							) }
						/>
					</div>
					<Field
						className="storeengine-setup-wizard-checkbox"
						type="checkbox"
						id="store_category.personal"
						name="store_category.personal"
					/>
				</div>
				<div className="storeengine-flex storeengine-flex-gap-12 storeengine-setup-store-category__item">
					<div className="storeengine-flex storeengine-flex-gap-12 storeengine-flex-align-center">
						<span
							className="storeengine-icon storeengine-icon--blog"
							aria-hidden={ true }
						/>
						<Label
							htmlFor="store_category.blog"
							title={ __( 'Blog', 'storeengine' ) }
							subtitle={ __(
								'Personal, Education, Health',
								'storeengine'
							) }
						/>
					</div>
					<Field
						className="storeengine-setup-wizard-checkbox"
						type="checkbox"
						id="store_category.blog"
						name="store_category.blog"
					/>
				</div>
			</div>
			<div className="storeengine-flex storeengine-flex-gap-16 storeengine-mt-6">
				<div
					className={ `storeengine-flex storeengine-flex-gap-12 storeengine-setup-store-category__item ${
						store_category?.saas ? 'active' : ''
					}` }
				>
					<div className="storeengine-flex storeengine-flex-gap-12 storeengine-flex-align-center">
						<span
							className="storeengine-icon storeengine-icon--rocket"
							aria-hidden={ true }
						/>
						<Label
							htmlFor="store_category.saas"
							title={ __( 'SaaS', 'storeengine' ) }
							subtitle={ __(
								'Software tools, subscriptions, services',
								'storeengine'
							) }
						/>
					</div>
					<Field
						className="storeengine-setup-wizard-checkbox"
						type="checkbox"
						id="store_category.saas"
						name="store_category.saas"
					/>
				</div>
				<div
					className={ `storeengine-flex storeengine-flex-gap-12 storeengine-setup-store-category__item ${
						store_category?.order ? 'active' : ''
					}` }
				>
					<Label
						htmlFor="store_category.other"
						title={ __( 'Other', 'storeengine' ) }
						subtitle={ __(
							'Category not listed above',
							'storeengine'
						) }
					/>
					<Field
						className="storeengine-setup-wizard-checkbox"
						type="checkbox"
						id="store_category.other"
						name="store_category.other"
					/>
				</div>
			</div>
		</div>
	);
};

export default StoreCategory;
