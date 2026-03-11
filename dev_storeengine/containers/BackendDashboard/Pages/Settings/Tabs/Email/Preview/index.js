import React, { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { __ } from '@wordpress/i18n';
import { makeRequest } from '@Utils/helper';
import { useFormikContext } from 'formik';

const propTypes = {
	templateName: PropTypes.string,
	templateSubName: PropTypes.string,
};

export default function Preview( { templateName, templateSubName } ) {
	const { isSubmitting } = useFormikContext();
	const [ preview, setPreview ] = useState( '' );

	useEffect( () => {
		makeRequest(
			'preview_template',
			{
				templateName,
				templateSubName,
			},
			false,
			'_email'
		).then( ( res ) => {
			setPreview( res.data.data );
		} );
	}, [ isSubmitting, templateSubName, templateName ] );

	return (
		<React.Fragment>
			<div className="storeengine-email-template-preview">
				<h3 className="storeengine-heading">
					{ __( 'Template Preview', 'storeengine' ) }
				</h3>
				<iframe
					title={ __( 'Template Preview', 'storeengine' ) }
					srcDoc={ preview }
				></iframe>
			</div>
		</React.Fragment>
	);
}

Preview.propTypes = propTypes;
