import React from 'react';
import { __ } from '@wordpress/i18n';
import TopBar from '@Components/TopBar';
import SubTopBar from '@Components/SubTopBar';
import PaymentsTable from './PaymentsTable';

const propTypes = {};

const Payments = () => {
	return (
		<>
			<TopBar
				title={ __( 'All Payments', 'storeengine' ) }
				render={ () => (
					<>{ /* <GetHelp filterText={['payments']} /> */ }</>
				) }
			/>

			<div className="storeengine-page-content storeengine-payments-page">
				<SubTopBar heading={ __( 'Payments', 'storeengine' ) } />
				<PaymentsTable />
			</div>
		</>
	);
};

export default Payments;
Payments.propTypes = propTypes;
