import React from 'react';
import { __ } from '@wordpress/i18n';
import countries from '@Utils/countries';

const AddressCard = ( { address, type } ) => {
	return (
		<>
			<div
				className={ `storeengine-address storeengine-address--${ type } storeengine-space-y-2 storeengine-mt-6` }
			>
				<p className="storeengine-m-0">
					<span className="storeengine-title">
						{ __( 'Name:', 'storeengine' ) }
					</span>
					<span className="storeengine-sub-title-bold">
						{ ' ' }
						{ address?.first_name } { address?.last_name }
					</span>
				</p>

				<p className="storeengine-m-0">
					<span className="storeengine-title">
						{ __( 'City:', 'storeengine' ) }
					</span>
					<span className="storeengine-sub-title-bold">
						{ ' ' }
						{ address?.city }
					</span>
				</p>

				<p className="storeengine-m-0">
					<span className="storeengine-title">
						{ __( 'Post Code:', 'storeengine' ) }
					</span>
					<span className="storeengine-sub-title-bold">
						{ ' ' }
						{ address?.postcode }
					</span>
				</p>

				<p className="storeengine-m-0">
					<span className="storeengine-title">
						{ __( 'Country:', 'storeengine' ) }
					</span>
					<span className="storeengine-sub-title-bold">
						{ ' ' }
						{
							countries.find(
								( cc ) => cc.value === address?.country
							)?.label
						}
					</span>
				</p>
			</div>
		</>
	);
};

export default React.memo( AddressCard );
