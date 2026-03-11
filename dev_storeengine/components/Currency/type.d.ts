export type CurrencyPosition = 'left' | 'right' | 'left_space' | 'right_space';

export type CurrencyArgs = {
	currency: string;
	ex_tax_label: boolean;
	country?: string;
	in_span: boolean;
	aria_hidden: boolean;
	position: CurrencyPosition;
	thousand_separator: string;
	decimal_separator: string;
	decimals: Number;
	price_format: string;
	[ key: string ]: any;
};
