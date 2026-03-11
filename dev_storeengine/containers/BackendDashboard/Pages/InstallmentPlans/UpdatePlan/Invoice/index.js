import Button from '@Components/Button';
import { showNotification } from '@Redux/Slices/notificationSlice/notificationSlice';
import { ajaxurl, makeRequest2, storeengine_nonce } from '@Utils/helper';
import { __ } from '@wordpress/i18n';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';

import './styles.scss';

const Invoice = ( { order_id } ) => {
	const addonsSavedData = useSelector( ( state ) => state.addons );
	const isActiveEmail = addonsSavedData?.email;
	const isActiveInvoice = addonsSavedData?.invoice;
	const dispatch = useDispatch();
	const invoiceUrl = `${ ajaxurl }?action=storeengine_invoice/generate_pdf&document_type=invoice&order_id=${ order_id }&security=${ storeengine_nonce }`;

	const handleSendInvoice = async () => {
		try {
			const res = await makeRequest2(
				'send_invoice_customer',
				{
					order_id,
				},
				'',
				'_invoice'
			);
			dispatch(
				showNotification( {
					message: res,
					isShow: true,
					type: 'success',
				} )
			);
		} catch ( error ) {
			dispatch(
				showNotification( {
					message: error?.message,
					isShow: true,
					type: 'error',
				} )
			);
		}
	};
	return (
		isActiveInvoice && (
			<div className="storeengine-content-section">
				<h3 className="storeengine-heading">
					{ __( 'Invoice', 'storeengine' ) }
				</h3>
				<div className="storeengine-mb-4">
					<Link
						to={ invoiceUrl }
						target="_blank"
						rel="noopener noreferrer"
						className="storeengine-invoice-direct-link"
					>
						<Button
							label={ __( 'Order Invoice', 'storeengine' ) }
							link={ invoiceUrl }
							preset="white"
							border="gray"
							suffix="pdf-invoice"
						/>
					</Link>
				</div>
				{ isActiveEmail && (
					<Button
						label={ __(
							'Send Invoice to Customer',
							'storeengine'
						) }
						onClick={ handleSendInvoice }
						preset="white"
						border="gray"
						suffix="pdf-packing-slip"
					/>
				) }
			</div>
		)
	);
};

export default Invoice;
