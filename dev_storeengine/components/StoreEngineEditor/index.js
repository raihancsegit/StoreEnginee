import Button from '@Components/Button';
import { __ } from '@wordpress/i18n';
import React, { useEffect } from 'react';
import QuillEditor from './QuillEditor';
import Builder from './Builder';
import './styles.scss';

const StoreEngineEditor = ( props ) => {
	useEffect( () => {
		if ( props?.editorTypeValue === 'builder' ) {
			const toolbar = document.querySelector( '.ql-toolbar' );
			if ( toolbar ) {
				toolbar.remove();
			}
		}
	}, [ props?.editorTypeValue ] );

	return (
		<div className="storeengine-editor">
			<div className="storeengine-editor__header">
				<p className="storeengine-title">
					{ __( 'Product Description', 'storeengine' ) }
				</p>
				{ props.enableBuilder && (
					<div className="storeengine-editor__options">
						<Button
							size="sm"
							preset={
								props?.editorTypeValue === 'classic'
									? 'gray'
									: 'white'
							}
							onClick={ () => {
								props?.submitForm( 'classic' );
							} }
							label={ __( 'Classic Editor', 'storeengine' ) }
						/>
						{ props.hasID && (
							<Button
								size="sm"
								preset={
									props?.editorTypeValue === 'builder'
										? 'gray'
										: 'white'
								}
								onClick={ () => {
									props?.submitForm( 'builder' );
								} }
								label={ __( 'Builder', 'storeengine' ) }
							/>
						) }
					</div>
				) }
			</div>
			<div className="storeengine-editor__content">
				{ props?.editorTypeValue === 'classic' ? (
					<QuillEditor { ...props } />
				) : (
					<Builder { ...props } />
				) }
			</div>
		</div>
	);
};

export default StoreEngineEditor;
