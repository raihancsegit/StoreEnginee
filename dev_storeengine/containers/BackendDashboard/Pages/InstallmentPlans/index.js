import React from 'react';
import TopBar from '@Components/TopBar';
import { __ } from '@wordpress/i18n';
import SubTopBar from '@Components/SubTopBar';
import GetHelp from '@Components/GetHelp';
import PlansTable from './PlansTable';

import './styles.scss';

const InstallmentsPlans = () => {
	return (
		<>
			<TopBar
				title={ __( 'All Installment Plans', 'storeengine' ) }
				render={ () => (
					<>
						<GetHelp filterText={ [ 'installment-plans' ] } />
					</>
				) }
			/>

			<SubTopBar
				heading={ __( 'Installment Plan List', 'storeengine' ) }
			/>

			<div className="storeengine-page-content">
				<PlansTable />
			</div>
		</>
	);
};

export default InstallmentsPlans;
