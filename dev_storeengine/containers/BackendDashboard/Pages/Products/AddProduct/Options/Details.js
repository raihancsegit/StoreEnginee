import React, { useState } from 'react';
import { __ } from '@wordpress/i18n';
import { useFormikContext } from 'formik';
import PostTitle from '@Components/PostTitle';
import StoreEngineEditor from '@Components/StoreEngineEditor';
import Button from '@Components/Button';
import { admin_url } from '@Utils/helper';
import { getProductInitialValues } from '../helper';
import {
	updateProduct,
	getProduct,
} from '@Redux/Slices/productsSlice/productsSlice';
import { useDispatch } from 'react-redux';

const Details = () => {
	const { values, setFieldValue, setValues, submitForm } = useFormikContext();
	const [ showProductSummary, setShowProductSummary ] = useState( false );
	const dispatch = useDispatch();
	return (
		<div
			id="details"
			className="storeengine-content-section storeengine-content-section__details"
		>
			<p className="storeengine-heading">
				{ __( 'General', 'storeengine' ) }
			</p>
			<span className="storeengine-title">
				{ __( 'Product Title', 'storeengine' ) }
			</span>
			<div className="storeengine-post-title">
				<PostTitle
					label={ __( 'Add your product title here', 'storeengine' ) }
					postId={ values.id }
					defaultValue={ values.title }
					saveValueHandler={ setFieldValue }
					name="title"
					onBlurHandler={ () => {
						if ( ! values.id ) {
							setFieldValue( 'status', 'draft' );
							submitForm();
						}
					} }
				/>
			</div>

			<div
				className={ `storeengine-flex  storeengine-flex-column storeengine-flex-gap-8 ${
					! values.excerpt &&
					! showProductSummary &&
					'storeengine-mb-6'
				}` }
			>
				<div className="storeengine-flex storeengine-flex-align-center storeengine-flex-gap-8">
					<span className="storeengine-title">
						{ __( 'Product Summery', 'storeengine' ) }
					</span>
					<Button
						preset="transparent"
						icon={
							<span className="storeengine-icon storeengine-icon--edit" />
						}
						onClick={ () =>
							setShowProductSummary( ! showProductSummary )
						}
						suffix="edit-permalink storeengine-p-0"
						size="sm"
					/>
				</div>
				{ showProductSummary && (
					<>
						<div className="storeengine-flex storeengine-flex-align-center storeengine-flex-gap-8  storeengine-mb-6">
							<textarea
								id="excerpt"
								value={ values.excerpt }
								placeholder={ __(
									'Add product sumamry',
									'storeengine'
								) }
								onChange={ ( e ) =>
									setFieldValue( 'excerpt', e.target.value )
								}
								className="storeengine-textarea storeengine-p-4 storeengine-h-auto"
							/>
						</div>
					</>
				) }
			</div>

			{ values.excerpt && ! showProductSummary && (
				<div className="storeengine-mb-6 storeengine-pb-4 storeengine-pt-4">
					<span
						className="storeengine-title-subtitle"
						dangerouslySetInnerHTML={ {
							__html: values.excerpt,
						} }
					></span>
				</div>
			) }
			<div className="storeengine-product-description">
				<StoreEngineEditor
					name="content"
					defaultValue={ values.content }
					editorType="meta._storeengine_product_description_editor_type"
					editorTypeValue={
						values.meta._storeengine_product_description_editor_type
					}
					saveValueHandler={ setFieldValue }
					suffix="product"
					editorUrl={
						admin_url +
						'post.php?post=' +
						values?.id +
						'&action=edit'
					}
					hasID={ !! values.id }
					enableBuilder={ false }
					submitForm={ ( type ) =>
						dispatch(
							updateProduct( {
								id: values.id,
								formData: {
									...values,
									meta: {
										...values.mata,
										_storeengine_product_description_editor_type:
											type,
									},
								},
								enableNotification: false,
							} )
						).then( ( { payload: data } ) => {
							setValues(
								getProductInitialValues( data.id, [ data ] )
							);
						} )
					}
					syncHandler={ () => {
						if ( values?.id ) {
							dispatch( getProduct( values.id ) ).then(
								( { payload } ) => {
									setValues(
										getProductInitialValues( values?.id, [
											payload,
										] )
									);
								}
							);
						}
					} }
				/>
			</div>
		</div>
	);
};

export default Details;
