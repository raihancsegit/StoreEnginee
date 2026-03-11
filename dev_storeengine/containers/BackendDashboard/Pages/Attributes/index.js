import React, { useState } from 'react';
import TopBar from '@Components/TopBar';
import { __ } from '@wordpress/i18n';
import SubTopBar from '@Components/SubTopBar';
import GetHelp from '@Components/GetHelp';
import AttributesTable from './AttributesTable';
import AttributesModal from './AttributesModal';
import Button from '@Components/Button';

import './styles.scss';

const Attributes = () => {
	const [ modalOpen, isModalOpen ] = useState( false );
	const [ editSavedValue, setEditSavedValue ] = useState( false );
	const ModalOpenHandler = ( params = null ) => {
		if ( params ) {
			setEditSavedValue( params );
		}
		isModalOpen( true );
	};

	return (
		<React.Fragment>
			<TopBar
				title={ __( 'Attributes list', 'storeengine' ) }
				render={ () => (
					<>
						<GetHelp filterText={ [ 'attributes' ] } />
					</>
				) }
			/>

			<div className="storeengine-page-content">
				<SubTopBar heading={ __( 'Attributes List', 'storeengine' ) }>
					<Button
						type="button"
						label={ __( 'Create Attribute', 'storeengine' ) }
						preset="blue"
						onClick={ () => {
							setEditSavedValue( {} );
							isModalOpen( true );
						} }
					/>
				</SubTopBar>

				<AttributesModal
					modalOpen={ modalOpen }
					isModalOpen={ isModalOpen }
					formData={ editSavedValue }
					setFormData={ setEditSavedValue }
				/>

				<AttributesTable
					handleAttributesModalEdit={ ModalOpenHandler }
				/>
			</div>
		</React.Fragment>
	);
};

export default Attributes;
