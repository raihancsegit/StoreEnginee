import React from 'react';
import Button from '../Button';
import Spacer from '../Spacer';
import './styles.scss';

const Tab = ( props ) => {
	const { tabs, title, suffix } = props;

	return (
		<>
			<div
				className={ `storeengine-component-tabs ${
					suffix && 'storeengine-component-tabs--' + suffix
				}` }
			>
				<div className="storeengine-component-tabs__tab">
					<p className="component-tab-subtitle">{ title }</p>
					<Spacer width={ '90' } />
					{ tabs?.map( ( tab, index ) => (
						<Button
							type="link"
							{ ...tab }
							className={ tab.className + ' ' + 'tabButton' }
							key={ index }
						/>
					) ) }
				</div>
			</div>
		</>
	);
};

export default Tab;
