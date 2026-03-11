import TopBar from '@Components/TopBar';
import SubTopBar from '@Components/SubTopBar';
import { __ } from '@wordpress/i18n';
import GetHelp from '@Components/GetHelp';
import Button from '@Components/Button';
import UsageLogsTable from './UsageLogsTable';
import Select from 'react-select';
import { useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchAllDeployments } from '@Redux/Slices/deploymentsSlice/deploymentsSlice';

//static month options
// const monthOptions = [
// 	{ label: __( 'September 2025', 'storeengine' ), value: 'sept_2025'},
// 	{ label: __( 'August 2025', 'storeengine' ), value: 'aug_2025'},
// 	{ label: __( 'July 2025', 'storeengine' ), value: 'july_2025'},
// 	{ label: __( 'June 2025', 'storeengine' ), value: 'june_2025'},
// 	{ label: __( 'May 2025', 'storeengine' ), value: 'may_2025'},
// 	{ label: __( 'April 2025', 'storeengine' ), value: 'april_2025'},
// 	{ label: __( 'March 2025', 'storeengine' ), value: 'march_2025'},
// 	{ label: __( 'February 2025', 'storeengine' ), value: 'feb_2025'},
// 	{ label: __( 'January 2025', 'storeengine' ), value: 'jan_2025'},
// ]

const UsageLogs = () => {
	// const deployments = useSelector( ( state ) => state.deployments );
	// const eventSourceRef = useRef( null );
	// const dispatch = useDispatch();
	// useEffect (()=> {
	// 	dispatch(fetchAllDeployments({per_page : 10}))
	// }, [])

	// const productOptions = deployments?.data?.map((item) => ({
	// 	value: item.id,
	// 	label: item.product_name,
	// })) || [];

	// const handleExport = () => {
	// 	const url = '' // `${ ajaxurl }?action=/=${ storeengine_nonce }`;
	// 	eventSourceRef.current = new EventSource( url, {
	// 		withCredentials: true,
	// 	} );

	// 	eventSourceRef.current.onmessage = ( event ) => {
	// 		const message = JSON.parse( event.data );

	// 	};
	// 	eventSourceRef.current.onerror = ( error ) => {
	// 		eventSourceRef.current?.close();

	// 	};
	// }
	return (
		<div>
			<TopBar
				title={ __( 'Usage Logs', 'storeengine' ) }
				render={ () => <GetHelp filterText={ [ 'events' ] } /> }
			/>
			<SubTopBar heading={ __( 'Usage Log', 'storeengine' ) }>
				{ /* <Select
					className="storeengine-select"
					classNamePrefix="storeengine-react-select"
					placeholder={ __( 'Select Product', 'storeengine' ) }
					isClearable={ true }
					// value={}
					options={ productOptions }
					// onChange={}
				/>
				<Select
					className="storeengine-select"
					classNamePrefix="storeengine-react-select"
					placeholder={ __( 'Select Month', 'storeengine' ) }
					isClearable={true}
					// value={}
					options={monthOptions}
					// onChange={}
				/>
				<Button
					type="button"
					label={ __( 'Export', 'storeengine' ) }
					preset="blue"
					onClick={handleExport}
					suffix="export-analytics"
				/> */ }
			</SubTopBar>
			<div className="storeengine-page-content storeengine-page-content--usage-logs">
				<UsageLogsTable />
			</div>
		</div>
	);
};

export default UsageLogs;
