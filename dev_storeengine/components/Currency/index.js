import React from 'react';
import { __, sprintf } from '@wordpress/i18n';
import {
	format_currency,
	currencyFormatter,
	get_currency_format,
	getSeGlobal,
	number_format,
} from '@Utils/helper';
import surrencySymbols from '@Utils/currency-symbols';
import { decodeEntities } from '@wordpress/html-entities';
import { applyFilters } from '@wordpress/hooks';

const vat_countries = [
	'AT',
	'BE',
	'BG',
	'CY',
	'CZ',
	'DE',
	'DK',
	'EE',
	'ES',
	'FI',
	'FR',
	'GR',
	'HR',
	'HU',
	'IE',
	'IT',
	'LT',
	'LU',
	'LV',
	'MT',
	'NL',
	'PL',
	'PT',
	'RO',
	'SE',
	'SI',
	'SK',
	'AE',
	'AL',
	'AR',
	'AZ',
	'BB',
	'BH',
	'BO',
	'BS',
	'BY',
	'CL',
	'CO',
	'EC',
	'EG',
	'ET',
	'FJ',
	'GB',
	'GH',
	'GM',
	'GT',
	'IL',
	'IM',
	'IN',
	'IR',
	'KN',
	'KR',
	'KZ',
	'LK',
	'MC',
	'MD',
	'ME',
	'MK',
	'MN',
	'MU',
	'MX',
	'NA',
	'NG',
	'NO',
	'NP',
	'PS',
	'PY',
	'RS',
	'RU',
	'RW',
	'SA',
	'SV',
	'TH',
	'TR',
	'UA',
	'UY',
	'UZ',
	'VE',
	'VN',
	'ZA',
];

const getCurrencyOptions = () => {
	return {
		currency: window.StoreEngineGlobal?.currency_options?.currency || 'USD',
		position:
			window.StoreEngineGlobal?.currency_options?.currency_position ||
			'left',
		thousand_separator:
			window.StoreEngineGlobal?.currency_options
				?.currency_thousand_separator || ',',
		decimal_separator:
			window.StoreEngineGlobal?.currency_options
				?.currency_decimal_separator || '.',
		decimals:
			window.StoreEngineGlobal?.currency_options
				?.currency_decimal_limit || 2,
	};
};

const inc_tax_or_vat = ( cc ) =>
	vat_countries.includes( cc || window.StoreEngineGlobal?.store_country )
		? __( '(incl. VAT)', 'storeengine' )
		: __( '(incl. tax)', 'storeengine' );

const trimZeros = ( price, decimal_separator = '.' ) => {
	if ( price == null ) {
		return '';
	}

	const escapedSeparator = decimal_separator.replace(
		/[.*+?^${}()|[\]\\]/g,
		'\\$&'
	);

	const regex = new RegExp( escapedSeparator + '0+$' );

	return String( price ).replace( regex, '' );
};

/**
 * Price component.
 *
 * @param {string|number}          value
 * @param {CurrencyArgs|undefined} args
 * @return {React.JSX.Element|string}
 */
function Price( { value, args } ) {
	args = args || {};
	args = applyFilters( 'storeengine.price.args', {
		ex_tax_label: false,
		country: null,
		in_span: true,
		aria_hidden: false,
		...getCurrencyOptions(),
		price_format: get_currency_format(),
		...args,
	} );

	let _price = value;
	const original_price = _price;

	_price = parseFloat( _price );

	if ( ! isFinite( _price ) ) {
		_price = 0;
	}

	const unformatted_price = _price;
	const negative = _price < 0;

	/**
	 * Filter raw price.
	 *
	 * @member {number} _price Raw price.
	 * @member {number|string} original_price Original price as float, or empty string.
	 */
	_price = applyFilters(
		'storeengine.price.raw',
		negative ? _price * -1 : _price,
		original_price
	);

	/**
	 * Filter formatted price.
	 *
	 * @member {number} formatted_price Formatted price.
	 * @member {number} _price Unformatted price.
	 * @member {number} args.decimals Number of decimals.
	 * @member {string} args.decimal_separator A Decimal separator.
	 * @member {string} args.thousand_separator A Thousand separator.
	 * @member {number|string} original_price Original price as float, or empty string.
	 */
	_price = applyFilters(
		'storeengine.price.formatted',
		number_format(
			_price,
			args.decimals,
			args.decimal_separator,
			args.thousand_separator
		),
		_price,
		args.decimals,
		args.decimal_separator,
		args.thousand_separator,
		original_price
	);

	if (
		applyFilters( 'storeengine.price.trim_zeros', false ) &&
		args.decimals > 0
	) {
		_price = trimZeros( _price, args.decimal_separator );
	}

	let formatted_price, _return;

	if ( args.in_span ) {
		formatted_price = (
			'' +
			( negative ? '-' : '' ) +
			sprintf(
				args.price_format,
				'<span class="storeengine-price--currency-symbol currency-symbol">' +
					decodeEntities( surrencySymbols[ args.currency ] ) +
					'</span>',
				_price
			)
		).trim();
		const attrs = {};

		if ( args.aria_hidden ) {
			attrs[ 'aria-hidden' ] = true;
		}

		_return = (
			<span className="storeengine-price amount" { ...attrs }>
				<bdi dangerouslySetInnerHTML={ { __html: formatted_price } } />
			</span>
		);
	} else {
		formatted_price = (
			'' +
			( negative ? '-' : '' ) +
			sprintf(
				args.price_format,
				decodeEntities( surrencySymbols[ args.currency ] ),
				_price
			)
		).trim();
		_return = <>{ formatted_price }</>;
	}

	if ( args.ex_tax_label && getSeGlobal( 'is_tax_enabled', false ) ) {
		_return = (
			<>
				{ _return }
				<small className="storeengine-price-tax-label tax-label">
					{ inc_tax_or_vat( args.country ) }
				</small>
			</>
		);
	}

	return applyFilters(
		'storeengine.price',
		_return,
		_price,
		args,
		unformatted_price,
		original_price
	);
}

export default React.memo( Price );
