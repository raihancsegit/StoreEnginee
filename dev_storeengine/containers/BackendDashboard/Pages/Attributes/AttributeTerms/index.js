import React from 'react';
import TermTable from './TermTable';
import ReactModal from '@Components/Modal/ReactModal';
import { __ } from '@wordpress/i18n';

const AttributeTerm = ( { data, modalOpen, onRequestClose } ) => {
	return (
		<React.Fragment>
			<ReactModal
				title={ data?.attribute_label }
				onRequestClose={ onRequestClose }
				isOpen={ modalOpen }
				size="medium"
				suffix="attribute-terms-table"
			>
				<TermTable attributeId={ data.attribute_id } />
			</ReactModal>
		</React.Fragment>
	);
};

export default AttributeTerm;
