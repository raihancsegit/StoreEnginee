import React from 'react';

const getSrc = ( hash, size, default_style, rating ) =>
	`https://secure.gravatar.com/avatar/${ hash }?s=${ size }&d=${ default_style }&r=${ rating }`;

const Gravatar = ( {
	hash='5af1ba4c70e5954fb7e433d677375988dbfca5f2740c09d4cd76219cf8f505d4',
	size = 52,
	alt,
	className,
	default_style = 'mm',
	rating = 'g',
	...otherProps
} ) => {
	const classNames = [ 'avatar', 'avatar-' + size ];
	classNames.push( className );

	return (
		<img
			className={ classNames.join( ' ' ) }
			src={ getSrc( hash, size, default_style, rating ) }
			srcSet={ `${ getSrc( hash, size * 2, default_style, rating ) } 2x` }
			alt={ alt }
			width={ size }
			height={ size }
			decoding="async"
			loading="lazy"
			{ ...otherProps }
		/>
	);
};

export default React.memo( Gravatar );
