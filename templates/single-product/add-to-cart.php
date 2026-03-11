<?php
/**
 * @var SimpleProduct|VariableProduct $product
 * @var array $variation_attributes
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit; // Exit if accessed directly
}

use StoreEngine\Classes\Product\SimpleProduct;
use StoreEngine\Classes\Product\VariableProduct;
use StoreEngine\Utils\Helper;
use StoreEngine\Utils\Template;

// phpcs:disable WordPress.NamingConventions.PrefixAllGlobals.NonPrefixedVariableFound

if ( ! isset( $product ) ) {
	global $product;
}

$cart_item             = storeengine_cart()->get_cart_item_by_product( $product->get_id() );
$product_count_in_cart = $cart_item ? $cart_item->quantity : 0;

$prices    = $product->get_prices();
$num_price = count( $prices );

if ( empty( $prices ) ) {
	return;
}
?>
<?php if ( 'variable' === $product->get_type() ) { ?>
	<div id="storeengine-price-placeholder"></div>
<?php } ?>

<form class="storeengine-ajax-add-to-cart-form storeengine-ajax-add-to-cart-form--single" action="#" method="post">
	<?php wp_nonce_field( 'storeengine_add_to_cart', 'storeengine_nonce' ); ?>
	<input type="hidden" name="product_id" value="<?php echo esc_attr( $product->get_id() ); ?>">
	<input type="hidden" id="storeengine_product_variation_id" name="variation_id" value="0"/>
	<?php
	if ( 1 === $num_price ) {
		Template::get_template( 'single-product/price.php', [
			'price'   => current( $prices ),
			'checked' => true,
		] );
	}

	if ( 'variable' === $product->get_type() ) {
		Template::get_template( 'single-product/variations.php', [
			'product_type'       => $product->get_type(),
			'available_variants' => $product->get_available_variants(),
		] );
	}

	if ( $num_price > 1 ) {
		Template::get_template( 'single-product/prices.php', [ 'prices' => $prices ] );
	}
	?>

	<?php do_action( 'storeengine/product/before_add_to_cart', $product ); ?>

	<div class="storeengine-single-product-quantity-wrap">
		<?php
		storeengine_quantity_input(
			apply_filters(
				'storeengine/product/quantity_form_args',
				[ 'quantity' => 1 ]
			)
		);
		?>
		<?php if ( Helper::get_settings( 'enable_direct_checkout' ) ) : ?>
			<button class="storeengine-btn storeengine-btn--preset-blue storeengine-btn--direct-checkout" type="submit" data-action="buy_now"><?php esc_html_e( 'Buy Now', 'storeengine' ); ?></button>
		<?php else : ?>
			<?php if ( $product_count_in_cart > 0 ) { ?>
				<button class="storeengine-btn storeengine-btn--preset-blue storeengine-btn--add-to-cart" data-cart_count="<?php echo esc_attr( $product_count_in_cart ); ?>" title="<?php esc_attr_e( 'Update cart', 'storeengine' ); ?>" type="submit" data-action="add_to_cart">
					<?php
					/* translators: %d is the number of products in the cart */
					printf( esc_html( _n( '%d item in cart', '%d items in cart', $product_count_in_cart, 'storeengine' ) ), esc_html( $product_count_in_cart ) );
					?>
				</button>
			<?php } else { ?>
				<button class="storeengine-btn storeengine-btn--preset-blue storeengine-btn--add-to-cart" type="submit" data-action="add_to_cart"><?php esc_html_e( 'Add to Cart', 'storeengine' ); ?></button>
			<?php } ?>
		<?php endif; ?>
	</div>
	<?php if ( Helper::get_settings( 'enable_direct_checkout' ) ) { ?>
		<div class="storeengine-ajax-add-to-cart-form__entry-footer">
			<?php if ( $product_count_in_cart > 0 ) { ?>
				<button class="storeengine-btn storeengine-btn--preset-blue storeengine-btn--add-to-cart" data-cart_count="<?php echo esc_attr( $product_count_in_cart ); ?>" title="<?php esc_attr_e( 'Update cart', 'storeengine' ); ?>" type="submit" data-action="add_to_cart">
					<?php
					/* translators: %d is the number of products in the cart */
					printf( esc_html( _n( '%d item in cart', '%d items in cart', $product_count_in_cart, 'storeengine' ) ), esc_html( $product_count_in_cart ) );
					?>
				</button>
			<?php } else { ?>
				<button class="storeengine-btn storeengine-btn--preset-blue storeengine-btn--add-to-cart" type="submit" data-action="add_to_cart"><?php esc_html_e( 'Add to Cart', 'storeengine' ); ?></button>
			<?php } ?>
		</div>
	<?php } ?>

	<?php do_action( 'storeengine/product/after_add_to_cart', $product ); ?>
</form>
