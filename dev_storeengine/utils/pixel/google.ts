/**
 * Track an event with Google Analytics or Google Tag Manager
 *
 * @param {string}                         event     The name of the event to track
 * @param {Record<string, unknown> | null} eventData The data to send with the event
 */
export const triggerTag = (
	event: Gtag.EventNames,
	eventData: Record< string, unknown > | null
): Promise< void > => {
	return new Promise( ( resolve ) => {
		if ( ! eventData ) return resolve();

		const { gtag, dataLayer } = window as any; // eslint-disable-line

		if ( ! gtag && ! dataLayer ) return resolve();

		const fallback = setTimeout( resolve, 2000 );

		const done = () => {
			clearTimeout( fallback );
			resolve();
		};

		if ( gtag ) {
			gtag( 'event', event, {
				...eventData,
				event_callback: done,
				event_timeout: 2000,
			} );
			return;
		}

		dataLayer.push( { ecommerce: null } );
		dataLayer.push( {
			event,
			ecommerce: eventData,
			eventCallback: done,
			eventTimeout: 1500,
		} );
	} );
};
