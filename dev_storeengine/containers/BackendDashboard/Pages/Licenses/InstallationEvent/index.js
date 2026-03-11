import TopBar from '@Components/TopBar';
import InstallationEventsTable from './InstallationEventsTable';
import SubTopBar from '@Components/SubTopBar';
import { __ } from '@wordpress/i18n';
import GetHelp from '@Components/GetHelp';
import Button from '@Components/Button';

const Events = () => {
	return (
		<div>
			<TopBar
				title={ __( 'Installation Event', 'storeengine' ) }
				render={ () => <GetHelp filterText={ [ 'events' ] } /> }
			/>
			<SubTopBar heading={ __( 'Installation Event', 'storeengine' ) } />
			<div className="storeengine-page-content storeengine-page-content--events">
				<InstallationEventsTable />
			</div>
		</div>
	);
};

export default Events;
