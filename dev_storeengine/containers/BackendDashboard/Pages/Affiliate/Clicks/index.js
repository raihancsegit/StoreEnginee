import React from 'react';
import Button from '@Components/Button';
import TopBar from '@Components/TopBar';
import { __ } from '@wordpress/i18n';
import SubTopBar from '@Components/SubTopBar';
import GetHelp from '@Components/GetHelp';
import ClicksTable from './ClicksTable';

const Clicks = () => {
	return (
		<>
			<TopBar
				title={ __( 'Clicks', 'storeengine' ) }
				render={ () => (
					<>
						<Button
							suffix="addClicks"
							icon={
								<span className="storeengine-icon storeengine-icon--add" />
							}
							type="button"
							label={ __( 'Add Click', 'storeengine' ) }
							preset="blue"
						/>
						<GetHelp filterText={ [ 'clicks' ] } />
					</>
				) }
			/>

			<SubTopBar heading={ __( 'Clicks', 'storeengine' ) } />

			<div className="storeengine-page-content storeengine-page-content--affiliate-page">
				<ClicksTable />
			</div>
		</>
	);
};

export default Clicks;
