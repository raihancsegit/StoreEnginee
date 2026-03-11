import React, { useState } from 'react';
import TopBar from '@Components/TopBar';
import SubTopBar from '@Components/SubTopBar';
import { __ } from '@wordpress/i18n';
import GetHelp from '@Components/GetHelp';
import Button from '@Components/Button/index';
import AccessGroupTable from './AccessGroupTable';
import { Link } from 'react-router-dom';
import { route_path } from '@Utils/helper';

const AccessGroup = () => {
	const [ modalOpen, isModalOpen ] = useState( false );
	const [ editFormData, setEditFormData ] = useState( {} );

	// const [isFormOpen, setIsFormOpen] = useState(false);
	// const [formData, setFormData] = useState(null);

	const formOpenHandler = ( params = null ) => {
		if ( params ) {
			setEditFormData( params );
			isModalOpen( true );
		}
		isModalOpen( true );
	};

	// const onRequestClose = () => {
	// 	setEditFormData(false);
	// 	isModalOpen(false);
	// };

	return (
		<div>
			<TopBar
				title={ __( 'All Access Groups', 'storeengine' ) }
				render={ () => (
					<>
						<GetHelp filterText={ [ 'access-group' ] } />
					</>
				) }
			/>

			{ /* <AccessGroupModal
				onRequestClose={onRequestClose}
				modalOpen={modalOpen}
				formData={editFormData}
			/> */ }

			<div className="storeengine-page-content">
				<SubTopBar heading={ __( 'Access Group', 'storeengine' ) }>
					<Link
						to={ `${ route_path }admin.php?page=storeengine-membership_rules&action=new` }
					>
						<Button
							type="button"
							label={ __( 'Add Access Group', 'storeengine' ) }
							preset="blue"
							onClick={ () => formOpenHandler( null ) }
						/>
					</Link>
				</SubTopBar>

				<AccessGroupTable formOpenHandler={ formOpenHandler } />
			</div>
		</div>
	);
};

export default AccessGroup;
