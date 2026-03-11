import React from 'react';
import TopBar from '@Components/TopBar';
import { __ } from '@wordpress/i18n';
import Button from '@Components/Button';
import SubTopBar from '@Components/SubTopBar';
import GetHelp from '@Components/GetHelp';
import OrderBumpsTable from './OrderBumpsTable';
import { Link } from 'react-router-dom';
import { get_route_path } from '@Utils/helper';

const OrderBumps = () => {
	return (
		<>
			<TopBar
				title={ __( 'All Order Bumps', 'storeengine' ) }
				render={ () => (
					<>
						<GetHelp filterText={ [ 'orders-bumps' ] } />
					</>
				) }
			/>

			<SubTopBar heading={ __( 'Order Bumps List', 'storeengine' ) }>
				<Link
					to={ get_route_path( {
						page: 'storeengine-order-bumps',
						action: 'new',
					} ) }
				>
					<Button
						type="button"
						label={ __( 'Create order bumps', 'storeengine' ) }
						preset="blue"
						suffix="create-order-bumps"
					/>
				</Link>
			</SubTopBar>

			<div className="storeengine-page-content">
				<OrderBumpsTable />
			</div>
		</>
	);
};

export default OrderBumps;
