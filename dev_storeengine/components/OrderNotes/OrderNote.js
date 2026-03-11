import React, { memo } from 'react';
import moment from 'moment/moment';
import { __, _x, sprintf } from '@wordpress/i18n';
import Button from '@Components/Button';

/**
 *
 * @param {OrderNoteData}     note
 * @param {(number) => void } onDelete
 * @return {Element}
 * @class
 */
const OrderNote = ( { note, onDelete } ) => {
	return (
		<div className="storeengine-order-notes--item">
			<p
				className={ `note-content${
					note.customer_note ? ' customer_note' : ''
				}` }
				dangerouslySetInnerHTML={ { __html: note.content } }
			/>
			<div className="note-footer">
				<time
					className="note-date"
					dateTime={ moment
						.utc( note.date_created )
						.local()
						.format( 'YYYY-MM-DD HH:mm:ss' ) }
				>
					{ moment
						.utc( note.date_created )
						.local()
						.format( 'MMMM DD, YYYY [at] hh:mm A' ) }
				</time>
				{ 'system' !== note.added_by ? (
					<span className="note-by">
						{
							// translators: %s: order note added by (person name).
							sprintf(
								_x(
									'by %s',
									'order note author',
									'storeengine'
								),
								note.added_by
							)
						}
					</span>
				) : null }
				<Button
					ariaLabel={ __( 'Delete this note', 'storeengine' ) }
					preset="transparent"
					border="none"
					suffix="delete-note"
					onClick={ () => onDelete( note.id ) }
					icon={
						<span
							className="storeengine-icon storeengine-icon--trash"
							aria-hidden={ true }
						/>
					}
				/>
			</div>
		</div>
	);
};

export default memo( OrderNote );
