import React, { useEffect, useState } from 'react';
import { __ } from '@wordpress/i18n';
import { showNotification } from '@Redux/Slices/notificationSlice/notificationSlice';
import { useDispatch } from 'react-redux';
import { makeRequest2 } from '@Utils/helper';
import OrderNote from './OrderNote';
import CreateOrderNote from './CreateOrderNote';

import './styles.scss';
import { string } from 'zod';

/**
 * Render OrderNotes UI.
 *
 * @param {string}          label
 * @param {number}          order_id
 * @param {OrderNoteData[]} notes
 * @param {string}          type        [Deprecated.]
 * @param {boolean}         allowCreate
 * @param {boolean}         allowFetch
 * @return {Element}
 */
const OrderNotes = ( {
	label = '',
	order_id,
	notes = [],
	type = 'order',
	allowCreate = true,
	allowFetch = false,
} ) => {
	// Set default label.
	if ( ! label ) {
		label = __( 'Order Notes', 'storeengine' );
	}
	const [ orderNotes, setOrderNotes ] = useState( [] );
	const dispatch = useDispatch();

	const fetchOrderNotes = async ( order_id ) => {
		try {
			setOrderNotes(
				await makeRequest2( type + '/get_notes', { order_id } )
			);
		} catch ( e ) {
			dispatch(
				showNotification( { message: e, isShow: true, type: 'error' } )
			);
		}
	};

	useEffect( () => {
		if ( allowFetch && order_id && ! notes.length ) {
			// noinspection JSIgnoredPromiseFromCall
			fetchOrderNotes( order_id );
		} else {
			setOrderNotes( notes );
		}
	}, [ order_id, notes, type, allowFetch ] );

	const deleteOrderNote = async ( id ) => {
		try {
			await makeRequest2( type + '/delete_note', { id } );
			setOrderNotes( ( prev ) => prev.filter( ( n ) => n.id !== id ) );
		} catch ( e ) {
			dispatch(
				showNotification( { message: e, isShow: true, type: 'error' } )
			);
		}
	};

	return (
		<div className="storeengine-content-section">
			<p className="storeengine-heading storeengine-m-0">{ label }</p>

			<div className="storeengine-order-notes">
				{ ! orderNotes?.length ? (
					<p className="storeengine-mt-4 storeengine-mb-2">
						{ __( 'No Notes Available', 'storeengine' ) }
					</p>
				) : (
					orderNotes.map( ( note, index ) => (
						<OrderNote
							key={ index }
							note={ note }
							onDelete={ deleteOrderNote }
						/>
					) )
				) }
				{ allowCreate && (
					<CreateOrderNote
						type={ type }
						id={ order_id }
						onCreate={ ( note ) =>
							setOrderNotes( ( prev ) => [ note, ...prev ] )
						}
					/>
				) }
			</div>
		</div>
	);
};

export default React.memo( OrderNotes );
