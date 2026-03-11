import { __ } from '@wordpress/i18n';
import Button from '@Components/Button';

const Purchases = () => {
	return (
		<div className="storeengine-content-section">
			<p className="storeengine-heading">
				{ ' ' }
				{ __( 'Purchases', 'storeengine' ) }
			</p>
			<h4>{ __( 'Item', 'storeengine' ) }</h4>
			<div className="storeengine-flex">
				<div className="storeengine-title">
					<p className="storeengine-title">
						{ __( 'Saiful Islam', 'storeengine' ) }
					</p>
					<p className="storeengine-sub-title-light">
						{ __( 'Monthly', 'storeengine' ) }
					</p>
					<p className="storeengine-sub-title-light">
						{ __( 'Qty : 1', 'storeengine' ) }
					</p>
				</div>
				<Button
					type="button"
					preset="blue"
					size="sm"
					label={ __( 'Revoke', 'storeengine' ) }
				/>
			</div>
		</div>
	);
};

export default Purchases;
