import React from 'react';
import { Route, Routes } from 'react-router-dom';
import SetupContext from './context/SetupContext';
import Welcome from './pages/Welcome';
import Settings from './pages/Settings';
import Congratulation from './pages/Congratulation';

import './styles.scss';

const propTypes = {};

export default function SetupWizard() {
	return (
		<React.Fragment>
			<SetupContext.Provider value={ {} }>
				<Routes>
					<Route exact path="/" element={ <Welcome /> } />
					<Route path="/settings" element={ <Settings /> } />
					<Route
						path="/congratulation"
						element={ <Congratulation /> }
					/>
				</Routes>
			</SetupContext.Provider>
		</React.Fragment>
	);
}

SetupWizard.propTypes = propTypes;
