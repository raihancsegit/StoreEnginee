/**
 * Track an event with Facebook (Meta) Pixel.
 *
 * @param {string}                     event     The name of the event to track
 * @param {Record<string, any> | null} eventData The data to send with the event
 */
export const triggerTag = (
	event: string,
	eventData: Record< string, unknown > | null
): Promise< void > => {
	return new Promise( ( resolve ) => {
		if ( ! window.fbq || ! eventData ) return resolve();

		try {
			window.fbq( 'track', event, eventData );
			setTimeout( resolve, 150 ); // allow request to start
		} catch ( error ) {
			if ( process.env.NODE_ENV !== 'production' ) {
				console.error( 'Meta Pixel error:', error ); // eslint-disable-line
			}
			resolve(); // resolve immediately to avoid blocking
		}
	} );
};
