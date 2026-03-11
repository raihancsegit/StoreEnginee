import { __ } from '@wordpress/i18n';
import { Form, Formik, useFormikContext } from 'formik';
import React from 'react';
import FormInner from './FormInner';

const Freemius = () => {
	return (
		<div>
			<h3 className="storeengine-heading">
				{ __( 'Freemius Import', 'storeengine' ) }
			</h3>

			<div className="storeengine-export-import-forms">
				<Formik
					initialValues={ {
						product_id: '',
						freemius_product_id: '',
						import_api_key: '',
					} }
					onSubmit={ ( values ) => {} }
				>
					<Form>
						<FormInner />
					</Form>
				</Formik>
			</div>
		</div>
	);
};

export default Freemius;
