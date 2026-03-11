import Button from '@Components/Button';
import React, { useState } from 'react';
import { __ } from '@wordpress/i18n';

const Builder = ( {
	name,
	defaultValue,
	saveValueHandler,
	suffix,
	editorUrl,
	syncHandler,
} ) => {
	const [ isOpen, setIsOpen ] = useState( false );
	const [ loading, setLoading ] = useState( false );

	const url =
		editorUrl ||
		( typeof window !== 'undefined'
			? `${ window.location.origin }/wp-admin/post-new.php`
			: '/wp-admin/post-new.php' );

	const onRequestClose = async () => {
		setLoading( true );
		await Promise.resolve();
		try {
			if ( syncHandler ) {
				await syncHandler();
			}
		} catch ( error ) {
			// silent
		} finally {
			setLoading( false );
			setIsOpen( false );
		}
	};

	return (
		<div
			className={ `storeengine-editor-container storeengine-editor-container--${ suffix }` }
		>
			<div className="store-editor-preview">
				<iframe
					title={ __( 'Gutenberg Editor', 'storeengien' ) }
					src={ url }
					allowFullScreen
					width={ '100%' }
					height={ '100%' }
				/>
			</div>
			<div className="store-editor-preview-overlay"></div>
			<Button
				label={ __( 'Show In Editor', 'storeengien' ) }
				onClick={ () => setIsOpen( true ) }
				suffix="editor-full-screen"
			/>

			{ isOpen && (
				<div
					className="storeengine-gutenberg-editor-overlay"
					role="dialog"
					aria-modal="true"
				>
					<div className="storeengine-gutenberg-editor">
						<div className="storeengine-gutenberg-editor__header">
							<span className="storeengine-title">
								{ __( 'Editor', 'storeengine' ) }
							</span>
							<Button
								ariaLabel={ __(
									'Close editor',
									'storeengien'
								) }
								onClick={ () => onRequestClose() }
								preset="white"
								isLoading={ loading }
								icon={
									<span className="storeengine-icon storeengine-icon--close"></span>
								}
							/>
						</div>
						<iframe
							title={ __( 'Gutenberg Editor', 'storeengien' ) }
							src={ url }
							allowFullScreen
						/>
					</div>
				</div>
			) }
		</div>
	);
};

export default Builder;
