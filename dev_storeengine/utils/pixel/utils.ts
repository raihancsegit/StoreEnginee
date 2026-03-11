import { __, sprintf } from '@wordpress/i18n';
import { API, isPage, namespace, StoreEngineDQ as f } from '@Utils/helper';
import { CartInfo } from '../../index';

export const getCartInfo = async (): Promise< CartInfo > => {
	const { data } = await API.get( namespace + 'mini-cart/current?render=0' );
	return data as CartInfo;
};

export const getSortName = ( sort: string ) => {
	switch ( sort ) {
		case 'name':
		case 'title':
			sort = 'title:asc';
			break;
		case 'date':
			sort = 'date:desc';
			break;
		case 'modified':
			sort = 'modified:desc';
			break;
		case 'menu_order':
			sort = 'menu_order:desc';
			break;
		default:
			sort = 'id:desc';
	}
	switch ( sort.toLowerCase() ) {
		case 'date:desc':
			return __( 'Newest first', 'storeengine' );
		case 'date:asc':
			return __( 'Oldest first', 'storeengine' );

		case 'modified:desc':
			return __( 'Recently updated', 'storeengine' );
		case 'modified:asc':
			return __( 'Least recently updated', 'storeengine' );

		case 'title:asc':
			return __( 'Alphabetical (A–Z)', 'storeengine' );
		case 'title:desc':
			return __( 'Alphabetical (Z–A)', 'storeengine' );

		case 'id:asc':
			return __( 'ID (ascending)', 'storeengine' );
		case 'id:desc':
			return __( 'ID (descending)', 'storeengine' );

		case 'menu_order:asc':
			return __( 'Custom order (ascending)', 'storeengine' );
		case 'menu_order:desc':
			return __( 'Custom order (descending)', 'storeengine' );

		default:
			return __( 'Sort', 'storeengine' );
	}
};

export const getPageTitle = ( sort?: string, search?: string ) => {
	const currentPage = parseInt(
		f(
			'.storeengine-products__pagination, .wp-block-query-pagination-numbers'
		)
			// @ts-expect-error StoreEngineDQ type issue. False alarm.
			.find( '.page-numbers.current' )
			.text() || 0
	);

	return [
		document.querySelector( 'head title' )?.textContent,
		isFinite( currentPage ) && currentPage
			? sprintf(
					// translators: %d: Current Page Number.
					__( 'Page %d', 'storeengine' ),
					currentPage
			  )
			: undefined,
		sort ? getSortName( sort ) : undefined,
		search ? __( 'Search results', 'storeengine' ) : undefined,
	]
		.filter( ( item ) => !! item )
		.join( ' – ' );
};

export const getProductListFromPage = (
	filterData?: Record< string, string | number >
) => {
	const products: Array< {
		item_id: string;
		item_name: string;
		item_list_id: string;
		item_list_name: string;
	} > = [];
	const pageTitle = getPageTitle(
		filterData?.orderby as string,
		filterData?.search as string
	);
	const isShop = isPage( 'shop' );
	f(
		'.storeengine-product-wrapper[data-product-id],.ablocks-loop-template-item.storeengine_product'
	)
		// @ts-expect-error StoreEngineDQ type issue. False alarm.
		.each( function () {
			// @ts-expect-error StoreEngineDQ type issue. False alarm.
			const self = f( this );
			// @ts-expect-error StoreEngineDQ type issue. False alarm.
			const isAblocks = self.hasClass( '.ablocks-loop-template-item' );

			products.push( {
				item_id: ! isAblocks
					? // @ts-expect-error StoreEngineDQ type issue. False alarm.
					  self.data( 'product-id' )
					: // @ts-expect-error StoreEngineDQ type issue. False alarm.
					  self.find( '[name="product_id"]' ).val(),
				item_name: self
					// @ts-expect-error StoreEngineDQ type issue. False alarm.
					.find(
						! isAblocks
							? '.storeengine-product__title'
							: '.ablocks-heading-text'
					)
					.text()
					.trim(),
				item_list_id: isShop ? 'shop' : 'related_products',
				item_list_name: isShop
					? pageTitle
					: __( 'Related Products', 'storeengine' ),
			} );
		} );

	return products;
};

export const getProductDetailsFromPage = () => {
	let price = f(
		'.storeengine-single-product-simple-price .storeengine-price.amount'
	);
	if ( ! price ) {
		price = f(
			'.storeengine-single-product-prices .storeengine-single-product-price-value .storeengine-price.amount'
		)
			// @ts-expect-error StoreEngineDQ type issue. False alarm.
			.at( 0 );
	}

	// @ts-expect-error StoreEngineDQ type issue. False alarm.
	if ( ! price.exists() ) {
		return null;
	}

	return {
		// @ts-expect-error StoreEngineDQ type issue. False alarm.
		item_id: Number( f( '[name="product_id"]' ).val() ),
		// @ts-expect-error StoreEngineDQ type issue. False alarm.
		item_name: String( f( '.storeengine-single__title' ).text().trim() ),
		// @ts-expect-error StoreEngineDQ type issue. False alarm.
		price: price.text()
			? // @ts-expect-error StoreEngineDQ type issue. False alarm.
			  Number( price.text().replace( /[^0-9.]/g, '' ) )
			: 0,
	};
};

let cartInfo: CartInfo;
export const getCachedCartInfo = async (): Promise< CartInfo > => {
	if ( ! cartInfo ) {
		cartInfo = await getCartInfo();
	}

	return cartInfo;
};

// End of file utils.ts.
