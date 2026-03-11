import React from 'react';
import { Link } from 'react-router-dom';
import { get_route_path, route_path } from '@Utils/helper';

export default function MenuItem( props ) {
	const {
		className,
		children,
		parent,
		currentPage,
		currentPath,
		subMenuItems,
	} = props;
	return (
		<>
			<li className={ className }>
				{ children }
				{ className === 'current' && subMenuItems && (
					<>
						<ul className="wp-submenu">
							{ subMenuItems.map( ( item, index ) => {
								const classNames = [ parent, item?.slug || '' ];
								if (
									( item.slug &&
										currentPath === item.slug ) ||
									( ! item.slug &&
										! currentPath &&
										currentPage === parent )
								) {
									classNames.push( 'current' );
								}
								return (
									<li
										className={ classNames
											.filter( ( c ) => !! c )
											.join( ' ' ) }
										key={ index }
									>
										<Link
											to={ get_route_path( {
												page: parent,
												path: item.slug || '',
											} ) }
										>
											{ item.title }
										</Link>
									</li>
								);
							} ) }
						</ul>
					</>
				) }
			</li>
		</>
	);
}
