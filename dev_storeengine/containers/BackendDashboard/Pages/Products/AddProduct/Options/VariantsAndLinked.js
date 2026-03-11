import React, { useState } from 'react';
import Variants from './Variants';
import LinkedProducts from './LinkedProducts';
import Button from '@Components/Button';
import { __ } from '@wordpress/i18n';

import '../Options/styles/VariantsAndLinked.scss';

const tabs = [
	{
		key: 'variants',
		label: __( 'Variants', 'storeengine' ),
		content: ( props ) => <Variants ID={ props.ID } />,
	},
	// {
	// 	key: 'linked-products',
	// 	label: __('Linked Products', 'storeengine'),
	// 	content: () => <LinkedProducts />,
	// },
];

const VariantsAndLinked = ( props ) => {
	const [ active, setActive ] = useState( 'variants' );

	return (
		<div className="storeengine-content-section storeengine-content-section--variants-linked">
			{ /* <div className="storeengine-variants-linked__items">
				{tabs.map((tab) => (
					<Button
						key={tab.key}
						label={tab.label}
						suffix={`variants-linked__${
							tab.key === active ? 'active' : 'inactive'
						}`}
						onClick={() => setActive(tab.key)}
						preset="transparent"
					/>
				))}
			</div> */ }
			<p className="storeengine-heading">
				{ __( 'Variants', 'storeengine' ) }
			</p>
			{ /* {tabs.find((tab) => tab.key === active)?.content(props)} */ }
			<Variants ID={ props.ID } />
		</div>
	);
};

export default VariantsAndLinked;
