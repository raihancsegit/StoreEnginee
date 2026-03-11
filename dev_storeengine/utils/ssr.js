import debounce from 'just-debounce-it';
import {
	makeRequest2,
	notification,
	renderErrorNotification,
	ajaxurl,
	storeengine_nonce,
	StoreEngineDQ as f,
	redirectOrReload,
	copyToClipboard,
	wait,
} from '@Utils/helper';
import { __, _n, _x, sprintf } from '@wordpress/i18n';
import moment from 'moment';
import $ from 'jquery';
import { doActionAsync } from '@wordpress/hooks';

export const priceTypeHandler = () => {
	f( '[name="price_id"][data-price_type]' )
		.on( 'change', function ( e ) {
			if ( ! this.checked ) {
				return;
			}

			const selected = f( e.target );
			const form = selected.closest(
				'.storeengine-ajax-add-to-cart-form'
			);
			const addToCart = form.find( '.storeengine-btn--add-to-cart' );
			const qtyInputWrap = form.find( '.storeengine-quantity-input' );
			const qtyInput = qtyInputWrap.find(
				'.storeengine-quantity-input__input'
			);

			const directCheckout = selected
				.closest( '.storeengine-ajax-add-to-cart-form' )
				.find( '.storeengine-btn--direct-checkout' );

			if (
				[ 'subscription', 'installment-plan' ].includes(
					this.dataset.price_type
				)
			) {
				qtyInputWrap.css( 'display', 'none' );
				qtyInput.attr( 'readonly', true );
				qtyInput.val( 1 );
				if ( directCheckout.length && addToCart.length ) {
					addToCart.css( 'display', 'none' );
				} else if ( addToCart.length ) {
					addToCart.text( __( 'Buy Now', 'storeengine' ) );
					addToCart.data( 'action', 'buy_now' );
				}
			} else {
				qtyInputWrap.css( 'display', '' );
				qtyInput.removeAttr( 'readonly' );
				if ( directCheckout.length && addToCart.length ) {
					addToCart.css( 'display', '' );
				}

				if ( addToCart.length ) {
					const cart_count = Number( this.dataset.cart_count );
					if ( cart_count ) {
						addToCart.text(
							sprintf(
								/* translators: %d is the number of products in the cart */
								_n(
									'%d item in cart',
									'%d items in cart',
									cart_count,
									'storeengine'
								),
								cart_count
							)
						);
					} else {
						addToCart.text(
							addToCart.data( 'label' ) ??
								__( 'Add to Cart', 'storeengine' )
						);
					}

					addToCart.data( 'action', 'add_to_cart' );
				}
			}
		} )
		.trigger( 'change' );
};

/**
 * Handle increment/decrement button clicks
 */
export const QtyInputHandler = () => {
	const parseField = ( field ) => {
		const max = Math.abs( parseInt( field.attr( 'max' ), 10 ) ) || Infinity;
		const min = Math.abs( parseInt( field.attr( 'min' ), 10 ) ) || 1;
		const step = Math.abs( parseInt( field.attr( 'step' ), 10 ) ) || 1;
		const val = field.val();
		const mode = field.attr( 'inputmode' ) || 'numeric';

		return { max, min, step, val, mode };
	};

	f( document ).on(
		'click',
		'.storeengine-quantity-input__btn:not(:disabled)',
		function ( event ) {
			event.preventDefault();
			const self = f( this );
			const field = self
				.closest( '.storeengine-quantity-input' )
				.find( '.storeengine-quantity-input__input' );

			if ( ! field.length || field.prop( 'disabled' ) ) {
				return;
			}

			const { max, min, val, step } = parseField( field );
			const incMnt = self.hasClass( 'increment' ) ? step : -1 * step;
			const quantity = parseInt( val ) + incMnt;

			if ( quantity < min || quantity > max ) {
				return;
			}

			field.val( quantity ).trigger( 'change' );
		}
	);

	f( '.storeengine-quantity-input__input:not(:disabled):not(readonly)' )
		.on( 'change', function () {
			const field = f( this );
			const { max, min, val } = parseField( field );
			const inputWrapper = field.closest( '.storeengine-quantity-input' );
			inputWrapper
				.find( '.increment' )
				.toggleClass( 'storeengine-btn--disabled', val >= max )
				.prop( 'disabled', val >= max );
			inputWrapper
				.find( '.decrement' )
				.toggleClass( 'storeengine-btn--disabled', val <= min )
				.prop( 'disabled', val <= min );
		} )
		.trigger( 'change' );
};

export const couponAjaxFormHandler = () => {
	f( document ).on(
		'submit',
		'.storeengine-ajax-apply-coupon-form',
		function ( e ) {
			e.preventDefault();
			const coupon_code = f( '[name="coupon_code"' ).val();
			if ( ! coupon_code ) {
				return;
			}
			makeRequest2( 'apply_coupon_form', { coupon_code } )
				.then( () => f( window ).trigger( 'storeengine_cart_updated' ) )
				.catch( renderErrorNotification );
		}
	);
};

export const couponRemoveAjaxFormHandler = () => {
	f( document ).on(
		'click',
		'.storeengine-remove-coupon',
		async function ( e ) {
			e.preventDefault();
			try {
				const response = await makeRequest2( 'remove_applied_coupon', {
					coupon_code: f( this )
						.data( 'coupon' )
						.toString()
						.replace( /[()]/g, '' ),
				} );
				notification( response, 'success' );
				f( window ).trigger( 'storeengine_cart_updated' );
			} catch ( error ) {
				renderErrorNotification( error );
			}
		}
	);
};

export const togglePassword = () => {
	f( '.toggle-password' ).data( 'toggle', false );
	f( document ).on( 'click', '.toggle-password', function ( e ) {
		e.preventDefault();

		const self = $( this );
		const icon = self.find( '.storeengine-icon' );
		const password = self.prev( '[name="password"]' );

		if ( self.data( 'toggle' ) ) {
			icon.removeClass( 'storeengine-icon--eye-alt' );
			icon.addClass( 'storeengine-icon--eye' );
			password.attr( 'type', 'password' );
			self.attr( 'aria-label', __( 'Show password', 'storeengine' ) );
		} else {
			password.attr( 'type', 'text' );
			icon.removeClass( 'storeengine-icon--eye' );
			icon.addClass( 'storeengine-icon--eye-alt' );
			self.attr( 'aria-label', __( 'Hide password', 'storeengine' ) );
		}

		self.data( 'toggle', ! self.data( 'toggle' ) );
	} );
};

export const storeengineLogin = function () {
	const validateLogin = ( payload ) => {
		if ( ! payload.username ) {
			throw new Error(
				__( 'Username or email address is required.', 'storeengine' )
			);
		}

		if ( ! payload.password ) {
			throw new Error( __( 'Password is required.', 'storeengine' ) );
		}
	};

	f( document ).on(
		'submit',
		'#storeengine_login_form',
		async function ( e ) {
			e.preventDefault();
			const self = f( this );
			try {
				self.addClass( 'processing' );
				const payload = self.getFormData();
				validateLogin( payload );
				const { redirect_url, message } = await makeRequest2(
					'customer_login',
					payload
				);
				notification( message, 'success' );
				await redirectOrReload( redirect_url, 1010 );
			} catch ( error ) {
				await wait( 100 );
				renderErrorNotification( error, 2000 );
			} finally {
				await wait( 100 );
				self.removeClass( 'processing' );
			}
		}
	);
};

export const toggleAddressForm = () => {
	const contentForm = document.getElementById(
		'storeengine-checkout-billingaddres'
	);
	if ( contentForm ) {
		const shippingLabel = document.getElementById( 'same_as_shipping' );
		const diffrentAddressLabel = document.getElementById(
			'different_billing_address'
		);
		const diffrentAddressForm = document.getElementById(
			'storeengine-shipping-address-form'
		);

		if ( shippingLabel?.checked ) {
			diffrentAddressForm.style.display = 'none';
		}

		if ( diffrentAddressLabel?.checked ) {
			diffrentAddressForm.style.display = 'flex';
		}
	}
};

export const singleProductCommentRating = () => {
	const reviewBtn = $( '.storeengine-btn-add-review' );

	if ( ! reviewBtn.length ) {
		return;
	}

	const reviewForm = $( '.storeengine-review-form' );

	reviewBtn.on( 'click', ( e ) => {
		e.preventDefault();
		reviewForm.toggleClass( 'storeengine-review-form--open-form' );
	} );

	$( '#storeengine_rating' )
		.hide()
		.before(
			`<p class="stars">
      <span>
        <a class="star-1" href="#">1</a>
        <a class="star-2" href="#">2</a>
        <a class="star-3" href="#">3</a>
        <a class="star-4" href="#">4</a>
        <a class="star-5" href="#">5</a>
      </span>
    </p>`
		);

	$( document )
		.on( 'click', '.storeengine-review-form p.stars a', function ( e ) {
			e.preventDefault();
			const $star = $( this );
			const $ratingInput = $( '#storeengine_rating' );
			const $container = $star.closest( '.stars' );

			$ratingInput.val( $star.text() );

			$star.siblings( 'a' ).removeClass( 'active' );
			$star.addClass( 'active' );
			$container.addClass( 'selected' );
		} )
		.on( 'submit', '.storeengine-review-form #commentform', function ( e ) {
			const comment = $( this ).find( 'textarea[name="comment"]' ).val();

			if ( ! comment ) {
				notification(
					__( 'Please write something to comment.', 'storeengine' ),
					'error'
				);
				e.preventDefault();
				return false;
			}

			const rating = $( this ).find( '#storeengine_rating' ).val();

			if ( ! rating ) {
				notification(
					__( 'Please select a star rating.', 'storeengine' ),
					'error'
				);
				e.preventDefault();
				return false;
			}

			$( this ).find( '#submit' ).prop( 'disabled', true );
			return true;
		} )
		.on(
			'change',
			'.storeengine-product-review-survey-form input[type="radio"]',
			function () {
				const name = $( this ).attr( 'name' );
				$( `input[name="${ name }"]` )
					.closest( 'td' )
					.removeClass( 'active' );
				$( this ).closest( 'td' ).addClass( 'active' );
			}
		);
};

export const storeengineArchiveProductFilter = function () {
	const $productsBody = $(
		'.storeengine-products .storeengine-products__body'
	);

	if ( $productsBody.length === 0 ) {
		return;
	}

	const $footerArchive = $( '.storeengine--footer-archive' );
	const filterData = {
		category: [],
		tags: [],
		search: '',
		orderby: 'DESC',
		paged: '3',
		per_row: $footerArchive.data( 'per-row' ),
		per_page: $footerArchive.data( 'per-page' ),
	};

	filterObserver( 'input.storeengine-archive-product-filter', 'change' );

	$( 'input.storeengine-archive-product-search' ).on(
		'input',
		debounce( ( e ) => {
			resetPaged();
			filterData.search = e.target.value;
			dispatchFilter();
		}, 500 )
	);

	const $gridData = $( '.storeengine-products--grid' );
	if ( $gridData.length ) {
		$gridData.each( function () {
			Object.assign( filterData, $( this ).data() );
		} );
	}

	$( document ).on( 'click', '.page-numbers', function ( e ) {
		e.preventDefault();
		const self = $( this );
		let page = parseInt( self.text().trim() );

		if ( self.hasClass( 'next' ) || self.hasClass( 'prev' ) ) {
			const current = parseInt(
				self
					.closest( '.storeengine-pagination' )
					.find( '.current' )
					.text()
					.trim()
			);
			const next = self.hasClass( 'next' ) ? 1 : -1;
			page = current + next;
		}

		if ( page ) {
			filterData.paged = page;
			dispatchFilter();
		}
	} );

	function resetPaged() {
		filterData.paged = 1;
	}

	function filterObserver( selector, eventType ) {
		$( selector ).on( eventType, function () {
			setVariableData(
				$( this ).attr( 'name' ),
				$( this ).val(),
				$( this ).is( ':checked' )
			);
			resetPaged();
			dispatchFilter();
		} );
	}

	function setVariableData( key, value, isChecked ) {
		if ( isChecked ) {
			filterData[ key ].push( value );
		} else {
			filterData[ key ] = filterData[ key ].filter(
				( item ) => item !== value
			);
		}
	}

	function dispatchFilter() {
		$productsBody.css( { width: $productsBody.width() } );
		$( '.storeengine-products' ).addClass( 'processing' );
		$( 'html,body' ).css( 'cursor', 'progress' );

		const payload = {
			action: 'storeengine/archive_product_filter',
			security: storeengine_nonce,
			...filterData,
		};
		$.get( ajaxurl, payload, ( response ) => {
			if ( response.success ) {
				$productsBody.html( response.data.markup );
				// Re call Multi Price Script - need to improve it later
				StoreEngineLoopPriceDropdown();
				priceTypeHandler();
				doActionAsync( 'storeengine.shop.after_product_filter', {
					response,
					payload: filterData,
				} );
			} else {
				notification(
					response?.data ??
						__( 'Products not found.', 'storeengine' ),
					'error'
				);
			}

			$( '.storeengine-products' ).removeClass( 'processing' );
			$( 'html,body' ).css( 'cursor', 'inherit' );
		} );
	}
};

export const AddressFormGroupEventHandler = ( fieldPrefix = '' ) => {
	// @TODO replace with StoreEngineDQ.each
	f( '.storeengine-form-address-group' ).elements.forEach( ( group ) => {
		const form = group.closest( 'form' );
		if ( ! form ) {
			return;
		}

		const $form = f( form );
		let billingState = $form.find( `[name="${ fieldPrefix }state"]` );

		const resetBillingFields = () => {
			$form.find( `[name="${ fieldPrefix }city"]` ).val( '' );
			$form.find( `[name="${ fieldPrefix }postcode"]` ).val( '' );
			$form.find( `[name="${ fieldPrefix }postal_code"]` ).val( '' );
			billingState.val( '' );
			billingState.clearOptions();
		};

		$form.on( 'change', `[name="${ fieldPrefix }country"]`, async ( e ) => {
			resetBillingFields();

			const countryCode = e.target?.value;
			const response = await makeRequest2( 'country_to_state_lists', {
				country_code: countryCode,
			} );
			const currentField = billingState.get();

			if ( response && Object.keys( response ).length ) {
				// Convert to <select> if needed
				if ( currentField.tagName !== 'SELECT' ) {
					const select = document.createElement( 'select' );
					select.name = fieldPrefix + 'state';
					select.className = currentField.className;
					currentField.replaceWith( select );
				}

				billingState = $form.find( `[name="${ fieldPrefix }state"]` );
				const selectEl = billingState.get();

				// Clear existing options
				selectEl.clearOptions?.();

				// Add new options
				Object.entries( response ).forEach( ( [ value, label ] ) => {
					const option = document.createElement( 'option' );
					option.value = value;
					option.textContent = label;
					selectEl.appendChild( option );
				} );
			} else {
				// Convert to <input type="text"> if needed
				if ( currentField.tagName !== 'INPUT' ) {
					const input = document.createElement( 'input' );
					input.type = 'text';
					input.name = fieldPrefix + 'state';
					input.className = currentField.className;
					currentField.replaceWith( input );
				}

				billingState = $form.find( `[name="${ fieldPrefix }state"]` );
			}
		} );
	} );
};

export const StoreEngineFormAddress = () => {
	// Auto-initialize for common prefixes if their fields exist
	[ '', 'billing_', 'shipping_' ].forEach( ( prefix ) => {
		if ( f( `[name="${ prefix }country"]` ).elements.length > 0 ) {
			AddressFormGroupEventHandler( prefix );
		}
	} );
};

export const StoreEngineLoopPriceDropdown = () => {
	const dropdowns = document.querySelectorAll( '[data-dropdown]' );

	dropdowns.forEach( ( dropdown ) => {
		const toggle = dropdown.querySelector( '[data-dropdown-toggle]' );
		const hiddenInput = dropdown.querySelector( 'input[type="hidden"]' );
		const options = dropdown.querySelectorAll(
			'.storeengine-product__multi-price'
		);

		function updateSelected( option ) {
			const label = option.querySelector( 'label' );
			const input = option.querySelector( 'input[type="radio"]' );

			if ( ! label || ! input ) {
				return;
			}

			toggle.innerHTML = label.innerHTML;
			input.checked = true;
			hiddenInput.value = input.value;
		}

		// Set initial selected (first checked)
		const firstChecked = dropdown.querySelector(
			'input[type="radio"]:checked'
		);

		if ( firstChecked ) {
			updateSelected(
				firstChecked.closest( '.storeengine-product__multi-price' )
			);
		}

		// Toggle open/close
		if ( toggle ) {
			toggle.addEventListener( 'click', ( e ) => {
				e.stopPropagation(); // prevent document click
				dropdowns.forEach( ( d ) => d.classList.remove( 'open' ) ); // close others
				dropdown.classList.toggle( 'open' );
			} );
		}

		// On option select
		options.forEach( ( option ) => {
			option.addEventListener(
				'click',
				debounce( function ( event ) {
					// Without debounce this fires twice and doesn't trigger the radio change event automatically.
					// Subscription buy-now toggle depends on the radio change event.
					event.stopPropagation(); // prevent outside close
					updateSelected( option );
					dropdown.classList.remove( 'open' );
				}, 100 )
			);
		} );
	} );

	// Click outside closes all
	document.addEventListener( 'click', () => {
		document
			.querySelectorAll( '[data-dropdown]' )
			.forEach( ( d ) => d.classList.remove( 'open' ) );
	} );
};

export const HandleNoticeAlerts = () => {
	const doc = f( document );
	f( '.storeengine-notice.is-dismissible .storeengine-notice--close' );
	doc.on(
		'click',
		'.storeengine-notice.is-dismissible .storeengine-notice--close',
		function ( e ) {
			e.preventDefault();
			const notice = f( e.target ).closest( '.storeengine-notice' );
			notice.remove();
			//doc.trigger( 'notice-dismissed', {notice: notice.attr( 'id' )} );
		}
	);
};

export const ConvertTimestamps = () => {
	const elems = f( 'time:not(.moment-init),.moment:not(.moment-init)' );

	if ( ! elems.length ) {
		return;
	}

	const defaultFormat = _x(
		'DD MMM YYYY, hh:mm A',
		'JS default moment output date format',
		'storeengine'
	);

	elems.each( ( _, elem ) => {
		elem.classList.add( 'moment-init' );
		const source =
			elem.dateTime || elem.dataset.dateTime || elem.dataset.datetime;
		const localDateTime = moment.utc( source ).local();
		elem.dateTime = localDateTime.toISOString();
		elem.innerHTML = localDateTime.format(
			elem.dataset.format || defaultFormat
		);
	} );
};

// eslint-disable-next-line
function positionDropdownBottomStart( controlEl, targetEl ) {
	const toggleRect = controlEl.getBoundingClientRect();
	const parentRect = controlEl.offsetParent.getBoundingClientRect();

	const top = toggleRect.bottom - parentRect.top;
	const left = toggleRect.left - parentRect.left;

	targetEl.style.position = 'absolute';
	targetEl.style.top = '0px';
	targetEl.style.left = '0px';
	targetEl.style.transform = `translate3d(${ left }px, ${ top }px, 0)`;
	targetEl.style.willChange = 'transform';
}

function positionDropdownBottomEnd( controlEl, targetEl ) {
	const parentRect = controlEl.offsetParent.getBoundingClientRect();
	const triggerRect = controlEl.getBoundingClientRect();

	const offsetLeft =
		triggerRect.right - parentRect.left - targetEl.offsetWidth;
	const offsetTop = triggerRect.bottom - parentRect.top;

	targetEl.style.position = 'absolute';
	targetEl.style.top = '0px';
	targetEl.style.left = '0px';
	targetEl.style.willChange = 'transform';
	targetEl.style.transform = `translate3d(${ offsetLeft }px, ${ offsetTop }px, 0px)`;
}

export const DropdownToggleMenu = () => {
	const currentActiveDropdown = {
		toggleEl: null,
		menu: null,
		parent: null,
		/**
		 * @param {HTMLElement} toggle
		 */
		init( toggle ) {
			const parent = f( toggle ).closest( '.storeengine-dropdown' );
			this.toggleEl = toggle;
			this.menu = parent.find( '.storeengine-dropdown--menu' ).get( 0 );
			this.parent = parent.get( 0 );
			return this;
		},
		isActive() {
			return this.menu && this.menu.classList.contains( 'show' );
		},
		show() {
			if ( this.menu ) {
				this.menu.classList.add( 'show' );
				this.parent.classList.add( 'show' );
				this.toggleEl.ariaExpanded = true;
				positionDropdownBottomEnd( this.toggleEl, this.menu );
			}
		},
		hide( e ) {
			if ( this.isActive() ) {
				if ( e && e.target ) {
					const shouldDestroy =
						! this.toggleEl.contains( e.target ) &&
						! this.menu.contains( e.target );
					if ( shouldDestroy ) {
						this.destroy();
					}
					return;
				}

				this.destroy();
			}
		},
		toggle() {
			if ( this.isActive() ) {
				this.hide();
			} else {
				this.show();
			}
		},
		update() {
			if ( this.isActive() ) {
				positionDropdownBottomEnd( this.toggleEl, this.menu );
			}
		},
		destroy() {
			if ( this.menu ) {
				this.menu.classList.remove( 'show' );
				this.parent.classList.remove( 'show' );
				this.toggleEl.ariaExpanded = false;
			}
			this.toggleEl = null;
			this.menu = null;
			this.parent = null;
		},
	};

	f( document ).on( 'click', '.storeengine-dropdown--toggle', function ( e ) {
		e.preventDefault();
		currentActiveDropdown.init( this );
		if ( ! currentActiveDropdown.isActive() ) {
			currentActiveDropdown.show();
		} else {
			currentActiveDropdown.hide();
		}
	} );

	const updateDropdown = () =>
		currentActiveDropdown.update.bind( currentActiveDropdown );

	window.addEventListener( 'scroll', updateDropdown, true ); // `true` catches nested scroll containers too
	window.addEventListener( 'resize', updateDropdown );
	document.addEventListener(
		'click',
		currentActiveDropdown.hide.bind( currentActiveDropdown )
	);
};

export const UserConfirmAction = () => {
	f( document ).on( 'click', '[data-confirm-action]', function ( e ) {
		const { confirmAction = '' } = this.dataset;
		if ( confirmAction ) {
			// eslint-disable-next-line no-alert
			if ( ! window.confirm( confirmAction ) ) {
				e.preventDefault();
				return false;
			}
		}

		return true;
	} );
};

export const handleReferralCopyButton = () => {
	f( document ).on(
		'click',
		'.storeengine-btn--referral-url',
		function ( e ) {
			e.preventDefault();

			const input = f( '#storeengine-input--referral-url' );
			if ( ! input.length ) {
				return;
			}
			const link = input.val();
			copyToClipboard( link );

			notification(
				__( 'Referral URL copied to clipboard!', 'storeengine' ),
				'success'
			);
		}
	);
};

export const maskedKeyPreview = () => {
	f( document ).on(
		'click',
		'.masked-key-preview .toggle-key-mask',
		function ( e ) {
			e.preventDefault();
			const self = f( this );
			const icon = self.find( '.storeengine-icon' );
			const parent = self.closest( '.masked-key-preview' );
			const masked = parent.find( '.preview-masked' );
			const unmasked = parent.find( '.preview-unmasked' );
			const name = self.data( 'key-name' );

			if ( ! self.data( 'toggled' ) ) {
				icon.removeClass( 'storeengine-icon--eye-alt' );
				icon.addClass( 'storeengine-icon--eye' );
				masked.css( 'display', 'none' );
				unmasked.css( 'display', '' );
				self.data( 'toggled', true );
				if ( name ) {
					self.attr(
						'aria-label',
						// translators: %s Masked key name.
						sprintf( __( 'Hide %s', 'storeengine' ), name )
					);
				} else {
					self.attr( 'aria-label', __( 'Hide key', 'storeengine' ) );
				}
				return;
			}

			self.data( 'toggled', false );
			icon.removeClass( 'storeengine-icon--eye' );
			icon.addClass( 'storeengine-icon--eye-alt' );
			masked.css( 'display', '' );
			unmasked.css( 'display', 'none' );
			if ( name ) {
				self.attr(
					'aria-label',
					// translators: %s Masked key name.
					sprintf( __( 'Show %s', 'storeengine' ), name )
				);
			} else {
				self.attr( 'aria-label', __( 'Show key', 'storeengine' ) );
			}
		}
	);
};

export const handleCopyContentButton = () => {
	f( document ).on( 'click', '.copy-to-clipboard', function ( e ) {
		e.preventDefault();
		const self = f( this );
		const content = self.data( 'content' );
		if ( ! content ) {
			return;
		}

		copyToClipboard( content );

		if ( typeof self.data( 'message' ) === 'string' ) {
			notification( self.data( 'message' ), 'success' );
			return;
		}

		if ( typeof self.data( 'content-name' ) === 'string' ) {
			notification(
				sprintf(
					// translators: %s content label.
					__( '%s copied to clipboard!', 'storeengine' ),
					self.data( 'content-name' )
				),
				'success'
			);
			return;
		}

		notification(
			__( 'Content copied to clipboard!', 'storeengine' ),
			'success'
		);
	} );
};
