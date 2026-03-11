import classNames from 'classnames';

export function suffixClassNames( suffix, expandableSize ) {
	return classNames(
		'storeengine-react-modal',
		suffix && `storeengine-react-modal--${ suffix }`,
		expandableSize && `storeengine-react-modal--${ expandableSize }`
	);
}

export function contentClassNames( expandableSize ) {
	return classNames(
		'storeengine-react-modal__content',
		expandableSize && `storeengine-react-modal--content-${ expandableSize }`
	);
}
