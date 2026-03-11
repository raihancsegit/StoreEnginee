import { sprintf, __ } from '@wordpress/i18n';
import { isPrivateIP, ucwords, uppercaseWordMatches } from '@Utils/helper';

const excludedColumns = [
	'rowId',
	'select',
	'id',
	'install_id',
	'product_id',
	'usage_log',
	'_links',
	'log_time',
];
const upperCaseWords = [ 'wp', 'os', 'db', 'ip', 'url', 'sdk', 'php', 'ext' ];

/**
 *
 * @param {string}                           type
 * @param {string | Object | Array | number} value
 * @return {*|JSX.Element|string}
 * @class
 */
const RenderValue = ( { type, value } ) => {
	if ( type.startsWith( 'ext_' ) ) {
		return value ? __( 'Yes', 'storeengine' ) : __( 'No', 'storeengine' );
	}

	switch ( type ) {
		case 'admin_email':
			return (
				<div className="storeengine-flex storeengine-flex-column storeengine-flex-gap-2">
					{ value.split( ',' ).map( ( e, i ) => (
						<a
							key={ i }
							href={ `mailto:${ e.trim() }` }
							target="_blank"
							rel="noopener noreferrer"
						>
							{ e.trim() }
						</a>
					) ) }
				</div>
			);
		case 'site_url':
			return (
				<a href={ value } target="_blank" rel="noopener noreferrer">
					{ value }
				</a>
			);
		case 'ip_address':
			return isPrivateIP( value ) ? (
				value
			) : (
				<a
					href={ `https://ipinfo.io/${ value }` }
					target="_blank"
					rel="noopener noreferrer"
				>
					{ value }
				</a>
			);
		case 'inactive_plugins':
		case 'active_plugins':
			return (
				<ul
					style={ {
						listStyle: 'disc',
						maxHeight: '245px',
						overflowY: 'auto',
						margin: 0,
					} }
				>
					{ Object.entries( value ).map(
						( [ plugin, data ], idx ) => (
							<li
								className="storeengine-m-0"
								data-plugin={ plugin }
								key={ idx }
							>
								{ data.name } ({ data.version }){ ' ' }
								{ __( 'By', 'storeengine' ) }{ ' ' }
								<a
									href={ data.plugin_uri }
									target="_blank"
									rel="noopener noreferrer"
								>
									{ data.author }
								</a>
							</li>
						)
					) }
				</ul>
			);
		case 'theme':
			if ( ! value.author_url ) {
				return value.name + ' (' + value.version + ')';
			}

			return (
				<table className="storeengine-m-0">
					<tbody>
						<tr>
							<th style={ { padding: 0 } }>{ __( 'Name:' ) }</th>
							<td style={ { padding: 0 } }>
								<a
									href={ value.theme_url }
									target="_blank"
									rel="noopener noreferrer"
								>
									{ value.name } ({ value.version })
								</a>
							</td>
						</tr>
						<tr>
							<th style={ { padding: 0 } }>
								{ __( 'Author:' ) }
							</th>
							<td style={ { padding: 0 } }>
								<a
									href={ value.author_url }
									target="_blank"
									rel="noopener noreferrer"
								>
									{ value.author }
								</a>
							</td>
						</tr>
						{ parseInt( value.is_child ) ? (
							<>
								<tr>
									<th style={ { padding: 0 } }>
										{ __( 'Parent Theme:' ) }
									</th>
									<td style={ { padding: 0 } }>
										<a
											href={ value.parent_theme_url }
											target="_blank"
											rel="noopener noreferrer"
										>
											{ value.parent_name } (
											{ value.parent_version })
										</a>
									</td>
								</tr>
								<tr>
									<th style={ { padding: 0 } }>
										{ __( 'Parent Theme Author:' ) }
									</th>
									<td style={ { padding: 0 } }>
										<a
											href={ value.parent_author_url }
											target="_blank"
											rel="noopener noreferrer"
										>
											{ value.parent_author }
										</a>
									</td>
								</tr>
							</>
						) : null }
					</tbody>
				</table>
			);
		case 'debug_mode':
			return value
				? __( 'On', 'storeengine' )
				: __( 'Off', 'storeengine' );
		case 'multisite':
			return value
				? __( 'Yes', 'storeengine' )
				: __( 'No', 'storeengine' );
		default:
			return value;
	}
};

const Row = ( { label, value } ) => (
	<tr className={ `usage-${ label }` }>
		<th
			scope="row"
			className="nobr"
			style={ {
				fontWeight: '600',
				padding: '4px 8px',
				verticalAlign: 'top',
			} }
		>
			{ uppercaseWordMatches(
				ucwords( label.replace( /_/g, ' ' ) ),
				upperCaseWords
			) }
			{ [ 'inactive_plugins', 'active_plugins' ].includes( label )
				? ` (${ Object.values( value ).length })`
				: null }
		</th>
		<td style={ { padding: '4px 8px' } }>
			<RenderValue type={ label } value={ value } />
		</td>
	</tr>
);

const UsageLogsDetailsTable = ( { log } ) => {
	return (
		<>
			<div className="section-usage-log storeengine-mb-4">
				<h3
					className="storeengine-title storeengine-mb-4"
					style={ { fontSize: '18px' } }
				>
					{ __( 'Usage Data', 'storeengine' ) }
				</h3>
				<table className="usage-log-table  widefat fixed striped">
					<caption className="screen-reader-text">
						{
							// translators: %s: Product name.
							sprintf(
								__( 'Usage Data of %s', 'storeengine' ),
								log.product_id
							)
						}
					</caption>
					<tbody>
						{ Object.entries( log.usage_log ).map(
							( [ label, value ], index ) => (
								<Row
									key={ index }
									label={ label }
									value={ value }
								/>
							)
						) }
					</tbody>
				</table>
			</div>

			<div className="section-general-log storeengine-mb-4">
				<h3
					className="storeengine-title storeengine-mb-4"
					style={ { fontSize: '18px' } }
				>
					{ __( 'General Data', 'storeengine' ) }
				</h3>
				<table className="usage-log-table widefat fixed striped">
					<caption className="screen-reader-text">
						{
							// translators: %s: Product name.
							sprintf(
								__( 'General Data of %s', 'storeengine' ),
								log.product_id
							)
						}
					</caption>
					<tbody>
						{ Object.entries( log )
							.filter(
								( [ col ] ) => ! excludedColumns.includes( col )
							)
							.map( ( [ label, value ], index ) => (
								<Row
									key={ index }
									label={ label }
									value={ value }
								/>
							) ) }
					</tbody>
				</table>
			</div>
		</>
	);
};

export default UsageLogsDetailsTable;
