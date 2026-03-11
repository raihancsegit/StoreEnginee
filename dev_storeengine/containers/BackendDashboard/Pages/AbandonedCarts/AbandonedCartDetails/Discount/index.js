import React from 'react';
import { __ } from '@wordpress/i18n';
import moment from 'moment/moment';

import './styles.scss';

const Discount = ( { data } ) => {
	return (
		<div className="storeengine-content-section storeengine-abn-carts-discount">
			<h3 className="storeengine-heading">
				{ __( 'Discount', 'storeengine' ) }
			</h3>
			<div className="storeengine-abn-carts-discount__row">
				<span className="storeengine-abn-carts-discount__label">
					{ __( 'Discount', 'storeengine' ) }
				</span>
				<span className="storeengine-abn-carts-discount__value">
					{ data?.label || __( 'N/A', 'storeengine' ) }
				</span>
			</div>
			<div className="storeengine-abn-carts-discount__row">
				<span className="storeengine-abn-carts-discount__label">
					{ __( 'Code', 'storeengine' ) }
				</span>
				<span className="storeengine-abn-carts-discount__value">
					{ data?.code || __( 'N/A', 'storeengine' ) }
				</span>
			</div>
			<div className="storeengine-abn-carts-discount__row">
				<span className="storeengine-abn-carts-discount__label">
					{ __( 'Status', 'storeengine' ) }
				</span>
				<span
					className={ `storeengine-abn-carts-discount__status storeengine-abn-carts-discount__status--${
						data?.applied ? 'active' : 'pending'
					}` }
				>
					{ data
						? data.applied
							? __( 'Coupon Redeemed', 'storeengine' )
							: __( 'Coupon Not Redeemed', 'storeengine' )
						: __( 'N/A', 'storeengine' ) }
				</span>
			</div>
			<div className="storeengine-abn-carts-discount__row">
				<span className="storeengine-abn-carts-discount__label">
					{ __( 'Redeem By', 'storeengine' ) }
				</span>
				{ data ? (
					<span
						className="storeengine-abn-carts-discount__value storeengine-abn-carts-discount__value--date"
						dangerouslySetInnerHTML={ {
							__html: moment
								.utc( data?.valid_till )
								.local()
								.format( 'hh:mm A <br> D MMMM, YYYY' ),
						} }
					/>
				) : (
					__( 'N/A', 'storeengine' )
				) }
			</div>
		</div>
	);
};

export default React.memo( Discount );
