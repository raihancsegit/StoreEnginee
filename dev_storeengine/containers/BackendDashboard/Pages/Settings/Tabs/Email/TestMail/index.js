import React, { useState } from 'react';
import { makeRequest } from '@Utils/helper';
import { showNotification } from '@Redux/Slices/notificationSlice/notificationSlice';
import Button from '@Components/Button';
import PropTypes from 'prop-types';
import { __ } from '@wordpress/i18n';
import { useDispatch } from 'react-redux';

const propTypes = {
	emplateName: PropTypes.string,
	templateSubName: PropTypes.string,
};

export default function TestMail( { templateName, templateSubName } ) {
	const [ isLoading, setLoading ] = useState( false );
	const dispatch = useDispatch();
	const sendTestMailHandler = () => {
		setLoading( true );
		makeRequest(
			'test_email',
			{
				templateName,
				templateSubName,
			},
			false,
			'_email'
		).then( ( res ) => {
			setLoading( false );
			if ( res.data.success ) {
				dispatch(
					showNotification( {
						message: res.data?.data,
						isShow: true,
						type: 'success',
					} )
				);
			} else {
				dispatch(
					showNotification( {
						message: res.data?.data,
						isShow: true,
						type: 'error',
					} )
				);
			}
		} );
	};

	return (
		<React.Fragment>
			<Button
				isLoading={ isLoading }
				icon={
					<span className="storeengine-icon storeengine-icon--email"></span>
				}
				iconPosition="left"
				label={ __( 'Send Test Mail', 'storeengine' ) }
				size="sm"
				preset="light-purple"
				onClick={ sendTestMailHandler }
			/>
		</React.Fragment>
	);
}

TestMail.propTypes = propTypes;
