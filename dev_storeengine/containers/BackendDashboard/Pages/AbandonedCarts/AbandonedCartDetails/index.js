import { __ } from '@wordpress/i18n';
import SubTopBar from '@Components/SubTopBar';
import GetHelp from '@Components/GetHelp';
import TopBar from '@Components/TopBar';
import { useEffect, useState } from 'react';
import CheckoutDetails from './CheckOutDetails';
import CustomerDetails from './CustomerDetails';
import Discount from './Discount';
import { useDispatch, useSelector } from 'react-redux';
import { getAbandonedCart } from '@Redux/Slices/abandonedCartSlice/abandonedCartSlice';
import Preloader from '@Components/Loader/Preloader';
import { useLocationQuery } from '@Hooks';

import './styles.scss';
import moment from 'moment';

const abandonedCartStatus = [
	{
		label: __( 'All', 'storeengine' ),
		value: 'all',
	},
	{
		label: __( 'Active', 'storeengine' ),
		value: 'active',
	},
	{
		label: __( 'Abandoned', 'storeengine' ),
		value: 'abandoned',
	},
	{
		label: __( 'Recovered', 'storeengine' ),
		value: 'recovered',
	},
];

const AbandonedCartDetails = ( { ID } ) => {
	const abandonedCarts = useSelector( ( state ) => state.abandonedCarts );
	const abandonedCartData = abandonedCarts?.data;
	const dispatch = useDispatch();
	const [ loading, setLoading ] = useState( false );
	const location = useLocationQuery();
	const currentAbnCartId = location.getValue( 'id' );

	useEffect( () => {
		if (
			parseInt( currentAbnCartId ) !== abandonedCartData?.id ||
			( ! abandonedCarts?.data.length && ID )
		) {
			setLoading( true );
			dispatch( getAbandonedCart( ID ) ).then( () => {
				setLoading( false );
			} );
		}
	}, [ ID, currentAbnCartId ] );

	return (
		<div>
			<TopBar
				title={ __( 'Abandoned Cart', 'storeengine' ) }
				render={ () => <GetHelp filterText={ [ 'abandonedCarts' ] } /> }
			/>
			<SubTopBar heading={ __( 'Abandoned Cart', 'storeengine' ) } />
			{ loading ? (
				<Preloader />
			) : (
				<div className="storeengine-page-content ">
					<div className="storeengine-page-content--abn-carts">
						<div className="storeengine-page-content__left">
							<div className="storeengine-abn-carts-customer-details__header storeengine-mb-6">
								<div>
									<h3 className="storeengine-title">
										{ abandonedCartData?.display_name }
									</h3>
									<p className="storeengine-title-subtitle">
										{ abandonedCartData?.email }
									</p>
									<p className="storeengine-sub-title-light">
										{ moment
											.utc(
												abandonedCartData?.created_at
											)
											.local()
											.format( 'hh:mm A D MMMM, YYYY' ) }
									</p>
								</div>

								<span
									className={ `storeengine-abn-carts-customer-details__status storeengine-dropdown-option--${ abandonedCartData?.status }` }
								>
									{ abandonedCartStatus.find(
										( s ) =>
											s.value ===
											abandonedCartData?.status
									)?.label || abandonedCartData?.status }
								</span>
							</div>
							<CheckoutDetails
								items={ abandonedCartData?.cart_items || [] }
								cart_totals={
									abandonedCartData?.cart_totals || []
								}
							/>
						</div>

						<div className="storeengine-page-content__right">
							<CustomerDetails data={ abandonedCartData } />
							<Discount data={ abandonedCartData?.coupon } />
						</div>
					</div>
				</div>
			) }
		</div>
	);
};

export default AbandonedCartDetails;
