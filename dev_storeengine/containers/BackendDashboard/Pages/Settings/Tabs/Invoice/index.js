import { __, _x } from '@wordpress/i18n';
import Select from 'react-select';
import { Field, useFormikContext } from 'formik';
import Checkbox from '@Components/Formik/Checkbox';
import Text from '@Components/Formik/Text';
import Textarea from '@Components/Formik/Textarea';
import LogoUpload from '@Components/UploadImage/LogoUpload';
import {
	dateOptions,
	dateShowOptions,
	displayInvoiceButtonOptions,
	emailAttachMentsOptions,
	paperSizes,
	viewPdfOptions,
} from './helper';

import './styles.scss';

const Invoice = () => {
	const { values, setFieldValue } = useFormikContext();
	const { invoice } = values;

	return (
		<div className="storeengine-tab-content">
			<h2 className="storeengine-heading">
				{ __( 'Invoice', 'storeengine' ) }
			</h2>
			<div className="storeengine-content-section storeengine-tab-content--section">
				<h2 className="storeengine-heading">
					{ __( 'Add Logo', 'storeengine' ) }
				</h2>
				<div className="storeengine-tab-content-brandAndStyle__logo">
					<div className="logo-upload-section">
						<LogoUpload
							name={ 'invoice.logo' }
							saveValueHandler={ setFieldValue }
							value={ invoice?.logo }
							imageSize={ _x(
								'512X512 pixels',
								'Image size recommendation.',
								'storeengine'
							) }
							supportedFile={ __(
								'Support: PNG, JPG or jpeg.',
								'storeengine'
							) }
						/>
					</div>
				</div>
			</div>
			<h2 className="storeengine-title storeengine-mb-2">
				{ __( 'Paper Size', 'storeengine' ) }
			</h2>
			<Select
				id="invoice_paper_size"
				name={ 'invoice.invoice_paper_size' }
				className="storeengine-select storeengine-mb-6"
				classNamePrefix="storeengine-react-select"
				placeholder={ __( 'Select Paper Size', 'storeengine' ) }
				isSearchable={ true }
				value={
					values.invoice
						? paperSizes?.find(
								( item ) =>
									item.value ===
									values.invoice.invoice_paper_size
						  )
						: {}
				}
				options={ paperSizes }
				onChange={ ( option ) =>
					setFieldValue( 'invoice.invoice_paper_size', option?.value )
				}
			/>
			<h2 className="storeengine-title storeengine-mb-2">
				{ __( 'Date Formats', 'storeengine' ) }
			</h2>
			<Select
				id="date_format"
				name={ 'invoice.date_format' }
				className="storeengine-select storeengine-mb-6"
				classNamePrefix="storeengine-react-select"
				placeholder={ __( 'Select Date format', 'storeengine' ) }
				isSearchable={ true }
				value={
					invoice
						? dateOptions?.find(
								( item ) => item.value === invoice.date_format
						  )
						: {}
				}
				options={ dateOptions }
				onChange={ ( option ) =>
					setFieldValue( 'invoice.date_format', option?.value )
				}
			/>
			<h2 className="storeengine-title storeengine-mb-2">
				{ __( 'Display Invoice Button', 'storeengine' ) }
			</h2>
			<Select
				id="invoice_front_btn"
				name={ 'invoice.invoice_front_btn' }
				className="storeengine-select storeengine-mb-6"
				classNamePrefix="storeengine-react-select"
				placeholder={ __(
					'Select Display Invoice Button',
					'storeengine'
				) }
				isSearchable={ true }
				value={
					values.invoice
						? displayInvoiceButtonOptions?.find(
								( item ) =>
									item.value ===
									values.invoice.invoice_front_btn
						  )
						: {}
				}
				options={ displayInvoiceButtonOptions }
				onChange={ ( option ) =>
					setFieldValue( 'invoice.invoice_front_btn', option?.value )
				}
			/>
			<h2 className="storeengine-title storeengine-mb-2">
				{ __( 'Invoice Attach to', 'storeengine' ) }
			</h2>
			<Select
				id="invoice_mail_attachment"
				name={ 'invoice.invoice_mail_attachment' }
				className="storeengine-select storeengine-mb-6"
				classNamePrefix="storeengine-react-select"
				placeholder={ __( 'Select Invoice Attach to', 'storeengine' ) }
				isSearchable={ true }
				isMulti={ true }
				value={
					invoice
						? emailAttachMentsOptions?.filter( ( item ) =>
								invoice.invoice_mail_attachment.includes(
									item.value
								)
						  )
						: []
				}
				options={ emailAttachMentsOptions }
				onChange={ ( selectedOptions ) =>
					setFieldValue(
						'invoice.invoice_mail_attachment',
						selectedOptions?.map( ( item ) => item.value ) || []
					)
				}
			/>

			<div className="storeengine-mb-6">
				<h3 className="storeengine-title storeengine-mb-2">
					{ __( 'View Pdf', 'storeengine' ) }
				</h3>
				<div className="storeengine-flex storeengine-flex-gap-12">
					{ viewPdfOptions.map( ( item, index ) => (
						<label
							className="storeengine-radio-option"
							key={ index }
							htmlFor={ `invoice_front_view-${ index }` }
						>
							<Field
								id={ `invoice_front_view-${ index }` }
								name="invoice.invoice_front_view"
								type="radio"
								value={ item.value }
							/>
							<span>{ item.label }</span>
						</label>
					) ) }
				</div>
			</div>
			<div className="storeengine-mb-6">
				<h3 className="storeengine-title storeengine-mb-2">
					{ __( 'Date to show in the invoice', 'storeengine' ) }
				</h3>
				<div className="storeengine-flex storeengine-flex-gap-12">
					{ dateShowOptions.map( ( item, index ) => (
						<label
							className="storeengine-radio-option"
							key={ index }
							htmlFor={ `invoice_date_from-${ index }` }
						>
							<Field
								id={ `invoice_date_from-${ index }` }
								name="invoice.invoice_date_from"
								type="radio"
								value={ item.value }
							/>
							<span>{ item.label }</span>
						</label>
					) ) }
				</div>
			</div>
			<Checkbox
				title={ __( 'Show product image', 'storeengine' ) }
				name="invoice.invoice_show_product_image"
			/>
			<Text
				title={ __( 'Invoice Note', 'storeengine' ) }
				placeholder="Write your note"
				name="invoice.invoice_default_note"
				readOnly={ false }
			/>
			<Textarea
				name="invoice.invoice_footer_text"
				title={ __( 'Footer Text', 'storeengine' ) }
				placeholder={ __( 'Enter Your Text Here', 'storeengine' ) }
			/>
		</div>
	);
};

export default Invoice;
