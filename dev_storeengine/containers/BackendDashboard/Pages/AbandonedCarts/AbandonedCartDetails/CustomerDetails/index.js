import React from 'react';
import { __ } from '@wordpress/i18n';
import Gravatar from '@Components/Gravatar';

import './styles.scss';

const CustomerDetails = ( { data } ) => {
	return (
		<div className="storeengine-content-section storeengine-mb-6">
			<h3 className="storeengine-heading">
				{ __( 'Customer', 'storeengine' ) }
			</h3>
			<div className="storeengine-flex storeengine-flex-gap-8 storeengine-abn-carts__customer-details">
				<Gravatar
					className="storeengine-flex"
					hash={ data.email_hash }
					size={ 40 }
					style={ { borderRadius: '50%' } }
					alt={ data?.display_name }
				/>
				<div>
					<p className="storeengine-title">{ data?.display_name }</p>
					<p className="storeengine-sub-title-light">
						{ data?.email }
					</p>
				</div>
			</div>
		</div>
	);
};

export default React.memo( CustomerDetails );
