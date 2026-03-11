import React, { useState } from 'react';
import Button from '@Components/Button/index';
import TopBar from '@Components/TopBar';
import SubTopBar from '@Components/SubTopBar';
import HooksTable from './HooksTable';
import HooksModal from './HooksModal';
import { __ } from '@wordpress/i18n';
import GetHelp from '@Components/GetHelp';

const Webhooks = () => {
	const [ isOpenHooksModal, setOpenHooksModal ] = useState( false );
	const [ formEditData, setFormEditData ] = useState( false );

	const modalOpenHandler = ( params = null ) => {
		if ( params ) {
			setFormEditData( params );
		}
		setOpenHooksModal( true );
	};
	const openHooksModal = () => {
		setFormEditData( false );
		setOpenHooksModal( true );
	};

	const onRequestClose = () => {
		setFormEditData( false );
		setOpenHooksModal( false );
	};

	return (
		<>
			<TopBar
				title={ __( 'Webhooks', 'storeengine' ) }
				render={ () => <GetHelp filterText={ [ 'webhooks' ] } /> }
			/>
			<SubTopBar heading={ __( 'Webhooks', 'storeengine' ) }>
				<Button
					onClick={ openHooksModal }
					type="button"
					label={ __( 'Add New Webhook', 'storeengine' ) }
					preset="blue"
				/>
			</SubTopBar>
			<div className="storeengine-page-content storeengine-page-content--web-hooks">
				<HooksTable modalOpenHandler={ modalOpenHandler } />
				{ isOpenHooksModal && (
					<HooksModal
						isOpenModal={ isOpenHooksModal }
						onRequestClose={ onRequestClose }
						formData={ formEditData }
					/>
				) }
			</div>
		</>
	);
};

export default Webhooks;
