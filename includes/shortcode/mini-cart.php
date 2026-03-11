<?php

namespace StoreEngine\Shortcode;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

use StoreEngine\Utils\Formatting;
use StoreEngine\Utils\Helper;
use StoreEngine\Utils\Template;

class MiniCart {

	public function __construct() {
		add_shortcode( 'storeengine_mini_cart', array( $this, 'render' ) );
	}

	public function render( $atts ) {
		if ( Helper::is_cart() || Helper::is_checkout() ) {
			return '';
		}

		$atts = shortcode_atts( [ 'hide_empty' => true ], $atts );

		do_action( 'storeengine/cart/check_items' );

		return Template::get_template_content( 'shortcode/mini-cart.php', [
			'hide_empty' => Formatting::string_to_bool( $atts['hide_empty'] ),
			'item_count' => Helper::cart()->get_count(),
			'cart_url'   => Helper::get_page_permalink( 'cart_page' ),
		] );
	}
}
