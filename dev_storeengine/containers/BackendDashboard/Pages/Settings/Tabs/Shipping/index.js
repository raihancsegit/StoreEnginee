import { useEffect, useState } from 'react';
import { __ } from '@wordpress/i18n';
import Preloader from '@Components/Loader/Preloader';
import { useDispatch, useSelector } from 'react-redux';
import { fetchAllShippings } from '@Redux/Slices/settingsSlice/ShippingActions';
import Zones from './Zones';

import './styles.scss';

const Shipping = () => {
	const shippingZones = useSelector(
		( state ) => state?.settings?.shippingZones
	);
	const [ dataFetchingStatus, setDataFetchingStatus ] = useState(
		! shippingZones?.length
	);
	const dispatch = useDispatch();

	useEffect( () => {
		( async () => {
			setDataFetchingStatus( true );
			await dispatch( fetchAllShippings() );
			setDataFetchingStatus( false );
		} )();
	}, [] );

	return (
		<div
			id="settingsShipping"
			className="storeengine-content-section storeengine-content-section--shipping"
		>
			<div className="storeengine-tab-content--section">
				<div className="storeengine-shipping-header">
					<h2 className="storeengine-shipping-heading">
						{ __( 'Shipping', 'storeengine' ) }
					</h2>
				</div>
				{ dataFetchingStatus ? (
					<Preloader />
				) : (
					<Zones shippingZones={ shippingZones } />
				) }
			</div>
		</div>
	);
};

export default Shipping;
