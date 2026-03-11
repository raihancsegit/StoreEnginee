<?php
/**
 * If the current post is protected by a password and
 * the visitor has not yet entered the password,
 * return early without loading the comments.
 */

use StoreEngine\Utils\Helper;

if ( ! defined( 'ABSPATH' ) ) {
	exit; // Exit if accessed directly
}

// phpcs:disable WordPress.NamingConventions.PrefixAllGlobals.NonPrefixedVariableFound

// If neither reviews nor comments are enabled, return early
if ( post_password_required() ) {
	return;
}

global $current_user, $post;

$storeengine_comments_count = get_comments_number();

/**
 * Load the comments template if enable_product_comments
 */
$enable_product_comments = Helper::get_settings( 'enable_product_comments', false );
$enable_product_reviews  = Helper::get_settings( 'enable_product_reviews' );

if ( ! $enable_product_comments || Helper::is_fse_theme() ) {
	return;
}

Helper::get_template( 'single-product/comments.php' );
