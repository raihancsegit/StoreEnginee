import React from 'react';
import { plugin_root_url } from '@Utils/helper';
import './styles.scss';

const CustomTableMessage = ( { title } ) => {
	return (
		<div className="storeengine-oops storeengine-oops__message">
			<div className="storeengine-oops__icon">
				<img
					src={
						plugin_root_url + 'assets/images/NoDataAvailable.svg'
					}
					alt=""
				/>
			</div>
			<h3 className="storeengine-oops__heading">{ title }</h3>
		</div>
	);
};

export default CustomTableMessage;
