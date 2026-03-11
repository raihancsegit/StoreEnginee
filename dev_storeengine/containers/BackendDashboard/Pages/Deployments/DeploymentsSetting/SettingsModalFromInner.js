import { __, sprintf, _x } from '@wordpress/i18n';
import { Field, useFormikContext } from 'formik';
import Label from '@Components/Formik/Label';
import Button from '@Components/Button';
import { plugin_root_url, runUploader } from '@Utils/helper';

import '../styles.scss';

const productTypes = [
	{
		label: __( 'WordPress Plugin', 'storeengine' ),
		value: 'wordpress-plugin',
		disabled: false,
	},
	{
		label: __( 'WordPress Theme (Coming Soon)', 'storeengine' ),
		value: 'wordpress-theme',
		disabled: true,
	},
	{
		label: __(
			'Others: Desktop App, Custom Project, etc. (Coming Soon)',
			'storeengine'
		),
		value: 'other',
		disabled: true,
	},
];

const planTypes = [
	{ label: __( 'Free', 'storeengine' ), value: 'free' },
	{ label: __( 'Pro', 'storeengine' ), value: 'pro' },
	{ label: __( 'Freemium', 'storeengine' ), value: 'freemium' },
];

const DeploymentSettingsModalFromInner = () => {
	const { values, setFieldValue } = useFormikContext();

	const handleIconUpload = async () => {
		const attachment = await runUploader( {
			attachment_id: values.icon.id,
			title: __( 'Select or Upload A File', 'storeengine' ),
			button_text: __( 'Use This File', 'storeengine' ),
		} );

		setFieldValue( 'icon', { url: attachment.url, id: attachment.id } );
	};

	const generateSlug = ( value ) => {
		return value
			.toLowerCase()
			.replace( /[^a-z0-9-]/g, ' ' )
			.replace( /\s+/g, ' ' )
			.replace( /\s+/g, '-' );
	};

	return (
		<>
			<div className="storeengine-mb-4">
				<Label
					title={ __( 'Product Type', 'storeengine' ) }
					isRequired={ true }
				/>
				<div className="storeengine-flex storeengine-flex-column storeengine-flex-gap-4">
					{ productTypes.map( ( item, index ) => (
						<label
							key={ index }
							className={ `storeengine-title${
								item.disabled ? ' disabled' : ''
							}` }
							htmlFor={ `productType-${ index }` }
						>
							<Field
								id={ `productType-${ index }` }
								name="product_type"
								type="radio"
								value={ item.value }
								disabled={ item.disabled }
							/>
							<span className="storeengine-radio-label">
								{ item.label }
							</span>
						</label>
					) ) }
				</div>
			</div>
			<div className="storeengine-mb-4">
				<Label
					title={ __( 'Plan Type', 'storeengine' ) }
					isRequired={ true }
				/>
				<div className="storeengine-flex storeengine-flex-column storeengine-flex-gap-4">
					{ planTypes.map( ( item, index ) => (
						<label
							key={ index }
							className="storeengine-title"
							htmlFor={ `plan_type-${ index }` }
						>
							<Field
								id={ `plan_type-${ index }` }
								name="plan_type"
								type="radio"
								value={ item.value }
							/>
							<span className="storeengine-radio-label">
								{ item.label }
							</span>
						</label>
					) ) }
				</div>
			</div>
			{ [ 'wordpress-plugin', 'wordpress-theme' ].includes(
				values?.product_type
			) && (
				<>
					<div className="storeengine-mb-4">
						<Label
							htmlFor="product_slug"
							title={ __( 'Slug', 'storeengine' ) }
							isRequired={ true }
						/>
						<Field
							id="product_slug"
							name="product_slug"
							placeholder={ __(
								'Enter Your Plugin/theme slug',
								'storeengine'
							) }
							onBlur={ ( e ) =>
								setFieldValue(
									'product_slug',
									generateSlug( e.target.value )
								)
							}
							className="storeengine-input storeengine-mt-2"
							required
						/>
					</div>
					{ 'freemium' === values?.plan_type && (
						<div className="storeengine-mb-4">
							<Label
								htmlFor="premium_slug"
								title={ __( 'Premium Slug', 'storeengine' ) }
								isRequired={ true }
							/>
							<Field
								id="premium_slug"
								name="premium_slug"
								placeholder={ __(
									'Enter Your Premium slug',
									'storeengine'
								) }
								onBlur={ ( e ) =>
									setFieldValue(
										'premium_slug',
										generateSlug( e.target.value )
									)
								}
								className="storeengine-input storeengine-mt-2"
								required
							/>
						</div>
					) }
				</>
			) }

			<div className="storeengine-mb-4">
				<Label
					title={ __( 'Product Icon', 'storeengine' ) }
					isRequired={ true }
				/>
				<div className="storeengine-flex storeengine-flex-row storeengine-flex-gap-8">
					<div className="storeengine-deployment--icon-preview">
						<div className="storeengine-flex storeengine-align-content-center storeengine-justify-content-center">
							{ values.icon.url && values.icon.id ? (
								<img
									className="product-icon"
									src={ values.icon.url }
									alt={ __( 'Product icon', 'storeengine' ) }
									width={ 300 }
									height={ 300 }
								/>
							) : (
								<div
									className="product-icon-empty"
									title={ __(
										'Click here to select or upload icon',
										'storeengine'
									) }
									onClick={ handleIconUpload }
									role="presentation"
									aria-label={ __(
										'Select or upload a icon',
										'storeengine'
									) }
								>
									<img
										src={
											plugin_root_url +
											'assets/images/thumbnail-placeholder-icon.svg'
										}
										aria-hidden={ true }
										alt={ __(
											'Product icon placeholder',
											'storeengine'
										) }
									/>
								</div>
							) }
						</div>
					</div>
					<div
						className="storeengine-flex storeengine-flex-column storeengine-flex-align-end storeengine-flex-justify-evenly"
						style={ { flex: 1 } }
					>
						{ values.icon.url && values.icon.id ? (
							<div className="storeengine-flex storeengine-flex-gap-8">
								<Button
									label={ __( 'Change Icon', 'storeengine' ) }
									onClick={ handleIconUpload }
								/>
								<Button
									label={ __( 'Remove', 'storeengine' ) }
									preset="gray"
									border="gray"
									onClick={ () =>
										setFieldValue( 'icon', {
											url: '',
											id: 0,
										} )
									}
								/>
							</div>
						) : (
							<Button
								label={ __( 'Upload Icon', 'storeengine' ) }
								onClick={ handleIconUpload }
							/>
						) }

						<div className="storeengine-title-subtitle textright">
							<p className="storeengine-sub-title-light">
								{ sprintf(
									// Translators: %s: Supported image types.
									__( 'Supports: %s.', 'storeengine' ),
									_x(
										'PNG, JPG/JPEG, GIF',
										'StoreEngine Deployment Icon supported file types.',
										'storeengine'
									)
								) }
							</p>
							<p className="storeengine-sub-title-light">
								{ __(
									'Recommended size: 300X300 pixels',
									'storeengine'
								) }
								<br />
								<small>
									{ __( 'Up to 200KB.', 'storeengine' ) }
								</small>
							</p>
						</div>
					</div>
				</div>
			</div>
		</>
	);
};

export default DeploymentSettingsModalFromInner;
