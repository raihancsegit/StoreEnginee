import React from 'react';
import Select from 'react-select';
import { __ } from '@wordpress/i18n';

const AffiliateCommissions = () => {
	return (
		<div className="storeengine-content-section">
			<p className="storeengine-heading">
				{ ' ' }
				{ __( 'Affiliate Commissions', 'storeengine' ) }
			</p>
			<Select
				className="storeengine-select storeengine-mt-2"
				classNamePrefix="storeengine-react-select"
				options={ [
					{
						label: 'Select',
						value: 'select',
					},
				] }
			/>
			<span>
				This will give the affiliate commissions for a specified period
				of time.
			</span>
		</div>
	);
};

export default AffiliateCommissions;
