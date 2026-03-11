import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import TopBar from '@Components/TopBar';
import { __ } from '@wordpress/i18n';
import OrdersTable from './OrdersTable';
import Button from '@Components/Button';
import { route_path, makeRequest } from '@Utils/helper';
import SubTopBar from '@Components/SubTopBar';
import GetHelp from '@Components/GetHelp';
import { useDispatch } from 'react-redux';
import { createOrder } from '@Redux/Slices/ordersSlice/ordersSlice';
import { getOrderInitialValues } from './OrderEditor/helper';

import './styles.scss';

const Orders = () => {
	const dispatch = useDispatch();
	const navigate = useNavigate();
	const [ isLoading, setLoading ] = React.useState( false );
	const handleCreateAndNavigate = () => {
		setLoading( true );
		dispatch( createOrder( getOrderInitialValues() ) ).then(
			( { payload: data } ) => {
				setLoading( false );
				navigate(
					`${ route_path }admin.php?page=storeengine-orders&id=${ data.id }&action=edit`
				);
			}
		);
	};
	return (
		<>
			<TopBar
				title={ __( 'All Orders', 'storeengine' ) }
				render={ () => (
					<>
						<GetHelp filterText={ [ 'orders' ] } />
					</>
				) }
			/>

			<SubTopBar heading={ __( 'Orders List', 'storeengine' ) }>
				<Button
					type="button"
					label={ __( 'Create order', 'storeengine' ) }
					preset="blue"
					onClick={ handleCreateAndNavigate }
					isLoading={ isLoading }
				/>
			</SubTopBar>

			<div className="storeengine-page-content">
				<OrdersTable />
			</div>
		</>
	);
};

export default Orders;
