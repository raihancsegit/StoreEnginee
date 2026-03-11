import React, { memo } from 'react';
import Button from '@Components/Button';
import { __ } from '@wordpress/i18n';
import _ from 'lodash';

const Notice = ( { notice, style, onDismiss } ) => {
	const classes = [
		'storeengine-admin-notice',
		'storeengine-admin-notice-' + notice.type,
		'notice',
		...( Array.isArray( notice?.classes )
			? notice.classes
			: [ notice?.classes ].filter( ( s ) => !! s ) ),
	];

	switch ( notice.type ) {
		case 'error':
			classes.push( 'notice-error' );
			break;
		case 'warning':
			classes.push( 'notice-warning' );
			break;
		case 'success':
			classes.push( 'notice-success' );
			break;
		case 'info':
		default:
			classes.push( 'notice-info' );
			break;
	}

	if ( notice.large ) {
		classes.push( 'notice-large' );
	}

	if ( notice.alt ) {
		classes.push( 'notice-alt' );
	}

	if ( notice.dismissible ) {
		classes.push( 'is-dismissible' );
	}

	const notice_id = notice?.key
		? `storeengine-admin-notice-${ notice.key }`
		: _.uniqueId( 'storeengine-admin-notice-' );

	return (
		<div
			id={ notice_id }
			className={ classes.join( ' ' ) }
			role="alert"
			style={ style }
			aria-live="polite"
		>
			{ notice.title && (
				<h3
					className="notice-title"
					style={ {
						display: 'flex',
						alignItems: 'center',
						gap: '5px',
					} }
				>
					{ notice.icon && (
						<span
							className={ `storeengine-icon storeengine-icon--${ notice.icon }` }
							style={ { display: 'flex' } }
							aria-hidden={ true }
						/>
					) }
					<span>{ notice.title }</span>
				</h3>
			) }
			<div className="storeengine-admin-notice__wrapper">
				{ ! notice.title && notice.icon && (
					<div className="storeengine-admin-notice__icon">
						<span
							className={ `storeengine-icon storeengine-icon--${ notice.icon }` }
							style={ { display: 'flex' } }
							aria-hidden={ true }
						/>
					</div>
				) }
				{ React.isValidElement( notice.message ) ? (
					<div className="storeengine-admin-notice__content">
						{ notice.message }
					</div>
				) : (
					<div
						className="storeengine-admin-notice__content"
						dangerouslySetInnerHTML={ { __html: notice.message } }
					/>
				) }
				{ notice.has_buttons && (
					<div className="storeengine-admin-notice__control">
						{ notice.button_text && notice.button_action && (
							<a
								className={
									notice.button_class ||
									'storeengine-btn storeengine-btn--md storeengine-btn--preset-blue'
								}
								target={ notice.button_target || '_self' }
								href={ notice.button_action
									.replace( /&#038;/g, '&' )
									.replace( /&amp;/g, '&' ) }
							>
								{ notice.button_text
									.replace( /&#038;/g, '&' )
									.replace( /&amp;/g, '&' ) }
							</a>
						) }
						{ notice.dismissible && notice.key && (
							<Button
								className="storeengine-admin-notice-close notice-dismiss"
								ariaLabel={ __(
									'Dismiss this notice',
									'storeengine'
								) }
								onClick={ () => onDismiss( notice.key ) }
								icon={
									<span
										className={ `storeengine-icon storeengine-icon--close` }
									/>
								}
							/>
						) }
					</div>
				) }
			</div>
		</div>
	);
};

export default memo( Notice );
