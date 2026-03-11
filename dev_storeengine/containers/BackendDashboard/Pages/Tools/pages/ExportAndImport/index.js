import { __ } from '@wordpress/i18n';
import { Formik, Form } from 'formik';
import FormInner from './FormInner';

const ExportAndImport = () => {
	return (
		<div>
			<h3 className="storeengine-heading">
				{ __( 'CSV Import / Export', 'storeengine' ) }
			</h3>

			<div className="storeengine-export-import-forms">
				<Formik
					initialValues={ {
						export_type: '',
						import_type: '',
						rcp_export_type: '',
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

export default ExportAndImport;
