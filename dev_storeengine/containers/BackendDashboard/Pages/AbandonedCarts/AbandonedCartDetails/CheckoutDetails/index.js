import React from 'react';
import { __, sprintf } from '@wordpress/i18n';
import Price from '@Components/Currency';

import './styles.scss';

const CheckoutDetails = ( { items, cart_totals } ) => {
	return (
		<div className="storeengine-content-section storeengine-abn-carts-checkout">
			<h3 className="storeengine-heading">
				{ __( 'Checkout Details', 'storeengine' ) }
			</h3>

			<div className="storeengine-abn-carts-checkout__list">
				{ items.map( ( item, index ) => (
					<div
						key={ index }
						className="storeengine-abn-carts-checkout__item"
					>
						<img
							src={ item.image }
							alt={ item.name }
							className="storeengine-abn-carts-checkout__image"
						/>
						<div className="storeengine-abn-carts-checkout__info">
							<div className="storeengine-abn-carts-checkout__title">
								{ item.name }
							</div>
							{ item.variant && (
								<div className="storeengine-abn-carts-checkout__variant">
									{ item.variant }
								</div>
							) }
							<div className="storeengine-abn-carts-checkout__quantity">
								{ sprintf(
									// translators: %d. Item quantity (in cart).
									__( 'Qty: %d', 'storeengine' ),
									item.quantity
								) }
							</div>
						</div>
						<div className="storeengine-abn-carts-checkout__price">
							{ item.compare_price && (
								<span className="storeengine-abn-carts-checkout__price--regular">
									<Price value={ item.compare_price } />
								</span>
							) }
							<span className="storeengine-abn-carts-checkout__price--sale">
								<Price value={ item.price } />
							</span>
						</div>
					</div>
				) ) }
			</div>
			<div className="storeengine-abn-carts-checkout__subtotal">
				<span>{ __( 'Subtotal', 'storeengine' ) }</span>
				<Price value={ cart_totals.subtotal } />
			</div>
			<div className="storeengine-abn-carts-checkout__total">
				<span>{ __( 'Total', 'storeengine' ) }</span>
				<Price value={ cart_totals.total } />
			</div>
		</div>
	);
};

export default React.memo( CheckoutDetails );
