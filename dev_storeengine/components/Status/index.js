import React, { memo } from 'react';
import classNames from 'classnames';
import { getStatusLabel } from '@Utils/statuses';

const Status = memo( ( { className, status, label = '', as, ...rest } ) => {
	const Tag = as || 'span';
	return (
		<Tag
			className={ classNames( className, {
				'storeengine-status': true,
				[ 'storeengine-status--' + status ]: true,
			} ) }
			{ ...rest }
		>
			{ label || getStatusLabel( status ) }
		</Tag>
	);
} );

export default Status;
