import React from 'react';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './styles.scss';

export default function PopupNotification( props ) {
	return (
		<React.Fragment>
			<ToastContainer { ...props } />
		</React.Fragment>
	);
}
