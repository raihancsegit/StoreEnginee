import React from 'react';
import TopBar from '@Components/TopBar';
import { __ } from '@wordpress/i18n';
import Button from '@Components/Button';
import CouponsTable from './CouponsTable';
import { Link } from 'react-router-dom';
import { route_path } from '@Utils/helper';
import SubTopBar from '@Components/SubTopBar';
import GetHelp from '@Components/GetHelp';

import './styles.scss';

const Coupons = () => {
	return (
		<>
			<TopBar
				title={ __( 'All Coupons', 'storeengine' ) }
				render={ () => (
					<>
						<GetHelp filterText={ [ 'coupons' ] } />
					</>
				) }
			/>

			<SubTopBar heading={ __( 'Coupons List', 'storeengine' ) }>
				<Link
					to={ `${ route_path }admin.php?page=storeengine-coupons&action=new` }
				>
					<Button
						suffix="add-coupon"
						type="button"
						label={ __( ' Add Coupon', 'storeengine' ) }
						preset="blue"
					/>
				</Link>
			</SubTopBar>

			<div className="storeengine-page-content storeengine-page-content--coupon">
				<CouponsTable />
			</div>
		</>
	);
};

export default Coupons;
