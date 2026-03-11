import { createRoot } from 'react-dom/client';
import { createPortal } from '@wordpress/element';
import BackendDashboard from './containers/BackendDashboard';
import AdminMenu from './containers/BackendDashboard/AdminMenu';
import { Provider } from 'react-redux';
import { BrowserRouter as Router } from 'react-router-dom';
import store from './redux/store';
import '../assets/scss/backend.scss';

document.addEventListener( 'DOMContentLoaded', function () {
	const container = document.getElementById( 'storeengine-admin' );
	if ( container ) {
		const root = createRoot( container );
		const menuPage = document.getElementById( 'toplevel_page_storeengine' );
		function MenuPortal( { children } ) {
			menuPage.innerHTML = '';
			return createPortal( children, menuPage );
		}
		root.render(
			<Provider store={ store }>
				<Router
					future={ {
						v7_startTransition: true,
						v7_relativeSplatPath: false,
					} }
				>
					<MenuPortal>
						<AdminMenu />
					</MenuPortal>
					<BackendDashboard />
				</Router>
			</Provider>
		);
	}
} );
