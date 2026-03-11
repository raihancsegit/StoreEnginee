/******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ "./assets/scss/frontend.scss":
/*!***********************************!*\
  !*** ./assets/scss/frontend.scss ***!
  \***********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ }),

/***/ "./dev_storeengine/components/Currency/index.js":
/*!******************************************************!*\
  !*** ./dev_storeengine/components/Currency/index.js ***!
  \******************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _Utils_helper__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @Utils/helper */ "./dev_storeengine/utils/helper.js");
/* harmony import */ var _Utils_currency_symbols__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @Utils/currency-symbols */ "./dev_storeengine/utils/currency-symbols.js");
/* harmony import */ var _wordpress_html_entities__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @wordpress/html-entities */ "@wordpress/html-entities");
/* harmony import */ var _wordpress_html_entities__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_wordpress_html_entities__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _wordpress_hooks__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @wordpress/hooks */ "@wordpress/hooks");
/* harmony import */ var _wordpress_hooks__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_wordpress_hooks__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! react/jsx-runtime */ "react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__);







const vat_countries = ['AT', 'BE', 'BG', 'CY', 'CZ', 'DE', 'DK', 'EE', 'ES', 'FI', 'FR', 'GR', 'HR', 'HU', 'IE', 'IT', 'LT', 'LU', 'LV', 'MT', 'NL', 'PL', 'PT', 'RO', 'SE', 'SI', 'SK', 'AE', 'AL', 'AR', 'AZ', 'BB', 'BH', 'BO', 'BS', 'BY', 'CL', 'CO', 'EC', 'EG', 'ET', 'FJ', 'GB', 'GH', 'GM', 'GT', 'IL', 'IM', 'IN', 'IR', 'KN', 'KR', 'KZ', 'LK', 'MC', 'MD', 'ME', 'MK', 'MN', 'MU', 'MX', 'NA', 'NG', 'NO', 'NP', 'PS', 'PY', 'RS', 'RU', 'RW', 'SA', 'SV', 'TH', 'TR', 'UA', 'UY', 'UZ', 'VE', 'VN', 'ZA'];
const getCurrencyOptions = () => {
  return {
    currency: window.StoreEngineGlobal?.currency_options?.currency || 'USD',
    position: window.StoreEngineGlobal?.currency_options?.currency_position || 'left',
    thousand_separator: window.StoreEngineGlobal?.currency_options?.currency_thousand_separator || ',',
    decimal_separator: window.StoreEngineGlobal?.currency_options?.currency_decimal_separator || '.',
    decimals: window.StoreEngineGlobal?.currency_options?.currency_decimal_limit || 2
  };
};
const inc_tax_or_vat = cc => vat_countries.includes(cc || window.StoreEngineGlobal?.store_country) ? (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('(incl. VAT)', 'storeengine') : (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('(incl. tax)', 'storeengine');
const trimZeros = (price, decimal_separator = '.') => {
  if (price == null) {
    return '';
  }
  const escapedSeparator = decimal_separator.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(escapedSeparator + '0+$');
  return String(price).replace(regex, '');
};

/**
 * Price component.
 *
 * @param {string|number}          value
 * @param {CurrencyArgs|undefined} args
 * @return {React.JSX.Element|string}
 */
function Price({
  value,
  args
}) {
  args = args || {};
  args = (0,_wordpress_hooks__WEBPACK_IMPORTED_MODULE_5__.applyFilters)('storeengine.price.args', {
    ex_tax_label: false,
    country: null,
    in_span: true,
    aria_hidden: false,
    ...getCurrencyOptions(),
    price_format: (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_2__.get_currency_format)(),
    ...args
  });
  let _price = value;
  const original_price = _price;
  _price = parseFloat(_price);
  if (!isFinite(_price)) {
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
  _price = (0,_wordpress_hooks__WEBPACK_IMPORTED_MODULE_5__.applyFilters)('storeengine.price.raw', negative ? _price * -1 : _price, original_price);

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
  _price = (0,_wordpress_hooks__WEBPACK_IMPORTED_MODULE_5__.applyFilters)('storeengine.price.formatted', (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_2__.number_format)(_price, args.decimals, args.decimal_separator, args.thousand_separator), _price, args.decimals, args.decimal_separator, args.thousand_separator, original_price);
  if ((0,_wordpress_hooks__WEBPACK_IMPORTED_MODULE_5__.applyFilters)('storeengine.price.trim_zeros', false) && args.decimals > 0) {
    _price = trimZeros(_price, args.decimal_separator);
  }
  let formatted_price, _return;
  if (args.in_span) {
    formatted_price = ('' + (negative ? '-' : '') + (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.sprintf)(args.price_format, '<span class="storeengine-price--currency-symbol currency-symbol">' + (0,_wordpress_html_entities__WEBPACK_IMPORTED_MODULE_4__.decodeEntities)(_Utils_currency_symbols__WEBPACK_IMPORTED_MODULE_3__["default"][args.currency]) + '</span>', _price)).trim();
    const attrs = {};
    if (args.aria_hidden) {
      attrs['aria-hidden'] = true;
    }
    _return = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("span", {
      className: "storeengine-price amount",
      ...attrs,
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("bdi", {
        dangerouslySetInnerHTML: {
          __html: formatted_price
        }
      })
    });
  } else {
    formatted_price = ('' + (negative ? '-' : '') + (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.sprintf)(args.price_format, (0,_wordpress_html_entities__WEBPACK_IMPORTED_MODULE_4__.decodeEntities)(_Utils_currency_symbols__WEBPACK_IMPORTED_MODULE_3__["default"][args.currency]), _price)).trim();
    _return = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.Fragment, {
      children: formatted_price
    });
  }
  if (args.ex_tax_label && (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_2__.getSeGlobal)('is_tax_enabled', false)) {
    _return = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.Fragment, {
      children: [_return, /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("small", {
        className: "storeengine-price-tax-label tax-label",
        children: inc_tax_or_vat(args.country)
      })]
    });
  }
  return (0,_wordpress_hooks__WEBPACK_IMPORTED_MODULE_5__.applyFilters)('storeengine.price', _return, _price, args, unformatted_price, original_price);
}
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (react__WEBPACK_IMPORTED_MODULE_0___default().memo(Price));

/***/ }),

/***/ "./dev_storeengine/frontend/OrderBumps.js":
/*!************************************************!*\
  !*** ./dev_storeengine/frontend/OrderBumps.js ***!
  \************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   OrderBumps: () => (/* binding */ OrderBumps),
/* harmony export */   makeRequest: () => (/* binding */ makeRequest)
/* harmony export */ });
/* harmony import */ var _Utils_helper__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @Utils/helper */ "./dev_storeengine/utils/helper.js");
/* harmony import */ var axios__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! axios */ "./node_modules/axios/lib/axios.js");
/* harmony import */ var axios__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! axios */ "./node_modules/axios/index.js");
/* harmony import */ var _wordpress_hooks__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @wordpress/hooks */ "@wordpress/hooks");
/* harmony import */ var _wordpress_hooks__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_wordpress_hooks__WEBPACK_IMPORTED_MODULE_3__);



const OrderBumps = () => {
  (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_0__.StoreEngineDQ)(document).on('change', '.storeengine-order-bumps-checkbox-input', async function (e) {
    const checked = e.target.checked;
    const id = e.target.value;
    if (checked) {
      /** @type{AddToCartResponse}response */
      const response = await makeRequest('add_order_bump', {
        id
      });
      await (0,_wordpress_hooks__WEBPACK_IMPORTED_MODULE_3__.doActionAsync)('storeengine.added_to_cart', response, {
        id
      }, 'add-order-bump');
    } else {
      await makeRequest('remove_order_bump', {
        id
      });
    }
    (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_0__.StoreEngineDQ)(window).trigger('storeengine_cart_updated');
  });
};

/**
 * Send a post-request to WP ajax endpoint action.
 * throw if success false, enhancing error handling.
 *
 * @param {string} action  Ajax Action name.
 * @param {Object} payload Payload data
 * @return {Promise<any>}
 * @throws {Error|AxiosError}
 */
const makeRequest = async (action, payload = {}) => {
  payload.action = `se-pro-order-bumps/${action}`;
  if (!payload.security) {
    payload.security = _Utils_helper__WEBPACK_IMPORTED_MODULE_0__.storeengine_nonce;
  }
  const response = await axios__WEBPACK_IMPORTED_MODULE_1__["default"].post(_Utils_helper__WEBPACK_IMPORTED_MODULE_0__.ajaxurl, (0,axios__WEBPACK_IMPORTED_MODULE_2__.toFormData)(payload));
  const {
    data: {
      success,
      data
    }
  } = response;
  if (!success) {
    (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_0__.processAjaxError)(data, response);
  }
  return data;
};

/***/ }),

/***/ "./dev_storeengine/frontend/PaddleApi.js":
/*!***********************************************!*\
  !*** ./dev_storeengine/frontend/PaddleApi.js ***!
  \***********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ PaddleApi)
/* harmony export */ });
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__);


/**
 * Handles generic connections to the server and Razorpay.
 */
class PaddleApi {
  /**
   * Prepares the API.
   *
   * @param {Function} request A function to use for AJAX requests.
   */
  constructor(request) {
    this.request = request;
  }
  #getFriendlyErrorMessage(error) {
    // @TODO move these to makeRequest2 error handler.
    // error is a jqXHR and statusText is one of "timeout", "error", "abort", and "parsererror".
    switch (error.statusText) {
      case 'timeout':
        return (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('A timeout occurred while connecting to the server. Please try again.', 'storeengine');
      case 'abort':
        return (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('The connection to the server was aborted. Please try again.', 'storeengine');
      case 'error':
      default:
        return (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('An error occurred while connecting to the server. Please try again.', 'storeengine');
    }
  }
  #handle_error_response(error) {
    if (error.message) {
      throw error;
    } else {
      // Covers the case of error on the Ajax request.
      throw new Error(this.#getFriendlyErrorMessage(error.statusText));
    }
  }

  /**
   * Get paddle transaction id from the paddle server.
   *
   * @param  data
   * @return {Promise} The final promise for the request to the server.
   */
  getTransactionId(data = {}) {
    return this.request('get_transaction_id', data).catch(this.#handle_error_response);
  }
  saveCheckoutId(data) {
    return this.request('save_checkout_id', data).catch(this.#handle_error_response);
  }
}

/***/ }),

/***/ "./dev_storeengine/frontend/RazorpayApi.js":
/*!*************************************************!*\
  !*** ./dev_storeengine/frontend/RazorpayApi.js ***!
  \*************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ RazorpayAPI)
/* harmony export */ });
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__);
/* global Stripe */


/**
 * Handles generic connections to the server and Razorpay.
 */
class RazorpayAPI {
  /**
   * Prepares the API.
   *
   * @param {Function} request A function to use for AJAX requests.
   */
  constructor(request) {
    this.request = request;
  }
  #getFriendlyErrorMessage(error) {
    // @TODO move these to makeRequest2 error handler.
    // error is a jqXHR and statusText is one of "timeout", "error", "abort", and "parsererror".
    switch (error.statusText) {
      case 'timeout':
        return (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('A timeout occurred while connecting to the server. Please try again.', 'storeengine');
      case 'abort':
        return (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('The connection to the server was aborted. Please try again.', 'storeengine');
      case 'error':
      default:
        return (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('An error occurred while connecting to the server. Please try again.', 'storeengine');
    }
  }
  #handle_error_response(error) {
    if (error.message) {
      throw error;
    } else {
      // Covers the case of error on the Ajax request.
      throw new Error(this.#getFriendlyErrorMessage(error.statusText));
    }
  }

  /**
   * Save razorpay payment id, order_id on server.
   *
   * @param {Object} data Payment data.
   *
   * @return {Promise} The final promise for the request to the server.
   */
  savePaymentId(data) {
    return this.request('save_payment_id', data).catch(this.#handle_error_response);
  }
}

/***/ }),

/***/ "./dev_storeengine/frontend/SingleProductToggle.js":
/*!*********************************************************!*\
  !*** ./dev_storeengine/frontend/SingleProductToggle.js ***!
  \*********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* export default binding */ __WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _Utils_helper__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @Utils/helper */ "./dev_storeengine/utils/helper.js");

/* harmony default export */ function __WEBPACK_DEFAULT_EXPORT__() {
  const priceSelector = '.storeengine-single-product-price';
  const planWrapper = '.storeengine-installment-plan-wrapper';
  const planDetails = '.storeengine-installment-plan-details';
  const planHeader = '.storeengine-installment-plan-header';
  const headerIcon = planHeader + ' .storeengine-icon';
  const installmentPlanDetails = {
    init() {
      const plans = (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_0__.StoreEngineDQ)(planWrapper + ' ' + planDetails);
      if (!plans.length) {
        return false;
      }
      plans.css({
        overflow: 'hidden',
        transition: 'max-height 0.35s ease',
        maxHeight: 0
      });
      return true;
    },
    /**
     *
     * @param {StoreEngineDQ} el
     */
    isOpen(el) {
      return el.closest(priceSelector).find(planWrapper).hasClass('is-open');
    },
    /**
     *
     * @param {StoreEngineDQ} el
     */
    open(el) {
      const wrapper = el.closest(priceSelector).find(planWrapper);
      const details = wrapper.find(planDetails);
      wrapper.addClass('is-open');
      details.css({
        maxHeight: details.get(0).scrollHeight + 'px'
      });
      wrapper.find(headerIcon).css({
        transform: 'rotate(180deg)'
      });
    },
    /**
     *
     * @param {StoreEngineDQ} el
     */
    close(el) {
      const wrapper = el.closest(priceSelector).find(planWrapper);
      const details = wrapper.find(planDetails);
      wrapper.removeClass('is-open');
      details.css({
        maxHeight: '0px'
      });
      wrapper.find(headerIcon).css({
        transform: 'rotate(0deg)'
      });
    },
    /**
     *
     * @param {StoreEngineDQ} el
     */
    closeOthers(el) {
      el.closest(priceSelector).siblings().each(function () {
        installmentPlanDetails.close((0,_Utils_helper__WEBPACK_IMPORTED_MODULE_0__.StoreEngineDQ)(this));
      });
    }
  };
  (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_0__.StoreEngineDQ)(document).on('click', '.storeengine-installment-future-payments', function (e) {
    e.preventDefault();
    const self = (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_0__.StoreEngineDQ)(this);
    const parent = self.closest('table');
    const payments = parent.find('.order-installment-remaining--installments');
    if (parent.hasClass('is-open')) {
      parent.removeClass('is-open');
      payments.css({
        maxHeight: 0
      });
      self.find('.storeengine-icon').css({
        transform: 'rotate(0deg)'
      });
    } else {
      payments.css({
        maxHeight: payments.get(0).scrollHeight + 'px'
      });
      parent.addClass('is-open');
      self.find('.storeengine-icon').css({
        transform: 'rotate(180deg)'
      });
    }
  });
  if (!installmentPlanDetails.init()) {
    return;
  }
  (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_0__.StoreEngineDQ)(document).on('click change', priceSelector + ' input[name="price_id"]', function () {
    // On price select close all other open installment-plan-details.
    installmentPlanDetails.closeOthers((0,_Utils_helper__WEBPACK_IMPORTED_MODULE_0__.StoreEngineDQ)(this));
  });
  (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_0__.StoreEngineDQ)(document).on('click', planHeader, function (event) {
    event.preventDefault();
    const self = (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_0__.StoreEngineDQ)(this);
    if (installmentPlanDetails.isOpen(self)) {
      installmentPlanDetails.close(self);
      return;
    }
    installmentPlanDetails.closeOthers(self);
    installmentPlanDetails.open(self);
  });
}

/***/ }),

/***/ "./dev_storeengine/frontend/SingleProductVariation.js":
/*!************************************************************!*\
  !*** ./dev_storeengine/frontend/SingleProductVariation.js ***!
  \************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* export default binding */ __WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _Utils_helper__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @Utils/helper */ "./dev_storeengine/utils/helper.js");
/*global StoreEngineProductVariations */


/* harmony default export */ function __WEBPACK_DEFAULT_EXPORT__() {
  (function ($) {
    const variationElement = $('.storeengine-single-product-variations');
    if (!variationElement.length) {
      return;
    }
    const {
      taxonomies: allTaxonomies,
      variations: allVariations,
      pricing: allPricing
    } = window?.StoreEngineProductVariations;
    function resetVariation() {
      $('#storeengine_product_variation_id').val('');
      allTaxonomies.forEach(taxonomy => {
        $(`input[name="${taxonomy}"]`).prop('checked', false);
      });
    }

    // update price
    function updatePrice() {
      const selectedPriceId = 1 === Object.values(allPricing).length ? $('input[name="price_id"]').val() : $('input[name="price_id"]:checked').val();
      const selectedVariationId = parseInt($('#storeengine_product_variation_id').val());
      if (selectedPriceId && selectedVariationId > 0) {
        const variation = allVariations.find(v => v.id === selectedVariationId);
        const basePrice = allPricing[selectedPriceId] || 0;
        const variationPrice = variation ? variation.price : 0;
        $('#storeengine-price-placeholder').html((0,_Utils_helper__WEBPACK_IMPORTED_MODULE_0__.renderCurrencyWithPrice)(basePrice + variationPrice));
      }
    }

    // Handle Price Selection Change
    $('input[name="price_id"]').on('change', function () {
      const selectedPriceId = $(this).val();
      resetVariation();

      // Select variations based on pricing_id
      const matched = allVariations.find(v => v.pricing_id === selectedPriceId);
      if (matched) {
        // Select variation if pricing_id matches
        $('#storeengine_product_variation_id').val(matched.id);
        // Select related taxonomies based on the variation attributes
        for (const taxonomy of allTaxonomies) {
          const value = matched.attributes[taxonomy];
          $(`input[name="${taxonomy}"][value="${value}"]`).prop('checked', true);
        }
      }

      // Update price based on selected price and variation
      updatePrice();
    });

    // Variation Selection
    $('.storeengine-single-product-variation-item__radio').on('change', function () {
      const selectedValues = {};
      let filteredVariations = allVariations;

      // Get selected values for each taxonomy
      allTaxonomies.forEach(taxonomy => {
        const value = $(`input[name="${taxonomy}"]:checked`).val();
        if (value !== undefined) {
          selectedValues[taxonomy] = value;
        }
      });

      // Reset dependent selections if the first taxonomy selection changes
      const isFirstSelectionChanged = $(this).attr('name') === allTaxonomies[0];
      if (isFirstSelectionChanged) {
        // Reset filtered variations after the first selection
        if (filteredVariations.length < allVariations.length) {
          filteredVariations = allVariations;
        }

        // Deselect all other taxonomies after the first one is selected
        allTaxonomies.slice(1).forEach(taxonomy => {
          $(`input[name="${taxonomy}"]`).prop('checked', false);
        });
      }

      // Filter variations based on selected values
      allTaxonomies.forEach((taxonomy, index) => {
        if (selectedValues[taxonomy]) {
          filteredVariations = filteredVariations.filter(variation => {
            return variation.attributes[taxonomy] === selectedValues[taxonomy];
          });
        }

        // If not the last taxonomy, update the next taxonomies based on filtered variations
        if (allTaxonomies.length) {
          const nextTaxonomy = allTaxonomies[index + 1];
          const availableOptions = new Set();

          // Collect the available options for the next taxonomy
          filteredVariations.forEach(variation => {
            availableOptions.add(variation.attributes[nextTaxonomy]);
          });

          // Update available options for the next taxonomy
          $(`input[name="${nextTaxonomy}"]`).each(function () {
            const value = $(this).val();
            if (availableOptions.has(value)) {
              $(this).parent().show();
            } else {
              $(this).parent().hide();
              $(this).prop('checked', false);
            }
          });
        }
      });

      // Automatically select the first available option for each taxonomy
      allTaxonomies.forEach((taxonomy, index) => {
        const firstAvailableValue = filteredVariations[0]?.attributes[taxonomy];
        if (firstAvailableValue) {
          $(`input[name="${taxonomy}"][value="${firstAvailableValue}"]`).prop('checked', true);
        }
      });

      // Find the matching variation based on selected values
      const matched = filteredVariations.find(v => Object.keys(selectedValues).every(key => v.attributes[key] === selectedValues[key]));

      // Ensure a valid variation is selected
      if (matched) {
        $('#storeengine_product_variation_id').val(matched.id);
      } else {
        // Reset invalid selections
        allTaxonomies.slice(1).forEach(taxonomy => {
          $(`input[name="${taxonomy}"]`).prop('checked', false).parent().show();
        });
      }
      updatePrice();
    });

    // Select default if there's any default variation
    const defaultMaterial = $('input[name="se_pa_material"]:checked').val();
    if (defaultMaterial) {
      $('.storeengine-single-product-variation-item__radio[name="se_pa_material"]').trigger('change');
    }
    updatePrice();
  })(jQuery);
}

/***/ }),

/***/ "./dev_storeengine/frontend/StoreEngineStripeApi.js":
/*!**********************************************************!*\
  !*** ./dev_storeengine/frontend/StoreEngineStripeApi.js ***!
  \**********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ StoreEngineStripeAPI)
/* harmony export */ });
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__);
/* global Stripe */

//import {renderErrorNotification} from '@Utils/helper';
// import apiFetch from '@wordpress/api-fetch';
// import {applyFilters} from '@wordpress/hooks';

/**
 * Handles generic connections to the server and Stripe.
 */
class StoreEngineStripeAPI {
  /**
   * Prepares the API.
   *
   * @param {Object}   options Options for the initialization.
   * @param {Function} request A function to use for AJAX requests.
   */
  constructor(options, request) {
    this.stripe = null;
    this.options = options;
    this.request = request;
  }

  /**
   * Construct WC AJAX endpoint URL.
   *
   * @param {string} endpoint Request endpoint URL.
   * @return {string} URL with interpolated endpoint.
   */
  getAjaxUrl(endpoint) {
    return endpoint;
  }
  #getFriendlyErrorMessage(error) {
    // @TODO move these to makeRequest2 error handler.
    // error is a jqXHR and statusText is one of "timeout", "error", "abort", and "parsererror".
    switch (error.statusText) {
      case 'timeout':
        return (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('A timeout occurred while connecting to the server. Please try again.', 'storeengine');
      case 'abort':
        return (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('The connection to the server was aborted. Please try again.', 'storeengine');
      case 'error':
      default:
        return (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('An error occurred while connecting to the server. Please try again.', 'storeengine');
    }
  }
  #handle_error_response(error) {
    if (error.message) {
      throw error;
    } else {
      // Covers the case of error on the Ajax request.
      throw new Error(this.#getFriendlyErrorMessage(error.statusText));
    }
  }

  /**
   * Generates a new instance of Stripe.
   *
   * @return {Object} The Stripe Object.
   */
  getStripe() {
    const {
      key,
      locale
    } = this.options;
    if (!this.stripe) {
      this.stripe = this.createStripe(key, locale);
    }
    return this.stripe;
  }
  createStripe(key, locale, betas = []) {
    const options = {
      locale
      //apiVersion: this.options.apiVersion,
    };
    if (betas.length) {
      options.betas = betas;
    }
    return new Stripe(key, options);
  }

  /**
   * Load Stripe for payment request button.
   *
   * @return {Promise} Promise with the Stripe object or an error.
   */
  loadStripe() {
    return new Promise(resolve => {
      try {
        resolve(this.getStripe());
      } catch (error) {
        // In order to avoid showing console error publicly to users,
        // we resolve instead of rejecting when there is an error.
        resolve({
          error
        });
      }
    });
  }

  /**
   * Creates a setup intent without confirming it.
   *
   * @param {string} paymentMethodType The type of payment method.
   *
   * @return {Promise} The final promise for the request to the server.
   */
  initSetupIntent(paymentMethodType) {
    return this.request('init_setup_intent', {
      payment_method_type: paymentMethodType
    }).catch(this.#handle_error_response);
  }

  /**
   * Creates an intent based on a payment method.
   *
   * @param {number|null} orderId           The id of the order if creating the intent on Order Pay page.
   * @param {string|null} paymentMethodType The type of payment method.
   *
   * @return {Promise} The final promise for the request to the server.
   */
  createPaymentIntent(orderId = null, paymentMethodType = null) {
    return this.request('create-payment-intent', {
      stripe_order_id: orderId,
      payment_method_type: paymentMethodType
    }).catch(this.#handle_error_response);
  }

  /**
   * Creates and confirms a setup intent.
   *
   * @param {Object} paymentMethod  Payment method data.
   * @param {Object} additionalData Additional data to send with the request.
   *
   * @return {Promise} Promise containing the setup intent.
   */
  setupIntent(paymentMethod, additionalData = {}) {
    const payload = {
      ...additionalData,
      'payment-method': paymentMethod.id,
      'payment-type': paymentMethod.type
    };
    return this.request('create_and_confirm_setup_intent', payload).then(response => {
      if (response.status === 'succeeded') {
        // No need for further authentication.
        return response;
      }
      if (response.status === 'requires_action' && response.next_action.type === 'redirect_to_url') {
        window.location.href = response.next_action.redirect_to_url.url;
        return response.next_action.type;
      }

      // Card Payments.
      return this.getStripe().confirmSetup({
        clientSecret: response.client_secret,
        redirect: 'if_required'
      }).then(confirmedSetupIntent => {
        const {
          setupIntent,
          error
        } = confirmedSetupIntent;
        if (error) {
          throw error;
        }
        return setupIntent;
      });
    }).catch(this.#handle_error_response);
  }

  /**
   * Updates a payment intent with data from order: customer, level3 data and and maybe sets the payment for future use.
   *
   * @param {string} intentId               The id of the payment intent.
   * @param {number} orderId                The id of the order.
   * @param {string} savePaymentMethod      'yes' if saving.
   * @param {string} selectedUPEPaymentType The name of the selected UPE payment type or empty string.
   *
   * @return {Promise} The final promise for the request to the server.
   */
  updateIntent(intentId, orderId, savePaymentMethod, selectedUPEPaymentType) {
    // Don't update setup intents.
    if (intentId.includes('seti_')) {
      return;
    }
    return this.request('update_payment_intent', {
      stripe_order_id: orderId,
      payment_intent_id: intentId,
      save_payment_method: savePaymentMethod,
      selected_payment_type: selectedUPEPaymentType
    }).then(response => {
      if (response.result === 'failure') {
        throw new Error(response.messages);
      }
      return response;
    }).catch(this.#handle_error_response);
  }

  /**
   * Extracts the details about a payment intent from the redirect URL,
   * and displays the intent confirmation modal (if needed).
   *
   * @param {string} redirectUrl         The redirect URL, returned from the server.
   * @param {string} paymentMethodToSave The ID of a Payment Method if it should be saved (optional).
   * @return {Object|true} An object containing the redirect URL on success and a flag indicating
   *   if the page is the Pay for order page, or `true` if no confirmation is needed.
   */
  confirmIntent(redirectUrl, paymentMethodToSave) {
    throw new Error('Not implemented!');
    // removed by dead control flow

    // removed by dead control flow

    // removed by dead control flow

    // removed by dead control flow

    // removed by dead control flow

    // removed by dead control flow

    // removed by dead control flow


    // If we're on the Pay for Order page, get the order ID
    // directly from the server data instead of relying on the hash.
    // removed by dead control flow


    // After processing the intent, trigger the appropriate AJAX action.
    // removed by dead control flow

    // removed by dead control flow

    // removed by dead control flow


    // ToDo: Switch to an async function once it works with webpack.
    // removed by dead control flow

    // removed by dead control flow

  }

  /**
   * Process checkout and update payment intent via AJAX.
   *
   * @param {string} paymentIntentId ID of payment intent to be updated.
   * @param {Object} fields          Checkout fields.
   * @return {Promise} Promise containing redirect URL for UPE element.
   */
  processCheckout(paymentIntentId, fields) {
    return this.request('checkout', {
      ...fields,
      wc_payment_intent_id: paymentIntentId
    }).then(response => {
      if (response.result === 'failure') {
        throw new Error(response.messages);
      }
      return response;
    }).catch(this.#handle_error_response);
  }

  /**
   * Updates order status, if there is an error while confirming intent.
   *
   * @param {string} intentId The id of the Payment/Setup Intent.
   * @param {number} orderId  The id of the WC_Order.
   */
  updateFailedOrder(intentId, orderId) {
    this.request('update_failed_order', {
      intent_id: intentId,
      order_id: orderId
    }).catch(() => {
      // If something goes wrong here,
      // we would still rather throw the Stripe error rather than this one.
    });
  }

  /**
   * Saves the Stripe Payment Elements appearance settings in a transient on server.
   *
   * @param {Object} appearance      The appearance settings.
   * @param {string} isBlockCheckout Whether the request is from the block checkout.
   *
   * @return {Promise} The final promise for the request to the server.
   */
  saveAppearance(appearance, isBlockCheckout = 'false') {
    return this.request('save_appearance', {
      appearance: JSON.stringify(appearance),
      is_block_checkout: isBlockCheckout,
      theme_name: this.options?.theme_name
    }).then(response => {
      return response.success;
    }).catch(this.#handle_error_response);
  }
}

/***/ }),

/***/ "./dev_storeengine/frontend/TokenizationForm.js":
/*!******************************************************!*\
  !*** ./dev_storeengine/frontend/TokenizationForm.js ***!
  \******************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var jquery__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! jquery */ "jquery");
/* harmony import */ var jquery__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(jquery__WEBPACK_IMPORTED_MODULE_0__);

const hidden = {
  visibility: 'hidden',
  opacity: '0',
  height: '0'
};
const visible = {
  visibility: '',
  opacity: '',
  height: ''
};

/**
 * WCTokenizationForm class.
 * @type {(target: JQuery) => void}
 */
const TokenizationForm = function ($target) {
  this.$target = $target;
  this.$formWrap = $target.closest('.storeengine-payment-box');

  // Params.
  this.params = {
    is_registration_required: false,
    is_logged_in: false,
    ...(StoreEngineGlobal?.tokenization_data || {})
  };

  // Bind functions to this.
  this.onDisplay = this.onDisplay.bind(this);
  this.hideForm = this.hideForm.bind(this);
  this.showForm = this.showForm.bind(this);
  this.showSaveNewCheckbox = this.showSaveNewCheckbox.bind(this);
  this.hideSaveNewCheckbox = this.hideSaveNewCheckbox.bind(this);

  // When a radio button is changed, make sure to show/hide our new CC info area.
  this.$target.on('click change', ':input.storeengine-saved-payment-methods-token-input', {
    tokenizationForm: this
  }, this.onTokenChange);

  // OR if create account is checked.
  jquery__WEBPACK_IMPORTED_MODULE_0___default()('input#createaccount').on('change', {
    tokenizationForm: this
  }, this.onCreateAccountChange);

  // First display.
  this.onDisplay();
};
TokenizationForm.prototype.onDisplay = function () {
  // Make sure a radio button is selected if there is no is_default for this payment method..
  if (0 === jquery__WEBPACK_IMPORTED_MODULE_0___default()(':input.storeengine-saved-payment-methods-token-input:checked', this.$target).length) {
    jquery__WEBPACK_IMPORTED_MODULE_0___default()(':input.storeengine-saved-payment-methods-token-input:last', this.$target).prop('checked', true);
  }

  // Don't show the "use new" radio button if we only have one method..
  if (0 === this.$target.data('count')) {
    jquery__WEBPACK_IMPORTED_MODULE_0___default()('.storeengine-saved-payment-methods-new', this.$target).remove();
  }

  // Hide "save card" if "Create Account" is not checked and registration is not forced.
  const createAccountElement = jquery__WEBPACK_IMPORTED_MODULE_0___default()('input#createaccount');
  const hasCreateAccountCheckbox = 0 < createAccountElement.length;
  const createAccount = hasCreateAccountCheckbox && createAccountElement.is(':checked');
  if (createAccount || this.params.is_logged_in || this.params.is_registration_required) {
    this.showSaveNewCheckbox();
  } else {
    this.hideSaveNewCheckbox();
  }

  // Trigger change event
  jquery__WEBPACK_IMPORTED_MODULE_0___default()(':input.storeengine-saved-payment-methods-token-input:checked', this.$target).trigger('change');
};
TokenizationForm.prototype.onTokenChange = function (event) {
  if ('new' === jquery__WEBPACK_IMPORTED_MODULE_0___default()(this).val()) {
    event.data.tokenizationForm.showForm();
    event.data.tokenizationForm.showSaveNewCheckbox();
  } else {
    event.data.tokenizationForm.hideForm();
    event.data.tokenizationForm.hideSaveNewCheckbox();
  }
};
TokenizationForm.prototype.onCreateAccountChange = function (event) {
  if (jquery__WEBPACK_IMPORTED_MODULE_0___default()(this).is(':checked')) {
    event.data.tokenizationForm.showSaveNewCheckbox();
  } else {
    event.data.tokenizationForm.hideSaveNewCheckbox();
  }
};
TokenizationForm.prototype.hideForm = function () {
  jquery__WEBPACK_IMPORTED_MODULE_0___default()('.storeengine-payment-form', this.$formWrap).removeClass('storeengine-mt-4').css(hidden);
};
TokenizationForm.prototype.showForm = function () {
  jquery__WEBPACK_IMPORTED_MODULE_0___default()('.storeengine-payment-form', this.$formWrap).addClass('storeengine-mt-4').css(visible);
};
TokenizationForm.prototype.hideSaveNewCheckbox = function () {
  jquery__WEBPACK_IMPORTED_MODULE_0___default()('.storeengine-save-new-payment-method--wrapper', this.$formWrap).css({
    display: 'none'
  });
};
TokenizationForm.prototype.showSaveNewCheckbox = function () {
  jquery__WEBPACK_IMPORTED_MODULE_0___default()('.storeengine-save-new-payment-method--wrapper', this.$formWrap).css({
    display: ''
  });
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (TokenizationForm);

/***/ }),

/***/ "./dev_storeengine/frontend/cart.js":
/*!******************************************!*\
  !*** ./dev_storeengine/frontend/cart.js ***!
  \******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   addToCartAjaxFormHandler: () => (/* binding */ addToCartAjaxFormHandler),
/* harmony export */   handleCartRefresh: () => (/* binding */ handleCartRefresh),
/* harmony export */   removeFromCartAjaxHandler: () => (/* binding */ removeFromCartAjaxHandler),
/* harmony export */   updateCartAjaxFormHandler: () => (/* binding */ updateCartAjaxFormHandler)
/* harmony export */ });
/* harmony import */ var _Utils_helper__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @Utils/helper */ "./dev_storeengine/utils/helper.js");
/* harmony import */ var _wordpress_hooks__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/hooks */ "@wordpress/hooks");
/* harmony import */ var _wordpress_hooks__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_hooks__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var just_debounce_it__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! just-debounce-it */ "./node_modules/just-debounce-it/index.mjs");
/**
 * Add to cart.
 */






/**
 * Add to cart.
 *
 * @param {string}           endpoint
 * @param {AddToCartRequest} payload
 * @return {Promise<AddToCartResponse>}
 */
const addToCart = async (endpoint, payload) => {
  return await (0,_wordpress_hooks__WEBPACK_IMPORTED_MODULE_1__.applyFiltersAsync)('storeengine.add_to_cart.response', await (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_0__.makeRequest2)(endpoint, payload), endpoint, payload);
};

/**
 * Remove item from cart.
 * @param {string} item_key
 * @return {Promise<RemoveFromCartResponse>}
 */
const removeCartItem = async item_key => {
  return await (0,_wordpress_hooks__WEBPACK_IMPORTED_MODULE_1__.applyFiltersAsync)('storeengine.remove_cart_item.response', await (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_0__.makeRequest2)('remove_cart_item', {
    item_key
  }), item_key);
};

/**
 * Update item quantity in cart.
 * @param {string} item_key
 * @param {number} quantity
 * @return {Promise<UpdateCartItemQtyResponse>}
 */
const updateCartItemQuantity = async (item_key, quantity) => {
  return await (0,_wordpress_hooks__WEBPACK_IMPORTED_MODULE_1__.applyFiltersAsync)('storeengine.update_cart_item_quantity.response', await (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_0__.makeRequest2)('update_cart_item_quantity', {
    item_key,
    quantity
  }), {
    item_key,
    quantity
  });
};
const addToCartAjaxFormHandler = () => {
  (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_0__.StoreEngineDQ)(document).on('click', '.storeengine-btn--add-to-cart,.storeengine-btn--direct-checkout', async function (event) {
    event.preventDefault();
    const formData = {};
    const btn = (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_0__.StoreEngineDQ)(event.target);
    const action = btn.attr('data-action');
    const form = btn.closest('form').get(0);
    const formElements = form.querySelectorAll('input, select, textarea');
    const priceEl = form.querySelector('[name="price_id"]:checked');
    formElements.forEach(formElement => {
      if (formElement.name) {
        formData[formElement.name] = formElement.value;
      }
    });
    if (priceEl) {
      formData.price_id = priceEl.value;
    }
    if (btn.hasClass('storeengine-btn--membership-add-to-cart') && _Utils_helper__WEBPACK_IMPORTED_MODULE_0__.hasOwnProperty.call(formData, 'academy_course_id')) {
      delete formData.academy_course_id;
    }
    let endpoint = 'add_to_cart';
    let payload = {
      ...formData
    };
    if ('buy_now' === action) {
      endpoint = 'direct_checkout';
      payload = {
        quantity: 1,
        ...formData
      };
    }
    try {
      await (0,_wordpress_hooks__WEBPACK_IMPORTED_MODULE_1__.doActionAsync)('storeengine.add_to_cart', endpoint, payload);
      endpoint = await (0,_wordpress_hooks__WEBPACK_IMPORTED_MODULE_1__.applyFiltersAsync)('storeengine.add_to_cart.endpoint', endpoint, payload, action);
      payload = await (0,_wordpress_hooks__WEBPACK_IMPORTED_MODULE_1__.applyFiltersAsync)('storeengine.add_to_cart.payload', payload, action);
      const response = await addToCart(endpoint, payload);
      await (0,_wordpress_hooks__WEBPACK_IMPORTED_MODULE_1__.doActionAsync)('storeengine.added_to_cart', response.item, payload, endpoint);

      // Back compat.
      (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_0__.StoreEngineDQ)(window).trigger('storeengine_cart_updated');

      // Update button text.
      if (response.item.quantity) {
        btn.text((0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.sprintf)(
        // translators: %d. Item quantity for a product in the cart.
        (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.__)('%d In Cart', 'storeengine'), response.item.quantity));
      }

      // Show message (if any).
      if (_Utils_helper__WEBPACK_IMPORTED_MODULE_0__.hasOwnProperty.call(response, 'message') && response.message) {
        (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_0__.notification)(response.message, 'success');
      }

      // Check if there's any redirect.
      const redirect_to = await (0,_wordpress_hooks__WEBPACK_IMPORTED_MODULE_1__.applyFiltersAsync)('storeengine.add_to_cart.redirect_to', (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_0__.parseRedirectResponse)(response), response, action);
      if (redirect_to) {
        // Wait a little before redirect.
        return (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_0__.handleRedirectResponse)(redirect_to, 800);
      }
    } catch (error) {
      (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_0__.renderErrorNotification)(error);
    }
  });
};
const updateCartAjaxFormHandler = () => {
  // Handle input changes with debounce
  const debounced = (0,just_debounce_it__WEBPACK_IMPORTED_MODULE_3__["default"])(async function (event) {
    event.preventDefault();
    const self = (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_0__.StoreEngineDQ)(this);
    const row = self.closest('.storeengine-cart-table__row');
    if (!row.data('cart_item_id')) {
      return;
    }
    try {
      const response = await updateCartItemQuantity(row.data('cart_item_id'), self.val());
      await (0,_wordpress_hooks__WEBPACK_IMPORTED_MODULE_1__.doActionAsync)('storeengine.updated_cart_item_quantity', response.item, row.data('cart_item_id'), self.val());

      // Back compat.
      (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_0__.StoreEngineDQ)(window).trigger('storeengine_cart_updated');
      (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_0__.notification)(response.message, 'success');
      const addToCartBtn = (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_0__.StoreEngineDQ)(`[name="price_id"][value="${response?.price_id}"]`).closest('form').find('.storeengine-btn--add-to-cart');
      if (addToCartBtn.length) {
        addToCartBtn.text((0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.sprintf)(
        // translators: %d. Item quantity for a product in the cart.
        (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.__)('%d in cart', 'storeengine'), response.item.quantity));
        return;
      }

      // @TODO: Update the item row only instead of full page reload
      await (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_0__.wait)(800);
      window.location.reload();
    } catch (e) {
      (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_0__.renderErrorNotification)(e);
    }
  }, 700);
  (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_0__.StoreEngineDQ)(document).on('change keyup blur', '.storeengine-cart-table__row .storeengine-quantity-input__input:not(:disabled):not(readonly)', debounced);
};
const removeFromCartAjaxHandler = () => {
  (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_0__.StoreEngineDQ)(document).on('click', '.storeengine-remove-cart-item', async function (e) {
    e.preventDefault();
    const self = (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_0__.StoreEngineDQ)(this);
    const item_key = self.data('item_key');
    if (!item_key ||
    // eslint-disable-next-line no-alert
    !window.confirm((0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.__)('Are you sure you want to remove this item?', 'storeengine'))) {
      return;
    }
    try {
      const response = await removeCartItem(item_key);
      await (0,_wordpress_hooks__WEBPACK_IMPORTED_MODULE_1__.doActionAsync)('storeengine.removed_from_cart', response.item, item_key);

      // Back compat.
      (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_0__.StoreEngineDQ)(window).trigger('storeengine_cart_updated');
      (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_0__.notification)(response.message, 'success');
      if (response.price_id) {
        const addToCartBtn = (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_0__.StoreEngineDQ)(`[name="price_id"][value="${response?.price_id}"]`).closest('form').find('.storeengine-btn--add-to-cart');
        if (addToCartBtn.length) {
          addToCartBtn.text(addToCartBtn.data('label') ? addToCartBtn.data('label') : (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.__)('Add to Cart', 'storeengine'));
          return;
        }
      }
      await (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_0__.wait)(800);
      window.location.reload();
    } catch (error) {
      (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_0__.renderErrorNotification)(error);
    }
  });
};
const handleCartRefresh = () => {
  (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_0__.StoreEngineDQ)(window).on('storeengine_cart_updated', async function () {
    const refreshResponse = await (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_0__.makeRequest2)('refresh_cart');
    if (refreshResponse) {
      Object.entries(refreshResponse).forEach(([className, content]) => (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_0__.StoreEngineDQ)('.' + className).html(content));
    }
  });
};

/***/ }),

/***/ "./dev_storeengine/frontend/checkout.js":
/*!**********************************************!*\
  !*** ./dev_storeengine/frontend/checkout.js ***!
  \**********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   checkoutAjaxFormHandler: () => (/* binding */ checkoutAjaxFormHandler),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__),
/* harmony export */   getCheckoutFormData: () => (/* binding */ getCheckoutFormData),
/* harmony export */   sameAsShippingAddress: () => (/* binding */ sameAsShippingAddress),
/* harmony export */   triggerPaymentMethodChanged: () => (/* binding */ triggerPaymentMethodChanged)
/* harmony export */ });
/* harmony import */ var just_debounce_it__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! just-debounce-it */ "./node_modules/just-debounce-it/index.mjs");
/* harmony import */ var _Utils_helper__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @Utils/helper */ "./dev_storeengine/utils/helper.js");
/* harmony import */ var _Frontend_stripe__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @Frontend/stripe */ "./dev_storeengine/frontend/stripe.js");
/* harmony import */ var _Frontend_paypal__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @Frontend/paypal */ "./dev_storeengine/frontend/paypal.js");
/* harmony import */ var _Frontend_TokenizationForm__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @Frontend/TokenizationForm */ "./dev_storeengine/frontend/TokenizationForm.js");
/* harmony import */ var _Frontend_razorpay__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @Frontend/razorpay */ "./dev_storeengine/frontend/razorpay.js");
/* harmony import */ var _Frontend_paddle__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @Frontend/paddle */ "./dev_storeengine/frontend/paddle.js");
/* harmony import */ var _Frontend_OrderBumps__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @Frontend/OrderBumps */ "./dev_storeengine/frontend/OrderBumps.js");
/* harmony import */ var _wordpress_hooks__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @wordpress/hooks */ "@wordpress/hooks");
/* harmony import */ var _wordpress_hooks__WEBPACK_IMPORTED_MODULE_8___default = /*#__PURE__*/__webpack_require__.n(_wordpress_hooks__WEBPACK_IMPORTED_MODULE_8__);
/* harmony import */ var jquery__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! jquery */ "jquery");
/* harmony import */ var jquery__WEBPACK_IMPORTED_MODULE_9___default = /*#__PURE__*/__webpack_require__.n(jquery__WEBPACK_IMPORTED_MODULE_9__);










const IS_ORDER_PAY = (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.getSeGlobal)('is_page.is_order_pay', false);
const MANUAL_PAYMENT_METHODS = ['bacs', 'check', 'cod'];
const CHECKOUT_ACTION = IS_ORDER_PAY ? 'pay_order' : 'place_order';

/**
 * Get checkout form data.
 *
 * @param {StoreEngineDQ} form
 * @return {Object} Form data object.
 */
const getCheckoutFormData = form => {
  return {
    ...(0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.getFormData)(form),
    shipping_method: (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.StoreEngineDQ)('input[name^="shipping_method"]:checked').val()
  };
};

/**
 * Handle checkout AJAX form interactions.
 *
 * @return {void}
 */
const checkoutAjaxFormHandler = () => {
  const form = (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.StoreEngineDQ)('.storeengine-ajax-checkout-form');
  if (!form.exists()) {
    return;
  }
  const elements = {
    form,
    formEl: form.get(),
    placeOrder: document.getElementById('storeengine_place_order')
  };

  /**
   * Update checkout data and refresh fragments.
   */
  const updateCheckoutData = async () => {
    if (IS_ORDER_PAY) {
      triggerPaymentMethodChanged();
      return;
    }
    const formData = getCheckoutFormData(form);
    try {
      const response = await (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.makeRequest2)('update_checkout', formData);
      if (response.refresh) {
        (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.StoreEngineDQ)(window).trigger('storeengine_cart_updated');
      }
    } catch (e) {
      (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.renderErrorNotification)(e);
    }
    triggerPaymentMethodChanged();
    (0,_wordpress_hooks__WEBPACK_IMPORTED_MODULE_8__.doAction)('storeengine.checkout.checkout_updated', formData);
    (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.StoreEngineDQ)(document).trigger('updated_checkout');
  };

  /**
   * Handle form submission.
   *
   * @param {Event} e The submit event.
   */
  const handleFormSubmit = async e => {
    e.preventDefault();
    const formData = getCheckoutFormData(form);
    const payment_method = formData.payment_method;
    const cartTotalText = (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.StoreEngineDQ)('tr.order-total td:last-child').data('cartTotal');
    const cart_total = parseFloat(cartTotalText) || 0;
    const isManual = MANUAL_PAYMENT_METHODS.includes(payment_method);
    const isFree = cart_total === 0;
    if (isManual || isFree) {
      try {
        const response = await (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.makeRequest2)(CHECKOUT_ACTION, formData);
        await (0,_wordpress_hooks__WEBPACK_IMPORTED_MODULE_8__.doActionAsync)('storeengine.checkout.purchase_completed', response);
        await (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.handleRedirectResponse)(response, 850);
      } catch (err) {
        (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.renderErrorNotification)(err);
      }
      await (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.wait)(1000);
      elements.form.removeClass('processing');
    }
    const detail = {
      payment_method,
      checkout_action: CHECKOUT_ACTION,
      is_order_pay: IS_ORDER_PAY
    };
    (0,_wordpress_hooks__WEBPACK_IMPORTED_MODULE_8__.doAction)('storeengine.checkout.handle_payment', detail);
    document.dispatchEvent(new CustomEvent('storeengine-process-checkout', {
      detail
    }));
  };
  const bindEvents = () => {
    elements.form.on('submit', handleFormSubmit);

    // Standard form inputs except payment methods.
    elements.form.on('input change', 'input:not([name=payment_method]):not([name*="stripe"]), select, textarea', (0,just_debounce_it__WEBPACK_IMPORTED_MODULE_0__["default"])(updateCheckoutData, 500));

    // Shipping method changes (often dynamic)/
    (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.StoreEngineDQ)(document).on('change', 'input[name^="shipping_method"]', (0,just_debounce_it__WEBPACK_IMPORTED_MODULE_0__["default"])(updateCheckoutData, 500));

    // Payment method changes.
    (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.StoreEngineDQ)(document).on('change', 'input[name^="payment_method"]', (0,just_debounce_it__WEBPACK_IMPORTED_MODULE_0__["default"])(triggerPaymentMethodChanged, 500));

    // Tokenization / Saved methods.
    (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.StoreEngineDQ)(document).on('updated_checkout storeengine-credit-card-form-init', () => {
      (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.StoreEngineDQ)('.storeengine-saved-payment-methods').each(function () {
        new _Frontend_TokenizationForm__WEBPACK_IMPORTED_MODULE_4__["default"](jquery__WEBPACK_IMPORTED_MODULE_9___default()(this));
      });
    });

    // Initialize specific gateways.
    [_Frontend_paypal__WEBPACK_IMPORTED_MODULE_3__.paypalCheckout, _Frontend_stripe__WEBPACK_IMPORTED_MODULE_2__.stripeCheckout, _Frontend_razorpay__WEBPACK_IMPORTED_MODULE_5__.razorpayCheckout, _Frontend_paddle__WEBPACK_IMPORTED_MODULE_6__.paddleCheckout].forEach(init => init(elements.form));
  };
  window.addEventListener('load', updateCheckoutData);
  bindEvents();
  (0,_Frontend_OrderBumps__WEBPACK_IMPORTED_MODULE_7__.OrderBumps)();
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (checkoutAjaxFormHandler);

/**
 * Trigger payment method changed event.
 */
const triggerPaymentMethodChanged = () => {
  const form = (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.StoreEngineDQ)('.storeengine-ajax-checkout-form');
  const formData = getCheckoutFormData(form);
  if (formData.payment_method) {
    document.dispatchEvent(new CustomEvent('storeengine-payment-method-changed', {
      detail: {
        payment_method: formData.payment_method,
        checkout_action: CHECKOUT_ACTION,
        is_order_pay: IS_ORDER_PAY
      }
    }));
  }
};

/**
 * Toggle billing address visibility based on 'same as shipping' selection.
 */
const sameAsShippingAddress = () => {
  const radios = (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.StoreEngineDQ)('input[name="same_as_shipping"]');
  if (!radios.length) {
    return;
  }
  const billingAddress = (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.StoreEngineDQ)('.storeengine-ajax-checkout-form__billing-address');
  const toggle = isSame => {
    const fields = billingAddress.find('.storeengine-form-group:not(.storeengine-form-group--same-as-shipping), .storeengine-form-address-group:not(.storeengine-form-group--same-as-shipping)');
    if (isSame === 'true') {
      fields.addClass('storeengine-hide');
    } else {
      fields.removeClass('storeengine-hide');
    }
  };
  toggle(radios.filter(el => el.checked).val());
  radios.on('change', e => toggle(e.target.value));
};

/***/ }),

/***/ "./dev_storeengine/frontend/paddle.js":
/*!********************************************!*\
  !*** ./dev_storeengine/frontend/paddle.js ***!
  \********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   paddleCheckout: () => (/* binding */ paddleCheckout)
/* harmony export */ });
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _Utils_helper__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @Utils/helper */ "./dev_storeengine/utils/helper.js");
/* harmony import */ var _Frontend_PaddleApi__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @Frontend/PaddleApi */ "./dev_storeengine/frontend/PaddleApi.js");
/* harmony import */ var _Frontend_checkout__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @Frontend/checkout */ "./dev_storeengine/frontend/checkout.js");
/* harmony import */ var _wordpress_hooks__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @wordpress/hooks */ "@wordpress/hooks");
/* harmony import */ var _wordpress_hooks__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_wordpress_hooks__WEBPACK_IMPORTED_MODULE_4__);





const getStoreEnginePaddleAPI = () => new _Frontend_PaddleApi__WEBPACK_IMPORTED_MODULE_2__["default"]((action, args) => {
  return (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.makeRequest2)('payment_method/paddle/' + action, args);
});

/**
 * @param {StoreEngineDQ} form
 */
const paddleCheckout = form => {
  (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.StoreEngineDQ)(document).on('storeengine-process-checkout', async function (ev) {
    const {
      detail: {
        payment_method = '',
        checkout_action = ''
      }
    } = ev;
    if ('paddle' !== payment_method) {
      return;
    }
    if (!_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.payment_gateways.paddle) {
      (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.renderErrorNotification)((0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Paddle is not configured. Please contact your administrator.', 'storeengine'));
      return;
    }
    const {
      client_token,
      theme = 'light',
      variant = 'one-page'
    } = _Utils_helper__WEBPACK_IMPORTED_MODULE_1__.payment_gateways.paddle;
    if (!client_token) {
      (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.renderErrorNotification)((0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Paddle is not configured. Please contact your administrator.', 'storeengine'));
      return;
    }
    if (!window.Paddle) {
      (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.renderErrorNotification)((0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Paddle.js is not available. Please contact your administrator.', 'storeengine'));
      return;
    }

    /** @type {CheckoutFormData} */
    const formData = (0,_Frontend_checkout__WEBPACK_IMPORTED_MODULE_3__.getCheckoutFormData)(form);
    if (_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.payment_gateways.paddle?.sandbox_mode) {
      Paddle.Environment.set('sandbox'); // eslint-disable-line
    }
    const transaction_data = {};
    if (_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.payment_gateways?.paddle?.order_id) {
      transaction_data.order_id = _Utils_helper__WEBPACK_IMPORTED_MODULE_1__.payment_gateways.paddle.order_id;
    }
    Paddle.Initialize({
      // eslint-disable-line
      token: client_token,
      checkout: {
        settings: {
          displayMode: 'overlay',
          theme,
          locale: 'en',
          showAddDiscounts: false,
          variant
        }
      },
      eventCallback(event) {
        const {
          name,
          data
        } = event;
        if (name === 'checkout.completed') {
          form.addClass('processing');
          getStoreEnginePaddleAPI().saveCheckoutId({
            checkout_id: data.id,
            transaction_id: data.transaction_id,
            ...transaction_data
          }).then(async res => {
            if (res.success) {
              const response = await (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.makeRequest2)(checkout_action, formData);
              await (0,_wordpress_hooks__WEBPACK_IMPORTED_MODULE_4__.doActionAsync)('storeengine.checkout.purchase_completed', response);
              await (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.handleRedirectResponse)(response, 850);
            }
          }).catch(err => (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.renderErrorNotification)(err)).finally(() => form.removeClass('processing'));
        }
      }
    });
    form.addClass('processing');
    getStoreEnginePaddleAPI().getTransactionId(transaction_data).then(res => {
      const transaction_id = res.transaction_id;
      if (!transaction_id) {
        (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.renderErrorNotification)(new Error((0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Transaction ID not found.', 'storeengine')));
        return;
      }
      Paddle.Checkout.open({
        // eslint-disable-line
        transactionId: transaction_id,
        customer: {
          email: transaction_data.order_id ? _Utils_helper__WEBPACK_IMPORTED_MODULE_1__.payment_gateways.paddle.billing_email : formData.user_email
        }
      });
    }).catch(_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.renderErrorNotification).finally(() => form.removeClass('processing'));
  });
};

/***/ }),

/***/ "./dev_storeengine/frontend/paypal.js":
/*!********************************************!*\
  !*** ./dev_storeengine/frontend/paypal.js ***!
  \********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   paypalCheckout: () => (/* binding */ paypalCheckout)
/* harmony export */ });
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _Utils_helper__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @Utils/helper */ "./dev_storeengine/utils/helper.js");
/* harmony import */ var _Frontend_checkout__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @Frontend/checkout */ "./dev_storeengine/frontend/checkout.js");
/* harmony import */ var _wordpress_hooks__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @wordpress/hooks */ "@wordpress/hooks");
/* harmony import */ var _wordpress_hooks__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_wordpress_hooks__WEBPACK_IMPORTED_MODULE_3__);





/**
 * @param {StoreEngineDQ} form
 */
const paypalCheckout = form => {
  (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.StoreEngineDQ)(document).on('storeengine-payment-method-changed', async function (event) {
    const {
      detail: {
        payment_method,
        checkout_action
      }
    } = event;
    (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.StoreEngineDQ)('#storeengine-payment-elements').css({
      display: 'paypal' !== payment_method ? 'block' : 'none'
    });
    if ('paypal' !== payment_method) {
      return;
    }
    const paypalElem = (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.StoreEngineDQ)('#storeengine-paypal-element');
    if (!paypalElem.length || paypalElem.find('*').length) {
      return;
    }
    if (!window.paypal) {
      (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.renderErrorNotification)(new Error((0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Failed to initialize PayPal', 'storeengine')));
      return;
    }
    form.addClass('processing');

    /** @type {CheckoutFormData} */
    const formFormattedData = (0,_Frontend_checkout__WEBPACK_IMPORTED_MODULE_2__.getCheckoutFormData)(form);
    const paypalOrderConfig = {
      async onApprove() {
        form.addClass('processing');
        try {
          const response = await (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.makeRequest2)(checkout_action, {
            ...formFormattedData
          });
          await (0,_wordpress_hooks__WEBPACK_IMPORTED_MODULE_3__.doActionAsync)('storeengine.checkout.purchase_completed', response);
          await (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.handleRedirectResponse)(response, 850);
        } catch (error) {
          // renderErrorNotification( error );
          throw new Error((0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.parseAjaxError)(error));
        } finally {
          form.removeClass('processing');
        }
      },
      async onInit() {
        // Wait for the buttons to be clickable.
        await (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.wait)(800);
        form.removeClass('processing');
        // actions.disable();
        // actions.enable();
      },
      async onCancel() {
        form.removeClass('processing');
        (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.renderErrorNotification)(new Error((0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Payment got canceled. Please try payment again.', 'storeengine')));
      },
      async onError(error) {
        form.removeClass('processing');
        // @XXX maybe we should remove this.
        //      Error message can be in different language.
        // @TODO more test needed.
        if ('Detected popup close' === error.message) {
          return;
        }
        (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.renderErrorNotification)(error);
      },
      async createOrder() {
        try {
          // @NOTE: Checkout subscription order as like normal order as SE handles
          //        subscription payments by itself. Not via the gateway.
          const payload = {
            payment_method: 'paypal'
          };
          if (formFormattedData?.order_id) {
            payload.order_id = formFormattedData?.order_id;
          }
          const {
            data: {
              id
            }
          } = await _Utils_helper__WEBPACK_IMPORTED_MODULE_1__.API.post(_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.namespace + 'payment/paypal/create-order', payload);
          return id;
        } catch (error) {
          throw new Error((0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.parseAjaxError)(error));
        }
      }
    };
    try {
      /**
       * @see https://developer.paypal.com/sdk/js/reference/
       */
      window.paypal.Buttons(paypalOrderConfig).render('#storeengine-paypal-element');
    } catch (error) {
      throw new Error((0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.parseAjaxError)(error));
    }
  });
};

/***/ }),

/***/ "./dev_storeengine/frontend/razorpay.js":
/*!**********************************************!*\
  !*** ./dev_storeengine/frontend/razorpay.js ***!
  \**********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   razorpayCheckout: () => (/* binding */ razorpayCheckout)
/* harmony export */ });
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _Utils_helper__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @Utils/helper */ "./dev_storeengine/utils/helper.js");
/* harmony import */ var _Frontend_RazorpayApi__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @Frontend/RazorpayApi */ "./dev_storeengine/frontend/RazorpayApi.js");
/* harmony import */ var _Frontend_checkout__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @Frontend/checkout */ "./dev_storeengine/frontend/checkout.js");
/* harmony import */ var _wordpress_hooks__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @wordpress/hooks */ "@wordpress/hooks");
/* harmony import */ var _wordpress_hooks__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_wordpress_hooks__WEBPACK_IMPORTED_MODULE_4__);





const getStoreEngineRazorpayAPI = () => new _Frontend_RazorpayApi__WEBPACK_IMPORTED_MODULE_2__["default"]((action, args) => {
  return (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.makeRequest2)('payment_method/razorpay/' + action, args);
});
const getPrefillData = formData => {
  let name;
  let email;
  let contact;
  if (_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.hasOwnProperty.call(formData, 'same_as_shipping') && 'true' === formData.same_as_shipping) {
    name = [formData.shipping_first_name, formData.shipping_last_name].join('');
    email = formData.user_email;
    contact = formData.shipping_phone;
  } else {
    name = [formData.billing_first_name, formData.billing_last_name].join('');
    email = formData.user_email;
    contact = formData.billing_phone;
  }
  return {
    name,
    email,
    contact
  };
};

/**
 * @param {StoreEngineDQ} form
 */
const razorpayCheckout = form => {
  if (!_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.payment_gateways.razorpay) {
    return;
  }
  let total_amount = _Utils_helper__WEBPACK_IMPORTED_MODULE_1__.payment_gateways.razorpay.cart_total;
  (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.StoreEngineDQ)(document).on('updated_checkout', function () {
    const total = (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.StoreEngineDQ)('tr.order-total > td').data('cart-total');
    if (total) {
      total_amount = total * 100;
    }
  });
  (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.StoreEngineDQ)(document).on('storeengine-process-checkout', async function (event) {
    var _payment_gateways$raz, _payment_gateways$raz2, _payment_gateways$raz3, _payment_gateways$raz4;
    const {
      detail: {
        payment_method = '',
        checkout_action = ''
      }
    } = event;
    if ('razorpay' !== payment_method) {
      return;
    }
    if (!_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.payment_gateways.razorpay) {
      (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.renderErrorNotification)((0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Razorpay is not configured. Please contact your administrator.', 'storeengine'));
      return;
    }

    /** @type {CheckoutFormData} */
    const formData = (0,_Frontend_checkout__WEBPACK_IMPORTED_MODULE_3__.getCheckoutFormData)(form);
    const key_id = _Utils_helper__WEBPACK_IMPORTED_MODULE_1__.payment_gateways.razorpay.key_id;
    form.addClass('processing');
    const options = {
      key: key_id,
      amount: total_amount,
      currency: _Utils_helper__WEBPACK_IMPORTED_MODULE_1__.currency_options.currency,
      name: (_payment_gateways$raz = _Utils_helper__WEBPACK_IMPORTED_MODULE_1__.payment_gateways.razorpay.store_name) !== null && _payment_gateways$raz !== void 0 ? _payment_gateways$raz : '',
      image: (_payment_gateways$raz2 = _Utils_helper__WEBPACK_IMPORTED_MODULE_1__.payment_gateways.razorpay.store_logo) !== null && _payment_gateways$raz2 !== void 0 ? _payment_gateways$raz2 : '',
      prefill: getPrefillData(formData),
      notes: {
        merchant_order_id: (_payment_gateways$raz3 = _Utils_helper__WEBPACK_IMPORTED_MODULE_1__.payment_gateways.razorpay.order_id) !== null && _payment_gateways$raz3 !== void 0 ? _payment_gateways$raz3 : ''
      },
      theme: {
        color: (_payment_gateways$raz4 = _Utils_helper__WEBPACK_IMPORTED_MODULE_1__.payment_gateways.razorpay.store_primary_color) !== null && _payment_gateways$raz4 !== void 0 ? _payment_gateways$raz4 : ''
      },
      callback_url: _Utils_helper__WEBPACK_IMPORTED_MODULE_1__.checkout_page_url,
      remember_customer: true,
      async handler({
        razorpay_payment_id
      }) {
        if (razorpay_payment_id) {
          try {
            const res = await getStoreEngineRazorpayAPI().savePaymentId({
              razorpay_payment_id,
              order_id: _Utils_helper__WEBPACK_IMPORTED_MODULE_1__.payment_gateways.razorpay?.order_id
            });
            if (res.success) {
              const response = await (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.makeRequest2)(checkout_action, formData);
              await (0,_wordpress_hooks__WEBPACK_IMPORTED_MODULE_4__.doActionAsync)('storeengine.checkout.purchase_completed', response);
              await (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.handleRedirectResponse)(response, 850);
            }
          } catch (error) {
            (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.renderErrorNotification)(error);
          } finally {
            form.removeClass('processing');
          }
        }
      },
      modal: {
        ondismiss: () => form.removeClass('processing')
      }
    };
    const rzp = new Razorpay(options); // eslint-disable-line
    rzp.on('payment.failed', () => form.removeClass('processing'));
    rzp.open();
  });
};

/***/ }),

/***/ "./dev_storeengine/frontend/stripe.js":
/*!********************************************!*\
  !*** ./dev_storeengine/frontend/stripe.js ***!
  \********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   appendPaymentIntentIdToForm: () => (/* binding */ appendPaymentIntentIdToForm),
/* harmony export */   appendPaymentMethodIdToForm: () => (/* binding */ appendPaymentMethodIdToForm),
/* harmony export */   appendSetupIntentToForm: () => (/* binding */ appendSetupIntentToForm),
/* harmony export */   getAdditionalSetupIntentData: () => (/* binding */ getAdditionalSetupIntentData),
/* harmony export */   processPayment: () => (/* binding */ processPayment),
/* harmony export */   stripeAddPaymentMethod: () => (/* binding */ stripeAddPaymentMethod),
/* harmony export */   stripeCheckout: () => (/* binding */ stripeCheckout)
/* harmony export */ });
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _Utils_helper__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @Utils/helper */ "./dev_storeengine/utils/helper.js");
/* harmony import */ var _StoreEngineStripeApi__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./StoreEngineStripeApi */ "./dev_storeengine/frontend/StoreEngineStripeApi.js");
/* harmony import */ var _wordpress_hooks__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @wordpress/hooks */ "@wordpress/hooks");
/* harmony import */ var _wordpress_hooks__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_wordpress_hooks__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var lodash_debounce__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! lodash/debounce */ "./node_modules/lodash/debounce.js");
/* harmony import */ var lodash_debounce__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(lodash_debounce__WEBPACK_IMPORTED_MODULE_4__);
// Final lint fixes for stripe.js





const getFormData = form => {
  return {
    ...Object.fromEntries(new FormData(form.get(0))),
    shipping_method: (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.StoreEngineDQ)('input[name^="shipping_method"]:checked').val()
  };
};
const stripeGatewayComponents = {};
stripeGatewayComponents.card = {
  intentId: null,
  elements: null,
  upeElement: null,
  hasLoadError: false
};

/**
 * @type {Object}
 */
const stripeConfig = {
  ...{
    is_production: false,
    has_subscription: false,
    has_trial: false,
    publishable_key: null,
    cart_total: 0
  },
  ..._Utils_helper__WEBPACK_IMPORTED_MODULE_1__.payment_gateways.stripe
};

/**
 *
 * @param {string} key
 * @param {*}      defaultValue
 * @return {*|null}
 */
const getStripeConfig = (key, defaultValue = null) => stripeConfig[key] || defaultValue;
const getStripeServerData = () => ({
  key: getStripeConfig('publishable_key'),
  locale: 'auto'
});
const getStoreEngineStripeAPI = stripeServerData => new _StoreEngineStripeApi__WEBPACK_IMPORTED_MODULE_2__["default"](stripeServerData, (action, args) => (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.makeRequest2)('payment_method/stripe/' + action, args));

/**
 * Appends a payment method ID to the form.
 *
 * @param {Object} form            The jQuery form object.
 * @param {string} paymentMethodId The payment method ID to append to the form.
 */
const appendPaymentMethodIdToForm = (form, paymentMethodId) => {
  // If the element already exists, remove it first, to avoid duplicates.
  // This can happen if the payment is retried, e.g. entering a new card
  // after a previous card was declined.
  // If the element already exists, remove it first, to avoid duplicates.
  // This can happen if the payment is retried, e.g. entering a new card
  // after a previous card was declined.
  const existingElement = form.find('input#storeengine-stripe-payment-method');
  if (existingElement.length) {
    existingElement.remove();
  }
  form.append(`<input type="hidden" id="storeengine-stripe-payment-method" name="storeengine-stripe-payment-method" value="${paymentMethodId}" />`);
};
const appendPaymentIntentIdToForm = (form, paymentIntentId) => {
  form.append(`<input type="hidden" id="storeengine_payment_intent_id" name="storeengine_payment_intent_id" value="${paymentIntentId}" />`);
};
const appendSetupIntentToForm = (form, setupIntent) => {
  form.append(`<input type="hidden" id="storeengine-stripe-setup-intent" name="storeengine-stripe-setup-intent" value="${setupIntent.id}" />`);
};
const get_input_value = name => (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.StoreEngineDQ)(`[name="${name}"]`).val();

/**
 * Get billing details from the form.
 *
 * @return {Object} Billing details for Stripe.
 */
function get_billing_details() {
  const firstName = get_input_value('billing_first_name');
  const lastName = get_input_value('billing_last_name');
  const name = (firstName + ' ' + lastName).trim() || null;
  return {
    name,
    email: get_input_value('billing_email'),
    phone: get_input_value('billing_phone') || null,
    address: {
      city: get_input_value('billing_city'),
      country: get_input_value('billing_country'),
      line1: get_input_value('billing_address_1'),
      line2: get_input_value('billing_address_2'),
      postal_code: get_input_value('billing_postcode'),
      state: get_input_value('billing_state')
    }
  };
}

/**
 * Creates a Stripe payment method by calling the Stripe API's createPaymentMethod with the provided elements
 * and billing details. The billing details are obtained from various form elements on the page.
 *
 * @param {Object} api               The API object used to call the Stripe API's createPaymentMethod method.
 * @param {Object} elements          The Stripe elements object used to create a Stripe payment method.
 * @param {Object} jQueryForm        The jQuery object for the form being submitted.
 * @param {string} paymentMethodType The type of Stripe payment method to create.
 * @return {Promise<Object>} A promise that resolves with the created Stripe payment method.
 */
function createStripePaymentMethod(api, elements, jQueryForm, paymentMethodType) {
  let params = {};
  if (jQueryForm.attr('name') === 'checkout') {
    params = {
      billing_details: get_billing_details()
    };
  }

  // BLIK uses a controlled form instead of Stripe Elements.
  let paymentMethodData;
  if (paymentMethodType === 'bilk') {
    paymentMethodData = {
      billing_details: params?.billing_details,
      blik: {},
      type: paymentMethodType
    };
  } else {
    paymentMethodData = {
      elements,
      params
    };
  }
  return api.getStripe(paymentMethodType).createPaymentMethod(paymentMethodData).then(paymentMethod => {
    if (paymentMethod.error) {
      throw paymentMethod.error;
    }
    return paymentMethod;
  });
}
async function createStripePaymentElement(api, mode, paymentMethodType) {
  const is_setup = 'setup' === mode;
  const elementOptions = {
    mode: is_setup ? 'setup' : 'payment',
    currency: _Utils_helper__WEBPACK_IMPORTED_MODULE_1__.currency_options?.currency.toLowerCase(),
    paymentMethodCreation: 'manual',
    paymentMethodTypes: ['card']
  };
  if (!is_setup && getStripeConfig('cart_total')) {
    elementOptions.amount = getStripeConfig('cart_total');
  }
  const elements = api.getStripe().elements(elementOptions);
  const paymentElementOptions = {
    terms: {
      card: 'always'
    },
    wallets: {
      applePay: 'never',
      googlePay: 'never'
    },
    defaultValues: {
      billingDetails: get_billing_details()
    }
  };
  const createdStripePaymentElement = elements.create('payment', paymentElementOptions);
  stripeGatewayComponents[paymentMethodType].elements = elements;
  stripeGatewayComponents[paymentMethodType].upeElement = createdStripePaymentElement;
  if (!is_setup && elementOptions?.amount) {
    const billingFields = ['billing_first_name', 'billing_last_name', 'billing_email', 'billing_phone', 'billing_city', 'billing_country', 'billing_address_1', 'billing_address_2', 'billing_postcode', 'billing_state'];
    billingFields.forEach(field => {
      (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.StoreEngineDQ)(`[name="${field}"]`).on('blur', updatePaymentElementDefaultValues);
    });
  }
  return createdStripePaymentElement;
}

/**
 * Updates the payment element's default values.
 */
function updatePaymentElementDefaultValues() {
  if (!stripeGatewayComponents?.card?.upeElement) {
    return;
  }
  stripeGatewayComponents.card.upeElement.update({
    defaultValues: {
      billingDetails: get_billing_details()
    }
  });
}
async function maybeMountStripePaymentElement(api, mode) {
  const elem = (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.StoreEngineDQ)('#storeengine-stripe-card-element');
  if (!elem.exists()) {
    return;
  }
  elem.each(async (_, upeElement) => {
    if ((0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.StoreEngineDQ)(upeElement).children().length) {
      return;
    }
    await mountStripePaymentElement(api, mode, upeElement);
  });
}
async function mountStripePaymentElement(api, mode, domElement) {
  // Trigger credit card form init
  (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.StoreEngineDQ)(document).trigger('storeengine-credit-card-form-init');
  const paymentMethodType = domElement.dataset.paymentMethodType || 'card';
  if (!stripeGatewayComponents[paymentMethodType]) {
    return;
  }
  const upeElement = stripeGatewayComponents[paymentMethodType].upeElement || (await createStripePaymentElement(api, mode, paymentMethodType));
  upeElement.mount(domElement);
  upeElement.on('loaderror', e => {
    stripeGatewayComponents[paymentMethodType].hasLoadError = true;
    (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.renderErrorNotification)(e.error.message);
  });
  upeElement.on('change', lodash_debounce__WEBPACK_IMPORTED_MODULE_4___default()(event => {
    if (event.complete) {
      (0,_wordpress_hooks__WEBPACK_IMPORTED_MODULE_3__.doAction)('storeengine.checkout.payment_info_added', {
        payment_gateway: 'stripe',
        billing_details: get_billing_details()
      });
    }
  }, 300));
  return stripeGatewayComponents[paymentMethodType];
}

/**
 * Generates additional data to be passed to the setup intent request.
 *
 * @param {*} jQueryForm The jQuery form object.
 * @return {Object} Additional data to be passed to the setup intent request.
 */
const getAdditionalSetupIntentData = jQueryForm => {
  const additionalData = {};

  // Find the payment method that is selected.
  const selectedPaymentMethod = jQueryForm.find('.storeengine-dashboard-payment-methods input.input-radio:checked');
  if (!selectedPaymentMethod.length) {
    return additionalData;
  }

  // Find the parent list item (`li`) of the selected payment method.
  const selectedPaymentMethodListItem = selectedPaymentMethod.closest('li');
  if (!selectedPaymentMethodListItem.length) {
    return additionalData;
  }

  // Check if the "update all subscriptions" checkbox exists within the selected list item.
  const updateAllSubscriptionsCheckbox = selectedPaymentMethodListItem.find('.storeengine-stripe-update-all-subscriptions-payment-method');

  // Add additional data passed to the setup intent request to server if the checkbox is checked.
  if (updateAllSubscriptionsCheckbox.length && updateAllSubscriptionsCheckbox.is(':checked')) {
    additionalData.update_subscription_methods = true;
  }
  return additionalData;
};
let hasCheckoutCompleted;

/**
 * Get error message from Stripe error object.
 *
 * @param {Object} err Stripe error object.
 * @return {string} Formatted error message.
 */
const getErrorMessage = err => {
  const genericErrorMessage = (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Payment failed. Please try again.', 'storeengine');
  if (!err) {
    return genericErrorMessage;
  }
  const stripeErrorCodes = ['parameter_invalid_empty', 'parameter_missing', 'parameter_string_empty', 'parameter_string_blank'];
  const errorMessage = err?.message || genericErrorMessage;
  if (!stripeErrorCodes.includes(err.code)) {
    return errorMessage;
  }

  // err.param is expected to be in the format of <billing|shipping>_details[<field>],
  // e.g. billing_details[name]
  const section = err?.param?.match(/(billing|shipping)_/);
  // noinspection RegExpRedundantEscape
  const field = err?.param?.match(/\[([A-Za-z0-9]+)\]/);
  if (!section || !field || !section[1] || !field[1]) {
    return errorMessage;
  }
  const toProperCase = str => {
    return str ? str.charAt(0).toUpperCase() + str.slice(1) : str;
  };
  const fieldLabel = (section && section[1] ? toProperCase(section[1]) + ' ' : '') + toProperCase(field[1]);
  return (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.sprintf)(/* translators: %s is an input field name */
  (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('%s is a required field.', 'storeengine'), fieldLabel);
};
function validateElements(elements) {
  return elements.submit().then(result => {
    if (result.error) {
      throw new Error(result.error.message);
    }
  });
}

/**
 * Handles the checkout process for Stripe.
 *
 * @param {StoreEngineStripeAPI} api                      Stripe API wrapper.
 * @param {StoreEngineDQ}        form                     Form wrapper.
 * @param {string}               action                   AJAX action.
 * @param {string}               paymentMethodType        Payment method type.
 * @param {Function}             additionalActionsHandler Optional handler for setup/payment intents.
 * @return {boolean} Always false to prevent default submission.
 */
const processPayment = (api, form, action, paymentMethodType, additionalActionsHandler) => {
  if (hasCheckoutCompleted) {
    hasCheckoutCompleted = false;
    return false;
  }
  if (!stripeGatewayComponents[paymentMethodType]) {
    return false;
  }
  form.addClass('processing');
  (async () => {
    try {
      const {
        elements,
        hasLoadError,
        intentId
      } = stripeGatewayComponents[paymentMethodType];
      if (hasLoadError) {
        throw new Error((0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Invalid or missing payment details. Please ensure the provided payment method is correctly entered.', 'storeengine'));
      }
      const payload = getFormData(form);
      let stopFormSubmission = false;

      // Handle saved tokens (non-add action)
      if ('payment_method/add' !== action && payload['storeengine-stripe-payment-token'] && 'new' !== payload['storeengine-stripe-payment-token']) {
        hasCheckoutCompleted = true;
        const response = await (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.makeRequest2)(action, payload);
        if (['pay_order', 'place_order'].includes(action)) {
          await (0,_wordpress_hooks__WEBPACK_IMPORTED_MODULE_3__.doActionAsync)('storeengine.checkout.purchase_completed', response);
        }
        await (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.wait)(1000);
        await (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.handleRedirectResponse)(response, 1000);
        return;
      }
      await validateElements(elements);
      const {
        paymentMethod
      } = await createStripePaymentMethod(api, elements, form, paymentMethodType);
      appendPaymentMethodIdToForm(form, paymentMethod.id);
      if (intentId) {
        appendPaymentIntentIdToForm(form, intentId);
      }
      if (additionalActionsHandler) {
        await additionalActionsHandler(paymentMethod, form, api, action, () => stopFormSubmission = true);
      }
      if (stopFormSubmission) {
        return;
      }
      const response = await (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.makeRequest2)(action, getFormData(form));
      if (['pay_order', 'place_order'].includes(action)) {
        await (0,_wordpress_hooks__WEBPACK_IMPORTED_MODULE_3__.doActionAsync)('storeengine.checkout.purchase_completed', response);
      }
      await (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.handleRedirectResponse)(response, 850);
    } catch (err) {
      hasCheckoutCompleted = false;
      (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.renderErrorNotification)(getErrorMessage(err));
    } finally {
      form.removeClass('processing');
    }
  })();
  return false;
};

/**
 * Confirm setup intent.
 *
 * @param {string}               paymentMethod         Payment method ID.
 * @param {StoreEngineDQ}        form                  Form wrapper.
 * @param {StoreEngineStripeAPI} api                   Stripe API.
 * @param {string}               action                AJAX action.
 * @param {Function}             setStopFormSubmission Callback to stop submission.
 * @return {Promise<Object>} Confirmed setup intent.
 */
const createAndConfirmSetupIntent = async (paymentMethod, form, api, action, setStopFormSubmission) => {
  const additionalData = getAdditionalSetupIntentData(form);
  additionalData.is_checkout = 'place_order' === action;
  if (additionalData.is_checkout) {
    additionalData.return_url = _Utils_helper__WEBPACK_IMPORTED_MODULE_1__.checkout_page_url;
  }
  const confirmedSetupIntent = await api.setupIntent(paymentMethod, additionalData);
  if (!confirmedSetupIntent) {
    return;
  }
  if (['incomplete', 'redirect_to_url'].includes(confirmedSetupIntent)) {
    setStopFormSubmission();
    return;
  }
  appendSetupIntentToForm(form, confirmedSetupIntent);
  return confirmedSetupIntent;
};
const stripeAddPaymentMethod = () => {
  const form = (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.StoreEngineDQ)('form#add_payment_method');
  if (!form.exists()) {
    return;
  }
  const stripeAPI = getStoreEngineStripeAPI(getStripeServerData());
  maybeMountStripePaymentElement(stripeAPI, 'setup');
  form.on('change', 'input[name="payment_method"]', function () {
    const paymentBox = (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.StoreEngineDQ)(this).parent('li').find('.storeengine-payment-box');
    (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.StoreEngineDQ)('.storeengine-payment-box').not(paymentBox).css('display', 'none');
    paymentBox.css('display', '');
    maybeMountStripePaymentElement(stripeAPI, 'setup');
  });

  // Trigger on checked inputs to initialize the UI state
  form.find('input[name="payment_method"]:checked').trigger('change');
  form.on('submit', event => {
    event.preventDefault();
    return processPayment(stripeAPI, form, 'payment_method/add', 'card', createAndConfirmSetupIntent);
  });
};

/**
 * Confirm payment intent.
 *
 * @param {string}               paymentMethod      Payment method ID.
 * @param {StoreEngineDQ}        form               Form wrapper.
 * @param {StoreEngineStripeAPI} api                Stripe API.
 * @param {string}               action             AJAX action.
 * @param {Function}             stopFormSubmission Callback to stop submission.
 */
const createAndConfirmPaymentIntent = async (paymentMethod, form, api, action, stopFormSubmission) => {
  stopFormSubmission();
  const payload = getFormData(form);
  const response = await api.createPaymentIntent(payload.order_id, 'card');
  const {
    error,
    paymentIntent
  } = await api.getStripe().confirmPayment({
    elements: stripeGatewayComponents.card.elements,
    clientSecret: response.client_secret,
    confirmParams: {
      return_url: _Utils_helper__WEBPACK_IMPORTED_MODULE_1__.checkout_page_url
    },
    redirect: 'if_required'
  });
  if (error) {
    throw error;
  }
  const finalResponse = await (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.makeRequest2)(action, {
    ...payload,
    payment_intent_id: paymentIntent.id,
    payment_method_id: paymentIntent.payment_method,
    stripe_status: paymentIntent.status,
    stripe_payment_method: paymentIntent.payment_method_types?.at(0)
  });
  if (['pay_order', 'place_order'].includes(action)) {
    await (0,_wordpress_hooks__WEBPACK_IMPORTED_MODULE_3__.doActionAsync)('storeengine.checkout.purchase_completed', finalResponse);
  }
  await (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.handleRedirectResponse)(finalResponse, 1000);
};

/**
 * Initialize Stripe checkout.
 *
 * @param {StoreEngineDQ} form Form wrapper.
 */
const stripeCheckout = form => {
  const stripeAPI = getStoreEngineStripeAPI(getStripeServerData());
  const mode = getStripeConfig('cart_total') ? 'payment' : 'setup';
  maybeMountStripePaymentElement(stripeAPI, mode);
  (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.StoreEngineDQ)(document).on('storeengine-payment-method-changed', event => {
    if ('stripe' !== event.detail?.payment_method) {
      return;
    }
    maybeMountStripePaymentElement(stripeAPI, mode);
  });
  (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.StoreEngineDQ)(document).on('storeengine-process-checkout', event => {
    const {
      payment_method = '',
      checkout_action = ''
    } = event.detail || {};
    if ('stripe' !== payment_method) {
      return;
    }
    const isSetupOnly = getStripeConfig('has_subscription') && getStripeConfig('has_trial') && !getStripeConfig('cart_total');
    const handler = isSetupOnly ? createAndConfirmSetupIntent : createAndConfirmPaymentIntent;
    return processPayment(stripeAPI, form, checkout_action, 'card', handler);
  });
};

/***/ }),

/***/ "./dev_storeengine/mini-cart/drawer.js":
/*!*********************************************!*\
  !*** ./dev_storeengine/mini-cart/drawer.js ***!
  \*********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ miniCart)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react_dom_client__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-dom/client */ "./node_modules/react-dom/client.js");
/* harmony import */ var react_modern_drawer__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react-modern-drawer */ "./node_modules/react-modern-drawer/dist/index.modern.js");
/* harmony import */ var react_modern_drawer_dist_index_css__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react-modern-drawer/dist/index.css */ "./node_modules/react-modern-drawer/dist/index.css");
/* harmony import */ var _Utils_helper__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @Utils/helper */ "./dev_storeengine/utils/helper.js");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var _wordpress_hooks__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @wordpress/hooks */ "@wordpress/hooks");
/* harmony import */ var _wordpress_hooks__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(_wordpress_hooks__WEBPACK_IMPORTED_MODULE_6__);
/* harmony import */ var _Components_Currency__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @Components/Currency */ "./dev_storeengine/components/Currency/index.js");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! react/jsx-runtime */ "react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__);









function MiniCartDrawer() {
  const [open, setOpen] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const [cartInfo, setCartInfo] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)({
    is_empty: true,
    subtotal: 0,
    cart_items: [],
    cart_items_html: '',
    cart_items_count: 0,
    cart_url: '',
    checkout_url: '',
    shop_url: ''
  });
  const getCartInfo = react__WEBPACK_IMPORTED_MODULE_0___default().useCallback(async () => {
    const {
      data: response
    } = await _Utils_helper__WEBPACK_IMPORTED_MODULE_4__.API.get(_Utils_helper__WEBPACK_IMPORTED_MODULE_4__.namespace + 'mini-cart/current');
    setCartInfo(response);
    const countEls = document.querySelectorAll('.storeengine-cart-count');
    const floatingCartBtnEl = document.querySelector('.storeengine-floating-cart');
    if (countEls.length) {
      countEls.forEach(el => el.textContent = response.cart_items_count);
    }
    if (floatingCartBtnEl) {
      // show/hide floating cart icon.
      floatingCartBtnEl.style.display = response.cart_items_count > 0 ? 'block' : 'none';
    }
  }, []);
  const handleClick = react__WEBPACK_IMPORTED_MODULE_0___default().useCallback(() => {
    setOpen(true);
    (0,_wordpress_hooks__WEBPACK_IMPORTED_MODULE_6__.doAction)('storeengine.cart.view_cart', {
      cart_info: cartInfo,
      currency: (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_4__.getSeGlobal)('currency_options.currency', 'USD'),
      mini_cart: true
    });
  }, [cartInfo]);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    getCartInfo().catch(_Utils_helper__WEBPACK_IMPORTED_MODULE_4__.renderErrorNotification);
    window.addEventListener('storeengine_cart_updated', getCartInfo);
    return () => {
      window.removeEventListener('storeengine_cart_updated', getCartInfo);
    };
  }, [getCartInfo]);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    const buttons = document.querySelectorAll('[data-storeengine-mini-cart-open-drawer]');
    if (buttons.length <= 0) {
      return;
    }
    buttons.forEach(btn => btn.addEventListener('click', handleClick));
    return () => buttons.forEach(btn => btn.removeEventListener('click', handleClick));
  }, [handleClick]);
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("div", {
    className: "storeengine-mini-cart",
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(react_modern_drawer__WEBPACK_IMPORTED_MODULE_2__["default"], {
      open: open,
      onClose: () => setOpen(false),
      className: "storeengine-mini-cart-drawer",
      direction: "right",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("div", {
        className: "storeengine-mini-cart-drawer-content",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("button", {
          type: "button",
          className: "storeengine-mini-cart-drawer-close-btn",
          onClick: () => setOpen(false),
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("svg", {
            xmlns: "http://www.w3.org/2000/svg",
            fill: "none",
            viewBox: "0 0 24 24",
            strokeWidth: 1.5,
            stroke: "currentColor",
            width: 24,
            height: 24,
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("path", {
              strokeLinecap: "round",
              strokeLinejoin: "round",
              d: "M6 18 18 6M6 6l12 12"
            })
          })
        }), 0 === parseInt(cartInfo.cart_items_count) && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("div", {
          className: "storeengine-mini-cart-empty-container",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("p", {
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("strong", {
              children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_5__.__)('Your cart is currently empty!', 'storeengine')
            })
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("a", {
            className: "storeengine-btn storeengine-btn--bg-blue",
            href: cartInfo.shop_url,
            children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_5__.__)('Start Shopping', 'storeengine')
          })]
        }), 0 < parseInt(cartInfo.cart_items_count) && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.Fragment, {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("div", {
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("h2", {
              className: "storeengine-mini-cart-title",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("span", {
                children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_5__.__)('Your cart', 'storeengine')
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("span", {
                className: "storeengine-mini-cart-title-items-counter",
                children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_5__.sprintf)(
                // translators: %d is the number of products in the cart
                (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_5__._n)('( %d Item )', '( %d Items )', cartInfo.cart_items_count, 'storeengine'), cartInfo.cart_items_count)
              })]
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("div", {
              className: "storeengine-mini-cart-table",
              dangerouslySetInnerHTML: {
                __html: cartInfo.cart_items_html
              }
            })]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("div", {
            className: "storeengine-mini-cart-footer",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("div", {
              className: "storeengine-mini-cart-sub-total",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("span", {
                className: "storeengine-mini-cart-sub-total-label",
                children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_5__.__)('Subtotal', 'storeengine')
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_Components_Currency__WEBPACK_IMPORTED_MODULE_7__["default"], {
                value: cartInfo.subtotal
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("div", {
                className: "storeengine-mini-cart-sub-description",
                children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_5__.__)('Shipping, taxes, and discounts calculated at checkout.', 'storeengine')
              })]
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)("div", {
              className: "storeengine-mini-cart-footer-actions",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("a", {
                href: cartInfo.cart_url,
                className: "storeengine-btn storeengine-btn--bg-gray",
                children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_5__.__)('View my cart', 'storeengine')
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)("a", {
                href: cartInfo.checkout_url,
                className: "storeengine-btn storeengine-btn--bg-blue",
                children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_5__.__)('Go to checkout', 'storeengine')
              })]
            })]
          })]
        })]
      })
    })
  });
}
function miniCart() {
  // Mount to a container (create one if missing)
  const mountNode = document.getElementById('storeengine-mini-cart-drawer-root');
  if (mountNode) {
    const root = react_dom_client__WEBPACK_IMPORTED_MODULE_1__.createRoot(mountNode);
    root.render(/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(MiniCartDrawer, {}));
  }
}

/***/ }),

/***/ "./dev_storeengine/pixel-integrations/facebook.ts":
/*!********************************************************!*\
  !*** ./dev_storeengine/pixel-integrations/facebook.ts ***!
  \********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   fbq_integration: () => (/* binding */ fbq_integration)
/* harmony export */ });
/* harmony import */ var _wordpress_hooks__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/hooks */ "@wordpress/hooks");
/* harmony import */ var _wordpress_hooks__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_hooks__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _Utils_helper__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @Utils/helper */ "./dev_storeengine/utils/helper.js");
/* harmony import */ var _Utils_pixel_facebook__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @Utils/pixel/facebook */ "./dev_storeengine/utils/pixel/facebook.ts");



const fbq_integration = () => {
  const store_currency = (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.getSeGlobal)('currency_options.currency', 'USD');
  (0,_wordpress_hooks__WEBPACK_IMPORTED_MODULE_0__.addAction)('storeengine.shop.after_product_filter', 'se.fbq.after_product_filter', function ({
    response: {
      pixel_data
    },
    payload: filterData
  }) {
    var _pixel_data$products$;
    if (!filterData.search) {
      return;
    }
    return (0,_Utils_pixel_facebook__WEBPACK_IMPORTED_MODULE_2__.triggerTag)('Search', {
      content_category: undefined,
      search_string: filterData.search,
      content_ids: (_pixel_data$products$ = pixel_data.products?.map(product => product.item_id)) !== null && _pixel_data$products$ !== void 0 ? _pixel_data$products$ : []
    });
  });
  (0,_wordpress_hooks__WEBPACK_IMPORTED_MODULE_0__.addAction)('storeengine.view_page.view_product', 'se.fbq.view_product', function ({
    product,
    currency
  }) {
    if (!product) {
      return;
    }
    return (0,_Utils_pixel_facebook__WEBPACK_IMPORTED_MODULE_2__.triggerTag)('ViewContent', {
      content_category: undefined,
      content_type: 'product',
      content_name: product.item_name,
      content_ids: [product.item_id],
      value: product.price,
      currency,
      contents: [{
        id: product.item_id,
        quantity: 1
      }]
    });
  });
  (0,_wordpress_hooks__WEBPACK_IMPORTED_MODULE_0__.addAction)('storeengine.added_to_cart', 'se.fbq.added_to_cart', function (item) {
    return (0,_Utils_pixel_facebook__WEBPACK_IMPORTED_MODULE_2__.triggerTag)('AddToCart', {
      content_ids: [item.product_id],
      content_name: item.name + (item.variation_id ? ' – ' + Object.values(item.variation).join(' / ') : ''),
      content_type: 'product',
      contents: [{
        id: item.product_id,
        quantity: item.quantity
      }],
      currency: store_currency,
      value: item.price
    });
  });
  (0,_wordpress_hooks__WEBPACK_IMPORTED_MODULE_0__.addAction)('storeengine.checkout.checkout_initialized', 'se.fbq.checkout_initialized', function ({
    cart_info,
    currency
  }) {
    if (cart_info.is_empty) {
      return;
    }
    const cartItems = cart_info.cart_items;
    return (0,_Utils_pixel_facebook__WEBPACK_IMPORTED_MODULE_2__.triggerTag)('InitiateCheckout', {
      content_ids: cartItems.map(item => item.item_id),
      contents: cartItems.map(item => ({
        id: item.item_id,
        quantity: item.quantity
      })),
      currency,
      num_items: cartItems.length,
      value: cart_info.total
    });
  });
  (0,_wordpress_hooks__WEBPACK_IMPORTED_MODULE_0__.addAction)('storeengine.checkout.purchase_completed', 'se.fbq.purchase_completed', async function ({
    order
  }) {
    let subscriptionTotal = 0;
    let subscriptionTrialTotal = 0;
    const items = order.line_items.map(item => {
      if ('subscription' === item.price_type) {
        subscriptionTotal += Number(item.total) * item.quantity;
        const priceSettings = item.meta.find(m => m.key === '_price_settings')?.value || null;
        if (priceSettings && priceSettings.trial) {
          subscriptionTrialTotal += Number(item.total) * item.quantity;
        }
      }
      const data = {
        id: item.product_id + '-' + item.price_id,
        quantity: item.quantity
      };
      return data;
    });
    await (0,_Utils_pixel_facebook__WEBPACK_IMPORTED_MODULE_2__.triggerTag)('Purchase', {
      content_ids: order.line_items.map(item => item.product_id),
      content_name: 'Purchase',
      content_type: 'product',
      contents: items,
      currency: store_currency,
      num_items: order.line_items.length,
      value: Number(order.total)
    });
    if (subscriptionTrialTotal > 0) {
      await (0,_Utils_pixel_facebook__WEBPACK_IMPORTED_MODULE_2__.triggerTag)('StartTrial', {
        currency: store_currency,
        value: subscriptionTrialTotal
      });
    }
    if (subscriptionTotal > 0) {
      await (0,_Utils_pixel_facebook__WEBPACK_IMPORTED_MODULE_2__.triggerTag)('Subscribe', {
        currency: store_currency,
        value: subscriptionTotal
      });
    }
  });
  (0,_wordpress_hooks__WEBPACK_IMPORTED_MODULE_0__.addAction)('storeengine.checkout.payment_info_added', 'se.fbq.payment_info_added', async function () {
    return (0,_Utils_pixel_facebook__WEBPACK_IMPORTED_MODULE_2__.triggerTag)('AddPaymentInfo', {
      content_category: 'Payment Info Added',
      currency: store_currency
    });
  });
};

/***/ }),

/***/ "./dev_storeengine/pixel-integrations/google.ts":
/*!******************************************************!*\
  !*** ./dev_storeengine/pixel-integrations/google.ts ***!
  \******************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   gtag_integration: () => (/* binding */ gtag_integration)
/* harmony export */ });
/* harmony import */ var _wordpress_hooks__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/hooks */ "@wordpress/hooks");
/* harmony import */ var _wordpress_hooks__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_hooks__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _Utils_helper__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @Utils/helper */ "./dev_storeengine/utils/helper.js");
/* harmony import */ var _Utils_pixel_google__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @Utils/pixel/google */ "./dev_storeengine/utils/pixel/google.ts");
/* harmony import */ var _Utils_pixel_utils__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @Utils/pixel/utils */ "./dev_storeengine/utils/pixel/utils.ts");




const cartItemObject = (item, currency) => {
  const obj = {
    item_id: item.product_id,
    item_name: item.name,
    currency,
    discount: 0,
    price: item.price,
    quantity: item.quantity
  };
  const variations = item.variation ? Object.values(item.variation) : [];
  if (variations) {
    obj.item_variant = variations.join(' / ');
  }
  return obj;
};
const prepareCartData = function (cartInfo, currency) {
  return {
    currency,
    value: cartInfo.total,
    items: Object.values(cartInfo.cart_items).map(i => cartItemObject(i, currency))
  };
};
const gtag_integration = () => {
  // We're inside dom ready wrapper.

  const store_currency = (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.getSeGlobal)('currency_options.currency', 'USD');
  let currentSearch = '';
  (0,_wordpress_hooks__WEBPACK_IMPORTED_MODULE_0__.addAction)('storeengine.view_page.view_shop', 'se.gtag.view_shop', function ({
    page_title: item_list_name,
    products: items
  }) {
    return (0,_Utils_pixel_google__WEBPACK_IMPORTED_MODULE_2__.triggerTag)('view_item_list', {
      item_list_name,
      items
    });
  });
  (0,_wordpress_hooks__WEBPACK_IMPORTED_MODULE_0__.addAction)('storeengine.shop.after_product_filter', 'se.gtag.product_filter', function ({
    response: {
      pixel_data
    },
    payload: filterData
  }) {
    let eventName = 'view_item_list';
    if (filterData.search && filterData.search !== currentSearch) {
      currentSearch = filterData.search;
      eventName = 'search';
    }
    return (0,_Utils_pixel_google__WEBPACK_IMPORTED_MODULE_2__.triggerTag)(eventName, {
      item_list_name: pixel_data.page_title,
      items: pixel_data.products
    });
  });
  (0,_wordpress_hooks__WEBPACK_IMPORTED_MODULE_0__.addAction)('storeengine.view_page.view_product', 'se.gtag.view_product', async function (data) {
    if (!data.product) {
      return;
    }
    const {
      page_title: item_list_name,
      product,
      products: items,
      currency
    } = data;
    await (0,_Utils_pixel_google__WEBPACK_IMPORTED_MODULE_2__.triggerTag)('view_item', {
      value: product.price,
      currency,
      items: [{
        ...product,
        discount: 0,
        currency,
        quantity: 1
      }]
    }).catch();
    if (items.length) {
      await (0,_Utils_pixel_google__WEBPACK_IMPORTED_MODULE_2__.triggerTag)('view_item_list', {
        item_list_name,
        items
      }).catch();
    }
  });
  const handleCartData = function ({
    cart_info,
    currency,
    mini_cart
  }) {
    if (cart_info.is_empty) {
      return;
    }
    if (mini_cart) {
      return (0,_Utils_pixel_google__WEBPACK_IMPORTED_MODULE_2__.triggerTag)('view_cart', prepareCartData(cart_info, currency));
    }
    return (0,_Utils_pixel_google__WEBPACK_IMPORTED_MODULE_2__.triggerTag)('view_cart', {
      currency,
      value: cart_info.total,
      items: cart_info.cart_items
    });
  };
  (0,_wordpress_hooks__WEBPACK_IMPORTED_MODULE_0__.addAction)('storeengine.cart.view_cart', 'se.gtag.view_cart', handleCartData);
  (0,_wordpress_hooks__WEBPACK_IMPORTED_MODULE_0__.addAction)('storeengine.added_to_cart', 'se.gtag.added_to_cart', function (item) {
    return (0,_Utils_pixel_google__WEBPACK_IMPORTED_MODULE_2__.triggerTag)('add_to_cart', {
      currency: store_currency,
      value: item.price,
      items: [cartItemObject(item, store_currency)]
    });
  });
  (0,_wordpress_hooks__WEBPACK_IMPORTED_MODULE_0__.addAction)('storeengine.updated_cart_item_quantity', 'se.gtag.updated_cart_item_quantity', function (item) {
    return (0,_Utils_pixel_google__WEBPACK_IMPORTED_MODULE_2__.triggerTag)('add_to_cart', {
      currency: store_currency,
      value: item.price,
      items: [cartItemObject(item, store_currency)]
    });
  });
  (0,_wordpress_hooks__WEBPACK_IMPORTED_MODULE_0__.addAction)('storeengine.removed_from_cart', 'se.gtag.removed_from_cart', function (item) {
    return (0,_Utils_pixel_google__WEBPACK_IMPORTED_MODULE_2__.triggerTag)('remove_from_cart', {
      currency: store_currency,
      value: item.price,
      items: [cartItemObject(item, store_currency)]
    });
  });
  (0,_wordpress_hooks__WEBPACK_IMPORTED_MODULE_0__.addAction)('storeengine.checkout.checkout_initialized', 'se.gtag.checkout_initialized', handleCartData);
  (0,_wordpress_hooks__WEBPACK_IMPORTED_MODULE_0__.addAction)('storeengine.checkout.purchase_completed', 'se.gtag.purchase_completed', function ({
    order
  }) {
    const subscriptions = [];
    const items = order.line_items.map(item => {
      if ('subscription' === item.price_type) {
        subscriptions.push(item);
      }
      const data = {
        item_id: item.product_id + '-' + item.price_id,
        currency: order.currency,
        item_name: item.name,
        discount: 0,
        price: item.price,
        quantity: item.quantity
      };
      if (item.variation_id) {
        data.item_variant = item.meta.filter(m => m.key.startsWith('se_pa_') && m.value).map(m => m.value).join(' / ');
      }
      return data;
    });
    if (subscriptions.length > 0) {
      // @TODO subscription/trial-start event.
    }
    return (0,_Utils_pixel_google__WEBPACK_IMPORTED_MODULE_2__.triggerTag)('purchase', {
      transaction_id: order.transaction_id ? order.transaction_id : order.order_key,
      value: Number(order.total),
      tax: Number(order.total_tax),
      //shipping: Number(order.shipping_total_amount),
      currency: order.currency,
      items
    });
  });
  (0,_wordpress_hooks__WEBPACK_IMPORTED_MODULE_0__.addAction)('storeengine.checkout.checkout_updated', 'se.gtag.shipping_info_added', async function (formData) {
    if (!formData.shipping_method) {
      return;
    }
    const cartInfo = await (0,_Utils_pixel_utils__WEBPACK_IMPORTED_MODULE_3__.getCachedCartInfo)();
    if (cartInfo.is_empty) {
      return;
    }
    return (0,_Utils_pixel_google__WEBPACK_IMPORTED_MODULE_2__.triggerTag)('add_shipping_info', {
      shipping_tier: formData.shipping_method,
      ...prepareCartData(cartInfo, store_currency)
    });
  });
  (0,_wordpress_hooks__WEBPACK_IMPORTED_MODULE_0__.addAction)('storeengine.checkout.payment_info_added', 'se.gtag.payment_info_added', async function () {
    return (0,_Utils_pixel_google__WEBPACK_IMPORTED_MODULE_2__.triggerTag)('add_payment_info', prepareCartData(await (0,_Utils_pixel_utils__WEBPACK_IMPORTED_MODULE_3__.getCachedCartInfo)(), store_currency));
  });
};

/***/ }),

/***/ "./dev_storeengine/pixel-integrations/index.ts":
/*!*****************************************************!*\
  !*** ./dev_storeengine/pixel-integrations/index.ts ***!
  \*****************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   initPixelIntegrations: () => (/* binding */ initPixelIntegrations)
/* harmony export */ });
/* harmony import */ var _Utils_helper__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @Utils/helper */ "./dev_storeengine/utils/helper.js");
/* harmony import */ var _wordpress_hooks__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/hooks */ "@wordpress/hooks");
/* harmony import */ var _wordpress_hooks__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_hooks__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _google__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./google */ "./dev_storeengine/pixel-integrations/google.ts");
/* harmony import */ var _facebook__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./facebook */ "./dev_storeengine/pixel-integrations/facebook.ts");




const initPageHooks = async () => {
  await (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_0__.wait)(100);
  try {
    const sePixelData = window?.SEPixelData;
    if ((0,_Utils_helper__WEBPACK_IMPORTED_MODULE_0__.isPage)('shop') && sePixelData) {
      (0,_wordpress_hooks__WEBPACK_IMPORTED_MODULE_1__.doActionAsync)('storeengine.view_page.view_shop', sePixelData);
    }
    if ((0,_Utils_helper__WEBPACK_IMPORTED_MODULE_0__.isPage)('product') && sePixelData) {
      (0,_wordpress_hooks__WEBPACK_IMPORTED_MODULE_1__.doActionAsync)('storeengine.view_page.view_product', sePixelData);
    }

    // @TODO remove mini cart from cart & checkout page.

    if ((0,_Utils_helper__WEBPACK_IMPORTED_MODULE_0__.isPage)('cart') && sePixelData) {
      (0,_wordpress_hooks__WEBPACK_IMPORTED_MODULE_1__.doActionAsync)('storeengine.cart.view_cart', sePixelData);
    }
    if ((0,_Utils_helper__WEBPACK_IMPORTED_MODULE_0__.isPage)('checkout')) {
      (0,_wordpress_hooks__WEBPACK_IMPORTED_MODULE_1__.doActionAsync)('storeengine.checkout.checkout_initialized', sePixelData);
    }
  } catch (e) {
    if (true) {
      console.error(e); // eslint-disable-line
    }
  }
};
const initPixelIntegrations = () => {
  if ((0,_Utils_helper__WEBPACK_IMPORTED_MODULE_0__.getSeGlobal)('settings.analytics.google', false)) {
    (0,_google__WEBPACK_IMPORTED_MODULE_2__.gtag_integration)();
  }
  if ((0,_Utils_helper__WEBPACK_IMPORTED_MODULE_0__.getSeGlobal)('settings.analytics.facebook', false)) {
    (0,_facebook__WEBPACK_IMPORTED_MODULE_3__.fbq_integration)();
  }
  initPageHooks().catch();
};

/***/ }),

/***/ "./dev_storeengine/utils/currency-symbols.js":
/*!***************************************************!*\
  !*** ./dev_storeengine/utils/currency-symbols.js ***!
  \***************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/**
 * Currency Symbols.
 */

/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({
  AED: '&#x62f;.&#x625;',
  AFN: '&#x60b;',
  ALL: 'L',
  AMD: 'AMD',
  ANG: '&fnof;',
  AOA: 'Kz',
  ARS: '&#36;',
  AUD: '&#36;',
  AWG: 'Afl.',
  AZN: '&#8380;',
  BAM: 'KM',
  BBD: '&#36;',
  BDT: '&#2547;&nbsp;',
  BGN: '&#1083;&#1074;.',
  BHD: '.&#x62f;.&#x628;',
  BIF: 'Fr',
  BMD: '&#36;',
  BND: '&#36;',
  BOB: 'Bs.',
  BRL: '&#82;&#36;',
  BSD: '&#36;',
  BTC: '&#3647;',
  BTN: 'Nu.',
  BWP: 'P',
  BYR: 'Br',
  BYN: 'Br',
  BZD: '&#36;',
  CAD: '&#36;',
  CDF: 'Fr',
  CHF: '&#67;&#72;&#70;',
  CLP: '&#36;',
  CNY: '&yen;',
  COP: '&#36;',
  CRC: '&#x20a1;',
  CUC: '&#36;',
  CUP: '&#36;',
  CVE: '&#36;',
  CZK: '&#75;&#269;',
  DJF: 'Fr',
  DKK: 'kr.',
  DOP: 'RD&#36;',
  DZD: '&#x62f;.&#x62c;',
  EGP: 'EGP',
  ERN: 'Nfk',
  ETB: 'Br',
  EUR: '&euro;',
  FJD: '&#36;',
  FKP: '&pound;',
  GBP: '&pound;',
  GEL: '&#x20be;',
  GGP: '&pound;',
  GHS: '&#x20b5;',
  GIP: '&pound;',
  GMD: 'D',
  GNF: 'Fr',
  GTQ: 'Q',
  GYD: '&#36;',
  HKD: '&#36;',
  HNL: 'L',
  HRK: 'kn',
  HTG: 'G',
  HUF: '&#70;&#116;',
  IDR: 'Rp',
  ILS: '&#8362;',
  IMP: '&pound;',
  INR: '&#8377;',
  IQD: '&#x62f;.&#x639;',
  IRR: '&#xfdfc;',
  IRT: '&#x062A;&#x0648;&#x0645;&#x0627;&#x0646;',
  ISK: 'kr.',
  JEP: '&pound;',
  JMD: '&#36;',
  JOD: '&#x62f;.&#x627;',
  JPY: '&yen;',
  KES: 'KSh',
  KGS: '&#x441;&#x43e;&#x43c;',
  KHR: '&#x17db;',
  KMF: 'Fr',
  KPW: '&#x20a9;',
  KRW: '&#8361;',
  KWD: '&#x62f;.&#x643;',
  KYD: '&#36;',
  KZT: '&#8376;',
  LAK: '&#8365;',
  LBP: '&#x644;.&#x644;',
  LKR: '&#xdbb;&#xdd4;',
  LRD: '&#36;',
  LSL: 'L',
  LYD: '&#x62f;.&#x644;',
  MAD: '&#x62f;.&#x645;.',
  MDL: 'MDL',
  MGA: 'Ar',
  MKD: '&#x434;&#x435;&#x43d;',
  MMK: 'Ks',
  MNT: '&#x20ae;',
  MOP: 'P',
  MRU: 'UM',
  MUR: '&#x20a8;',
  MVR: '.&#x783;',
  MWK: 'MK',
  MXN: '&#36;',
  MYR: '&#82;&#77;',
  MZN: 'MT',
  NAD: 'N&#36;',
  NGN: '&#8358;',
  NIO: 'C&#36;',
  NOK: '&#107;&#114;',
  NPR: '&#8360;',
  NZD: '&#36;',
  OMR: '&#x631;.&#x639;.',
  PAB: 'B/.',
  PEN: 'S/',
  PGK: 'K',
  PHP: '&#8369;',
  PKR: '&#8360;',
  PLN: '&#122;&#322;',
  PRB: '&#x440;.',
  PYG: '&#8370;',
  QAR: '&#x631;.&#x642;',
  RMB: '&yen;',
  RON: 'lei',
  RSD: '&#1088;&#1089;&#1076;',
  RUB: '&#8381;',
  RWF: 'Fr',
  SAR: '&#x631;.&#x633;',
  SBD: '&#36;',
  SCR: '&#x20a8;',
  SDG: '&#x62c;.&#x633;.',
  SEK: '&#107;&#114;',
  SGD: '&#36;',
  SHP: '&pound;',
  SLL: 'Le',
  SOS: 'Sh',
  SRD: '&#36;',
  SSP: '&pound;',
  STN: 'Db',
  SYP: '&#x644;.&#x633;',
  SZL: 'E',
  THB: '&#3647;',
  TJS: '&#x405;&#x41c;',
  TMT: 'm',
  TND: '&#x62f;.&#x62a;',
  TOP: 'T&#36;',
  TRY: '&#8378;',
  TTD: '&#36;',
  TWD: '&#78;&#84;&#36;',
  TZS: 'Sh',
  UAH: '&#8372;',
  UGX: 'UGX',
  USD: '&#36;',
  UYU: '&#36;',
  UZS: 'UZS',
  VEF: 'Bs F',
  VES: 'Bs.',
  VND: '&#8363;',
  VUV: 'Vt',
  WST: 'T',
  XAF: 'CFA',
  XCD: '&#36;',
  XOF: 'CFA',
  XPF: 'XPF',
  YER: '&#xfdfc;',
  ZAR: '&#82;',
  ZMW: 'ZK'
});

/***/ }),

/***/ "./dev_storeengine/utils/helper.js":
/*!*****************************************!*\
  !*** ./dev_storeengine/utils/helper.js ***!
  \*****************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   API: () => (/* binding */ API),
/* harmony export */   IsJsonString: () => (/* binding */ IsJsonString),
/* harmony export */   StoreEngineDQ: () => (/* binding */ StoreEngineDQ),
/* harmony export */   ablocks_status: () => (/* binding */ ablocks_status),
/* harmony export */   addons: () => (/* binding */ addons),
/* harmony export */   admin_menu_lists: () => (/* binding */ admin_menu_lists),
/* harmony export */   admin_notices: () => (/* binding */ admin_notices),
/* harmony export */   admin_url: () => (/* binding */ admin_url),
/* harmony export */   ajaxurl: () => (/* binding */ ajaxurl),
/* harmony export */   assets_url: () => (/* binding */ assets_url),
/* harmony export */   camelCase: () => (/* binding */ camelCase),
/* harmony export */   capitalizeFirstLetter: () => (/* binding */ capitalizeFirstLetter),
/* harmony export */   checkout_page_url: () => (/* binding */ checkout_page_url),
/* harmony export */   convertToServerTime: () => (/* binding */ convertToServerTime),
/* harmony export */   copyToClipboard: () => (/* binding */ copyToClipboard),
/* harmony export */   countries: () => (/* binding */ countries),
/* harmony export */   countryData: () => (/* binding */ countryData),
/* harmony export */   currencies: () => (/* binding */ currencies),
/* harmony export */   currencyFormatter: () => (/* binding */ currencyFormatter),
/* harmony export */   currency_options: () => (/* binding */ currency_options),
/* harmony export */   current_user_can: () => (/* binding */ current_user_can),
/* harmony export */   current_user_id: () => (/* binding */ current_user_id),
/* harmony export */   customize_url: () => (/* binding */ customize_url),
/* harmony export */   debounce: () => (/* binding */ debounce),
/* harmony export */   decodeHtmlEntities: () => (/* binding */ decodeHtmlEntities),
/* harmony export */   enable_after_purchase_redirect: () => (/* binding */ enable_after_purchase_redirect),
/* harmony export */   fireNotify: () => (/* binding */ fireNotify),
/* harmony export */   formatCurrencyShorthand: () => (/* binding */ formatCurrencyShorthand),
/* harmony export */   formatNumberShorthand: () => (/* binding */ formatNumberShorthand),
/* harmony export */   format_currency: () => (/* binding */ format_currency),
/* harmony export */   format_price: () => (/* binding */ format_price),
/* harmony export */   generateRandomSlug: () => (/* binding */ generateRandomSlug),
/* harmony export */   generateSlug: () => (/* binding */ generateSlug),
/* harmony export */   generateUserName: () => (/* binding */ generateUserName),
/* harmony export */   generate_password: () => (/* binding */ generate_password),
/* harmony export */   getAddonActiveStatus: () => (/* binding */ getAddonActiveStatus),
/* harmony export */   getFormData: () => (/* binding */ getFormData),
/* harmony export */   getRandomInt: () => (/* binding */ getRandomInt),
/* harmony export */   getSanitizedURLParam: () => (/* binding */ getSanitizedURLParam),
/* harmony export */   getSeGlobal: () => (/* binding */ getSeGlobal),
/* harmony export */   getTagSuggestions: () => (/* binding */ getTagSuggestions),
/* harmony export */   getTranslatedStatus: () => (/* binding */ getTranslatedStatus),
/* harmony export */   getUserInitialValues: () => (/* binding */ getUserInitialValues),
/* harmony export */   get_api_route: () => (/* binding */ get_api_route),
/* harmony export */   get_assets_url: () => (/* binding */ get_assets_url),
/* harmony export */   get_currency_format: () => (/* binding */ get_currency_format),
/* harmony export */   get_route_path: () => (/* binding */ get_route_path),
/* harmony export */   handleRedirectResponse: () => (/* binding */ handleRedirectResponse),
/* harmony export */   hasOwnProperty: () => (/* binding */ hasOwnProperty),
/* harmony export */   integrations: () => (/* binding */ integrations),
/* harmony export */   invoice: () => (/* binding */ invoice),
/* harmony export */   isFunction: () => (/* binding */ isFunction),
/* harmony export */   isPage: () => (/* binding */ isPage),
/* harmony export */   isPrivateIP: () => (/* binding */ isPrivateIP),
/* harmony export */   isProInstalled: () => (/* binding */ isProInstalled),
/* harmony export */   isUndefined: () => (/* binding */ isUndefined),
/* harmony export */   isValidHttpUrl: () => (/* binding */ isValidHttpUrl),
/* harmony export */   is_ablocks_active: () => (/* binding */ is_ablocks_active),
/* harmony export */   is_admin: () => (/* binding */ is_admin),
/* harmony export */   is_pro: () => (/* binding */ is_pro),
/* harmony export */   is_rtl: () => (/* binding */ is_rtl),
/* harmony export */   ltrim: () => (/* binding */ ltrim),
/* harmony export */   makeRequest: () => (/* binding */ makeRequest),
/* harmony export */   makeRequest2: () => (/* binding */ makeRequest2),
/* harmony export */   modalFullWidthStyles: () => (/* binding */ modalFullWidthStyles),
/* harmony export */   momentFrom: () => (/* binding */ momentFrom),
/* harmony export */   namespace: () => (/* binding */ namespace),
/* harmony export */   nonce: () => (/* binding */ nonce),
/* harmony export */   noop: () => (/* binding */ noop),
/* harmony export */   notification: () => (/* binding */ notification),
/* harmony export */   numberToRoman: () => (/* binding */ numberToRoman),
/* harmony export */   number_format: () => (/* binding */ number_format),
/* harmony export */   objectToArraySelectData: () => (/* binding */ objectToArraySelectData),
/* harmony export */   parseAjaxError: () => (/* binding */ parseAjaxError),
/* harmony export */   parseRedirectResponse: () => (/* binding */ parseRedirectResponse),
/* harmony export */   payment_gateways: () => (/* binding */ payment_gateways),
/* harmony export */   plugin_root_path: () => (/* binding */ plugin_root_path),
/* harmony export */   plugin_root_url: () => (/* binding */ plugin_root_url),
/* harmony export */   prepareSavedTags: () => (/* binding */ prepareSavedTags),
/* harmony export */   prepare_admin_route_path: () => (/* binding */ prepare_admin_route_path),
/* harmony export */   prepare_term_data: () => (/* binding */ prepare_term_data),
/* harmony export */   processAjaxError: () => (/* binding */ processAjaxError),
/* harmony export */   redirectOrReload: () => (/* binding */ redirectOrReload),
/* harmony export */   renderCurrencyWithPrice: () => (/* binding */ renderCurrencyWithPrice),
/* harmony export */   renderErrorNotification: () => (/* binding */ renderErrorNotification),
/* harmony export */   renderPaymentMethod: () => (/* binding */ renderPaymentMethod),
/* harmony export */   rest_url: () => (/* binding */ rest_url),
/* harmony export */   root_path: () => (/* binding */ root_path),
/* harmony export */   root_url: () => (/* binding */ root_url),
/* harmony export */   route_path: () => (/* binding */ route_path),
/* harmony export */   rtrim: () => (/* binding */ rtrim),
/* harmony export */   runUploader: () => (/* binding */ runUploader),
/* harmony export */   safeMax: () => (/* binding */ safeMax),
/* harmony export */   site_url: () => (/* binding */ site_url),
/* harmony export */   sliceString: () => (/* binding */ sliceString),
/* harmony export */   storeengine_nonce: () => (/* binding */ storeengine_nonce),
/* harmony export */   thankyou_page: () => (/* binding */ thankyou_page),
/* harmony export */   timezone: () => (/* binding */ timezone),
/* harmony export */   toString: () => (/* binding */ toString),
/* harmony export */   trailingslashit: () => (/* binding */ trailingslashit),
/* harmony export */   ucfirst: () => (/* binding */ ucfirst),
/* harmony export */   ucwords: () => (/* binding */ ucwords),
/* harmony export */   untrailingslashit: () => (/* binding */ untrailingslashit),
/* harmony export */   uppercaseWordMatches: () => (/* binding */ uppercaseWordMatches),
/* harmony export */   useQuery: () => (/* binding */ useQuery),
/* harmony export */   user_roles: () => (/* binding */ user_roles),
/* harmony export */   wait: () => (/* binding */ wait),
/* harmony export */   webhooks: () => (/* binding */ webhooks)
/* harmony export */ });
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var axios__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! axios */ "./node_modules/axios/lib/axios.js");
/* harmony import */ var axios__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! axios */ "./node_modules/axios/index.js");
/* harmony import */ var react_router_dom__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react-router-dom */ "./node_modules/react-router/dist/index.js");
/* harmony import */ var moment__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! moment */ "moment");
/* harmony import */ var moment__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(moment__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _wordpress_html_entities__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @wordpress/html-entities */ "@wordpress/html-entities");
/* harmony import */ var _wordpress_html_entities__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_wordpress_html_entities__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var _Utils_currency_symbols__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @Utils/currency-symbols */ "./dev_storeengine/utils/currency-symbols.js");







// eslint-disable-next-line
/*global window */

const {
  admin_menu_lists,
  admin_url,
  admin_notices,
  ajaxurl,
  current_user_can,
  current_user_id,
  storeengine_nonce,
  is_admin,
  is_rtl,
  is_pro,
  namespace,
  nonce,
  addons,
  plugin_root_path,
  plugin_root_url,
  root_path,
  root_url,
  assets_url,
  rest_url,
  route_path,
  site_url,
  payment_gateways,
  checkout_page_url,
  thankyou_page,
  user_roles,
  integrations,
  currency_options,
  countries,
  currencies = [],
  timezone,
  webhooks,
  invoice,
  is_ablocks_active,
  ablocks_status,
  customize_url,
  enable_after_purchase_redirect
} = window.StoreEngineGlobal;
function noop(...args) {} // eslint-disable-line

const isProInstalled = () => !!is_pro;

/**
 *
 * @param {string|Stringable} str
 * @return {string|*} decoded string.
 *
 * @deprecated Please use decodeEntities function from '@wordpress/html-entities' package.
 *
 * Example: `import { decodeEntities } from '@wordpress/html-entities';`
 */
function decodeHtmlEntities(str) {
  if (str) {
    const txt = document.createElement('textarea');
    txt.innerHTML = str;
    return txt.value;
  }
  return str;
}

/**
 * Determine if a value is an Array
 *
 * @param {Object} val The value to test
 *
 * @return {boolean} True if value is an Array, otherwise false
 */
const {
  isArray
} = Array;
// const { getPrototypeOf } = Object;
const {
  toString,
  hasOwnProperty
} = Object.prototype;
const kindOf = (cache => thing => {
  const str = toString.call(thing);
  return cache[str] || (cache[str] = str.slice(8, -1).toLowerCase());
})(Object.create(null));
const kindOfTest = type => thing => kindOf(thing) === type.toLowerCase();
const typeOfTest = type => thing => typeof thing === type;
const instanceOfTest = object => thing => thing instanceof object;
const isA = (thing, object) => instanceOfTest(object)(thing);

/**
 * Determine if a value is undefined
 *
 * @param {*} val The value to test
 *
 * @return {boolean} True if the value is undefined, otherwise false
 */
const isUndefined = typeOfTest('undefined');

/**
 * Determine if a value is a String
 *
 * @param {*} val The value to test
 *
 * @return {boolean} True if value is a String, otherwise false
 */
const isString = typeOfTest('string');

/**
 * Determine if a value is a Function
 *
 * @param {*} val The value to test
 * @return {boolean} True if value is a Function, otherwise false
 */
const isFunction = typeOfTest('function');

/**
 * Determine if a value is a Number
 *
 * @param {*} val The value to test
 *
 * @return {boolean} True if value is a Number, otherwise false
 */
// const isNumber = typeOfTest( 'number' );

/**
 * Determine if a value is an Object
 *
 * @param {*} thing The value to test
 *
 * @return {boolean} True if value is an Object, otherwise false
 */
const isObject = thing => thing !== null && typeof thing === 'object';

/**
 * Determine if a value is a Boolean
 *
 * @param {*} thing The value to test
 * @return {boolean} True if value is a Boolean, otherwise false
 */
const isBoolean = thing => thing === true || thing === false;

/**
 * Determine if a value is a plain Object
 *
 * @param {*} val The value to test
 *
 * @return {boolean} True if value is a plain Object, otherwise false
 */
// const isPlainObject = ( val ) => {
// 	if ( kindOf( val ) !== 'object' ) {
// 		return false;
// 	}
//
// 	const prototype = getPrototypeOf( val );
// 	return (
// 		( prototype === null ||
// 			prototype === Object.prototype ||
// 			Object.getPrototypeOf( prototype ) === null ) &&
// 		! ( Symbol.toStringTag in val ) &&
// 		! ( Symbol.iterator in val )
// 	);
// };

/**
 * Determine if a value is a Date
 *
 * @param {*} val The value to test
 *
 * @return {boolean} True if value is a Date, otherwise false
 */
// const isDate = kindOfTest( 'Date' );
//
// const isAsyncFn = kindOfTest( 'AsyncFunction' );

// const isThenable = ( thing ) =>
// 	thing &&
// 	( isObject( thing ) || isFunction( thing ) ) &&
// 	isFunction( thing.then ) &&
// 	isFunction( thing.catch );

// const isPromise = ( thing ) => thing && kindOf( thing ) === 'promise' && isThenable( thing );

/**
 * Determine if a value is a URLSearchParams object
 *
 * @param {*} val The value to test
 *
 * @return {boolean} True if value is a URLSearchParams object, otherwise false
 */
const isURLSearchParams = kindOfTest('URLSearchParams');

/**
 * Get global settings data (own properties only).
 * @param {string} [path]         Dot notation path for nested objects/arrays.
 * @param {*}      [defaultValue] Value to return if path is not found.
 * @return {*} The value at the path or defaultValue / full StoreEngineGlobal object.
 */
function getSeGlobal(path, defaultValue) {
  const root = window.StoreEngineGlobal;
  if (!path) {
    return root;
  }
  const value = path.split('.').reduce((obj, key) => {
    if (obj === undefined || obj === null) {
      return undefined;
    }

    // Only access own properties
    return hasOwnProperty.call(obj, key) ? obj[key] : undefined;
  }, root);
  return value === undefined ? defaultValue : value;
}

/**
 * Check if current page is requested page.
 *
 * ### Example usage
 *
 * ```js
 * if ( isPage( 'shop' ) ) {
 *    // Do something in shop (product archive) page.
 * }
 * if ( isPage( 'product' ) ) {
 *    // Do something in single-product page.
 * }
 * if ( isPage( 'cart' ) ) {
 *    // Do something in cart page.
 * }
 * if ( isPage( 'checkout' ) ) {
 *    // Do something in checkout (new order) page.
 * }
 * if ( isPage( 'order_pay' ) ) {
 *    // Do something in checkout (order page) page.
 * }
 * ```
 *
 * @param {string} page
 * @return {boolean}
 */
const isPage = page => !!getSeGlobal('is_page.is_' + page, false);

/**
 * get Sanitized param value from current url
 *
 * @param {string} param name of the url param.
 */
const getSanitizedURLParam = param => {
  const value = new URLSearchParams(window.location.search).get(param);
  if (!value) {
    return '';
  }
  return value.replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#x27;').replace(/\//g, '&#x2F;');
};

/**
 * @param {string} str
 * @param {string} charMask
 * @return {string}
 */
const ltrim = (str, charMask = ' \n\r\t\v\0') => {
  const escaped = charMask.replace(/[-/\\^$*+?.()|[\]{}]/g, '\\$&');
  const regex = new RegExp('^[' + escaped + ']+');
  return str.replace(regex, '');
};

/**
 * @param {string} str
 * @param {string} charMask
 * @return {string}
 */
const rtrim = (str, charMask = ' \n\r\t\v\0') => {
  const escaped = charMask.replace(/[-/\\^$*+?.()|[\]{}]/g, '\\$&');
  const regex = new RegExp('[' + escaped + ']+$');
  return str.replace(regex, '');
};
const trailingslashit = str => untrailingslashit(str) + '/'; // eslint-disable-line
const untrailingslashit = str => rtrim(str, '/\\');
const get_assets_url = path => assets_url + ltrim(path.trim(), '/\\');

/**
 * Remove items from object with filter callback.
 *
 * @param {{}}       obj
 * @param {Function} filter
 * @return {{}} Return cleaned object
 */
function removeBy(obj, filter) {
  return Object.entries(obj).filter(filter).reduce((acc, [k, val]) => ({
    ...acc,
    [k]: val === Object(val) ? removeBy(val, filter) : val
  }), {});
}

/**
 * Remove undefined, null & empty ('') items from object.
 *
 * @param {{}} obj
 * @return {{}} Returns cleaned object
 */
function removeEmpty(obj) {
  return removeBy(obj, ([_, val]) => val !== null && val !== '' && !isUndefined(val) // eslint-disable-line
  );
}

/**
 * Convert plain object into URLSearchParams.
 * @param {Record<string, string | string[]>|Object} obj
 * @return {URLSearchParams} returns URLSearchParams instance created with the input object.
 */
function objectToSearchParams(obj) {
  const params = new window.URLSearchParams();
  for (const [key, value] of Object.entries(obj)) {
    if (isArray(value)) {
      for (const v of value) {
        params.append(key, v);
      }
    } else {
      params.append(key, value);
    }
  }
  return params;
}

/**
 * Convert URLSearchParams to plain object.
 *
 * @param {URLSearchParams} params
 * @return {Record<string, string | string[]>} Returns the converted object.
 */
function searchParamsToObject(params) {
  const result = {};
  for (const [key, value] of params.entries()) {
    if (key in result) {
      result[key] = isArray(result[key]) ? [...result[key], value] : [result[key], value];
    } else {
      result[key] = value;
    }
  }
  return result;
}

/**
 * Get Admin Route Path.
 *
 * @example `get_route_path({page:'storeengine-orders',status:'completed',page_no:1,perPage:10})`
 *
 * @param {string|{}|URLSearchParams} query
 * @return {string} get admin route path.
 */
const get_route_path = (query = '') => {
  if (!isURLSearchParams(query) && !isObject(query)) {
    if (isString(query) && query.startsWith('storeengine-')) {
      return `${route_path}admin.php?page=${query}`; // Dashboard sub-page.
    }
    return `${route_path}admin.php?page=storeengine`; // Fallback to dashboard.
  }
  if (!isURLSearchParams(query)) {
    if (isString(query)) {
      query = new URLSearchParams(query);
    } else if (isObject(query)) {
      query = objectToSearchParams(removeEmpty(query));
    }
  }

  // It's possible to forcefully set page=storeengine if page is not plugin dashboard or sub-page.
  // But it will make this function unusable for redirecting user to other wp-admin path.

  return `${route_path}admin.php?${query.toString()}`;
};

/**
 * Get route path with options.
 *
 * @param {string}                                   path
 * @param {AdminRouteOptions|URLSearchParams|Object} [options] // eslint-disable-line
 * @return {string} Returns admin route path
 */
const prepare_admin_route_path = (path, options = {}) => {
  if (isURLSearchParams(options)) {
    options = searchParamsToObject(options);
  }
  const {
    status = '',
    page = 1,
    per_page = 10,
    search = '',
    sub_path = '',
    ...query
  } = options;
  const prepared = {
    page: 'storeengine-' + path.replace(/^storeengine-/i, '')
  };
  if (sub_path) {
    prepared.path = sub_path;
  }
  if (status) {
    if (status !== 'all') {
      prepared.status = status;
    } else {
      prepared.status = 'all';
    }
  }
  if (page > 1) {
    prepared.page_no = page;
  }
  if (per_page && per_page !== 10) {
    prepared.perPage = per_page;
  }
  if (search) {
    prepared.search = search;
  }

  // @xxx maybe use filter.

  return get_route_path({
    ...prepared,
    ...query
  });
};

/**
 * Get API route path.
 *
 * Generate storeengine api endpoint url for correct permalink structure with optional query params.
 *
 * @example `API.post( get_api_route( 'order/12' ) )`
 *
 * Outputs:
 *
 * `http://example.com/wp-json/storeengine/v1/order/12` // Pretty permalink
 * `http://example.com/index.php?rest_route=/storeengine/v1/order/12` // Plain permalink
 *
 * @example `API.post( get_api_route( 'order/12', {context: 'edit'} ) )` OR `API.post( get_api_route( 'order/12', 'context=edit' ) )`
 *
 * Outputs:
 *
 * `http://example.com/wp-json/storeengine/v1/order/12?context=edit` // Pretty permalink
 * `http://example.com/index.php?rest_route=/storeengine/v1/order/12&context=edit` // Plain permalink
 *
 * @example `API.post( get_api_route( 'order/12', {context: 'edit', status: 'processing'} ) )` OR `API.post( get_api_route( 'order', '?context=edit&status=processing' ) )`
 *
 * Outputs:
 *
 * `http://example.com/wp-json/storeengine/v1/order/12?context=edit&status=processing` // Pretty permalink
 * `http://example.com/index.php?rest_route=/storeengine/v1/order/12&context=edit&status=processing` // Plain permalink
 *
 * @param {string}                    path
 * @param {string|{}|URLSearchParams} [params]
 * @return {string} Returns api route (path).
 */
const get_api_route = (path, params) => {
  if (!path) {
    throw new Error('API route path is required');
  }
  if (!isString(path)) {
    throw new Error('API route path must be a string.');
  }
  const route = new URL(rest_url + namespace + path);
  if (!params) {
    return route.toString();
  }
  if (!isURLSearchParams(params) && !isObject(params) && !isString(params)) {
    throw new Error('API route params must be a valid url parameter string or an object or a valid URLSearchParams instance.');
  }

  // Convert object or string into URLSearchParams.
  if (!isURLSearchParams(params)) {
    if (isString(params)) {
      params = new URLSearchParams(params);
    } else if (isObject(params)) {
      params = new URLSearchParams(removeEmpty(params));
    }
  }
  const query = new URLSearchParams([...route.searchParams, ...params]).toString();
  if (!query) {
    return route.toString();
  }
  return route.toString().split('?')[0] + '?' + query.toString();
};
const API = axios__WEBPACK_IMPORTED_MODULE_1__["default"].create({
  baseURL: rest_url,
  headers: {
    'content-type': 'application/json',
    'X-WP-Nonce': nonce
  }
});

/**
 * Country data for dropdown.
 *
 * @deprecated
 * @see utils/countries.js
 * @type {CommonDropdownOptions} // eslint-disable-line
 */
const countryData = countries ? Object.entries(countries).reduce((acc, [key, value]) => {
  acc.push({
    label: value,
    value: key
  });
  return acc;
}, []) : [];
const objectToArraySelectData = data => {
  return Object.entries(data).reduce((acc, [key, value]) => {
    acc.push({
      label: value,
      value: key
    });
    return acc;
  }, []);
};

/**
 *
 * @param {string|number} num
 * @param {number}        decimals
 * @param {string}        decimal_separator
 * @param {string}        thousands_separator
 * @return {string} Returns formatted number
 */
const number_format = (num, decimals = 0, decimal_separator = '.', thousands_separator = ',') => {
  const currencyFormatter = value => {
    const formattedNumber = new Intl.NumberFormat('en-US', {
      //minimumFractionDigits: decimals, // This rounds the int part of decimal.
      maximumFractionDigits: decimals
    });
    return formattedNumber.format(value).toString().replaceAll('.', decimal_separator).replaceAll('/', thousands_separator);
  };
  return currencyFormatter(Number(num));
};
const formatNumberShorthand = (number, precision = 2) => {
  const formatter = new Intl.NumberFormat('en-US', {
    notation: 'compact',
    compactDisplay: 'short',
    maximumFractionDigits: precision
  });
  return formatter.format(number);
};

/**
 * Format currency value.
 * @param {string|number} value
 * @return {string} Returns formatted number.
 *
 * @deprecated 1.7.1
 * @see number_format
 */
const currencyFormatter = value => {
  const currency_decimal_limit = window.StoreEngineGlobal.currency_options.currency_decimal_limit;
  const formattedNumber = new Intl.NumberFormat('en-US', {
    //minimumFractionDigits: currency_decimal_limit, // This rounds the int part of decimal.
    maximumFractionDigits: currency_decimal_limit
  });
  return formattedNumber.format(Number(value));
};
const get_currency_format = () => {
  // %1$s symbol
  // %2$s value
  // default is left no space
  // E.g. $1.99
  let format = '%1$s%2$s';
  switch (window.StoreEngineGlobal.currency_options.currency_position) {
    case 'left':
      format = '%1$s%2$s';
      break;
    case 'right':
      format = '%2$s%1$s';
      break;
    case 'left_space':
      format = '%1$s&nbsp;%2$s';
      break;
    case 'right_space':
      format = '%2$s&nbsp;%1$s';
      break;
  }
  return format;
};
const format_currency = (value, symbol) => (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.sprintf)(get_currency_format(), (0,_wordpress_html_entities__WEBPACK_IMPORTED_MODULE_5__.decodeEntities)(symbol), currencyFormatter(value));
const format_price = (value, currency) => {
  if (!currency) {
    return format_currency(value, getSeGlobal('currency_options.currency_symbol', '$'));
  }
  return format_currency(value, _Utils_currency_symbols__WEBPACK_IMPORTED_MODULE_6__["default"][currency]);
};
const renderCurrencyWithPrice = (value, symbol = true, withoutCurrency = false) => {
  const {
    currency_options: {
      currency,
      currency_symbol
    }
  } = window.StoreEngineGlobal;
  if (!symbol && !withoutCurrency) {
    return format_currency(value, currency);
  }
  if (withoutCurrency) {
    return `${currencyFormatter(value)}`;
  }
  return format_currency(value, currency_symbol);
};
const formatCurrencyShorthand = (value, symbol = true, withoutCurrency = false) => {
  const {
    currency_options: {
      currency,
      currency_symbol
    }
  } = window.StoreEngineGlobal;
  if (!symbol && !withoutCurrency) {
    return (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.sprintf)(get_currency_format(), currency, formatNumberShorthand(value));
  }
  return (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.sprintf)(get_currency_format(), currency_symbol, formatNumberShorthand(value));
};

/**
 * @deprecated
 * @param {string} type
 * @return {string|undefined} Returns payment method name.
 */
const renderPaymentMethod = type => {
  const methods = {
    bank_transfer: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Bank Transfer', 'storeengine'),
    check_payment: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Check Payment', 'storeengine'),
    cash_on_delivery: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Cash On Delivery', 'storeengine'),
    paypal: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Paypal', 'storeengine'),
    stripe: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Stripe', 'storeengine')
  };
  return methods[type];
};
const modalFullWidthStyles = {
  overlay: {
    background: 'rgba(35, 40, 45, 0.62)',
    zIndex: 9999
  },
  content: {
    top: '50%',
    left: '50%',
    right: 'auto',
    bottom: 'auto',
    width: '50%',
    marginRight: '-50%',
    padding: 0,
    transform: 'translate(-50%, -50%)'
  }
};
const generateSlug = value => {
  return value.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
};
const generateRandomSlug = (length = 3) => {
  return Math.random().toString(20).substr(2, length) + new Date().getMilliseconds();
};

/**
 * Convert datetime (input) to server timezone.
 *
 * @param {object | number | string} [date]
 * @param {string|false}             format
 * @return {moment.Moment|string} Returns moment object or formated datetime string.
 */
const convertToServerTime = (date, format = 'YYYY-MM-DD HH:mm:ss') => {
  let new_date;
  if (timezone.includes(':')) {
    new_date = moment__WEBPACK_IMPORTED_MODULE_4___default()(date).clone().utcOffset(timezone);
  } else if (timezone.includes('/')) {
    new_date = moment__WEBPACK_IMPORTED_MODULE_4___default()(date).clone().tz(timezone);
  } else {
    new_date = moment__WEBPACK_IMPORTED_MODULE_4___default()(date).utc();
  }
  if (!format || !isString(format)) {
    return new_date;
  }
  return new_date.format(format);
};

/**
 * Parse datetime string into moment object from specified format.
 * @param {string}                        date   datetime string to parse.
 * @param {string|'mysql'|'php'|'server'} format Format to parse from.
 * @return {moment.Moment} Returns moment object.
 */
const momentFrom = (date, format) => {
  if (!format || ['php', 'mysql', 'server'].includes(format)) {
    format = 'YYYY-MM-DD HH:mm:ss';
  }
  return moment__WEBPACK_IMPORTED_MODULE_4___default()(date, format);
};
const copyToClipboard = async text => {
  // Modern async API (most browsers)
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (e) {
      // fallback below
    }
  }

  // Fallback: textarea method (supports multiline)
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.style.position = 'fixed'; // avoid scroll jump
  textarea.style.opacity = '0';
  textarea.style.left = '-9999px';
  document.body.appendChild(textarea);
  textarea.focus();
  textarea.select();
  try {
    document.execCommand('copy');
    document.body.removeChild(textarea);
    return true;
  } catch (e) {
    document.body.removeChild(textarea);
    return false;
  }
};
const prepare_term_data = (terms, parentId = 0) => {
  if (!terms) {
    return [];
  }
  const data = [];
  terms.forEach(term => {
    if (parseInt(term?.parent) === parseInt(parentId)) {
      const updatedTerm = {
        ...term,
        children: prepare_term_data(terms, term.id)
      };
      data.push(updatedTerm);
    }
  });
  return data;
};
const getTagSuggestions = data => {
  return data && data.reduce(function (acc, item) {
    acc.push(item.name);
    return acc;
  }, []);
};
const prepareSavedTags = (data, values) => {
  if (values && data) {
    return data.reduce(function (acc, item) {
      if (values.includes(item.id)) {
        acc.push(item.name);
        return acc;
      }
      return acc;
    }, []);
  }
  return [];
};
const IsJsonString = str => {
  try {
    JSON.parse(str);
  } catch (e) {
    return false;
  }
  return true;
};
const getUserInitialValues = data => {
  if (data) {
    const {
      first_name,
      last_name,
      profile_photo,
      cover_photo,
      phone_number,
      designation,
      bio,
      website_url,
      github_url,
      facebook_url,
      twitter_url,
      linkedin_url
    } = data?.storeengine_meta;
    return {
      first_name,
      last_name,
      storeengine_profile_photo: profile_photo,
      storeengine_cover_photo: cover_photo,
      storeengine_phone_number: phone_number,
      storeengine_profile_designation: designation,
      storeengine_profile_bio: bio,
      storeengine_website_url: website_url,
      storeengine_github_url: github_url,
      storeengine_facebook_url: facebook_url,
      storeengine_twitter_url: twitter_url,
      storeengine_linkedin_url: linkedin_url
    };
  }
};
const generateUserName = item => {
  if (item?.first_name || item?.last_name) {
    return item.first_name + ' ' + item.last_name;
  }
  return item?.user_nicename;
};

/**
 *
 * @param {'error'|'info'|'warning'|'success'} type
 * @return {string} Returns icon class based on notification type.
 */
const getIconClass = type => {
  switch (type) {
    case 'success':
      return 'notify-success';
    case 'warning':
      return 'notify-warning';
    case 'error':
      return 'notify-error';
    case 'info':
    default:
      return 'notify-information';
  }
};

/**
 * Shows Notification toast.
 *
 * @param {string|[{code:string,message:string}]|{code:string,message:string}} message Message to show.
 * @param {'error'|'info'|'warning'|'success'}                                 [type]  [Optional] Notification type. Default type is `info`
 * @param {number}                                                             closeIn wait before auto close (ms).
 */
const notification = (message, type = 'info', closeIn = 5000) => {
  let timer = null;
  closeIn = Math.abs(closeIn || 5000);
  if (!message) {
    return;
  }
  type = ['success', 'warning', 'error', 'info'].includes(type) ? type : 'info';
  const closeHandler = e => {
    if (e) {
      e.preventDefault();
    }
    notificationDiv.remove();
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
  };
  const checkInterval = () => {
    closeIn -= 1000;
    if (closeIn <= 0) {
      closeHandler();
    }
  };
  const notificationDiv = document.createElement('div');
  notificationDiv.className = `storeengine-notification storeengine-notification--dashboard storeengine-notification--${type}`;
  notificationDiv.style.boxShadow = '3px 3px 8px -2px rgba(29, 35, 39,0.63)';
  notificationDiv.setAttribute('aria-live', 'polite');
  notificationDiv.onmouseenter = () => clearInterval(timer);
  notificationDiv.onmouseleave = () => timer = setInterval(checkInterval, 1000);
  const messageParagraph = document.createElement('div');
  messageParagraph.className = 'storeengine-notification__message';
  messageParagraph.style.gap = '10px';
  if (isArray(message) && message[0].code && message[0].message) {
    if (message.length === 1) {
      message = message[0].message;
    } else {
      const errors = [...message];
      message = '<ul class="storeengine-m-0" style="padding-left:1rem;">';
      for (const err of errors) {
        message += `<li><label class="error-msg" for="${err.code}">${err.message}</label></li>`;
      }
      message += '</ul>';
    }
  } else if (message?.error?.message) {
    message = message?.error.message;
  }
  const icon = `<span class="storeengine-icon storeengine-icon--${getIconClass(type)}" style="margin-top:5px;font-size:20px"></span>`;
  if (message.includes('<') && (message.includes('</') || message.includes('/>'))) {
    message = icon + message;
  } else {
    message = icon + '<p class="storeengine-m-0">' + message + '</p>';
  }
  messageParagraph.innerHTML = message;
  notificationDiv.appendChild(messageParagraph);
  const closeButton = document.createElement('button');
  closeButton.className = 'storeengine-btn storeengine-btn--bg-transparent';
  closeButton.style.background = 'transparent';
  closeButton.style.position = 'absolute';
  closeButton.style.top = '8px';
  closeButton.style.right = '8px';
  closeButton.style.padding = 0;
  closeButton.setAttribute('data-suffix', 'close-notification');
  closeButton.setAttribute('aria-label', (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Close', 'storeengine'));
  closeButton.innerHTML = `<span class="storeengine-icon storeengine-icon--close" style="display:flex;" aria-hidden="true"></span>`;
  closeButton.onclick = closeHandler;
  notificationDiv.appendChild(closeButton);
  timer = setInterval(checkInterval, 1000);
  document.body.appendChild(notificationDiv);
  try {
    const links = document.querySelectorAll('.storeengine-notification__message a');
    for (const idx in links) {
      if (links[idx].href && '#' !== links[idx].href) {
        links[idx].target = '_blank';
      }
    }
  } catch (er) {}
};
const parseAjaxError = error => {
  let message = error;
  if (error instanceof Error) {
    message = error.message;
    // noinspection JSUnresolvedReference
    // If Axios error and server sends error details.
    if (error.isAxiosError) {
      if (error?.response?.data?.message) {
        message = error.response.data.message;
      } else if (error?.response?.data?.data) {
        message = error?.response?.data?.data;
      }
    }
  }
  return message;
};

/**
 * Display Error message with notification toast.
 *
 * @param {Error | AxiosError | string} error
 * @param {number}                      closeIn
 */
const renderErrorNotification = (error, closeIn = 5000) => {
  notification(parseAjaxError(error), 'error', closeIn);
};
const isValidHttpUrl = string => {
  let url;
  try {
    url = new URL(string);
  } catch (_) {
    return false;
  }
  return url.protocol === 'http:' || url.protocol === 'https:';
};
const parseRedirectResponse = response => {
  if (isA(response, URL)) {
    return response.toString();
  }
  if (typeof response === 'string' && isValidHttpUrl(response)) {
    return response;
  }
  if (typeof response === 'object') {
    const {
      redirect,
      redirect_to
    } = response;
    if (redirect && isValidHttpUrl(redirect)) {
      return redirect;
    }
    if (redirect_to && isValidHttpUrl(redirect_to)) {
      return redirect_to;
    }
  }
  return false;
};

/**
 * Handle response contains url backend suggesting redirecting the user to.
 *
 * @param {string|Object|URL} response
 * @param {number}            sleep    Wait/sleep before redirect.
 * @return {Promise<void>}
 */
const handleRedirectResponse = async (response, sleep = 1000) => {
  if (sleep) {
    await wait(sleep);
  }
  const url = parseRedirectResponse(response);
  if (url) {
    window.location.href = url;
  }
};

/**
 * Handle response contains url backend suggesting redirecting the user to.
 * If url not present in response, than reload the page.
 *
 * @param {string|Object|URL} response
 * @param {number}            sleep
 * @return {Promise<void>}
 */
const redirectOrReload = async (response, sleep = 1000) => {
  if (sleep) {
    await wait(sleep);
  }
  const url = parseRedirectResponse(response);
  if (url) {
    window.location.href = url;
    return;
  }
  window.location.reload();
};

/**
 * Prepare request payload with FormData.
 *
 * @deprecated Use `toFormData` from axios which can transform nested object into proper
 *             FormData and submit without having to use `Content-Type: application/json` header.
 * @see axios.toFormData()
 *
 * @param {string}  action   Form action (wp-ajax action).
 * @param {Object}  payload  Form data object.
 * @param {string}  [suffix] Hook suffix for the action.
 * @param {boolean} [isRaw]  Send raw object (E.G. File object) or apply `JSON.stringify`.
 *                           Default is false, stringify nested object.
 * @return {FormData} Prepared form data.
 */
const preparePayload = (action, payload = {}, suffix = '', isRaw = false) => {
  // eslint-disable-line
  const form_data = new FormData();
  form_data.append('action', `storeengine${suffix}/${action}`);
  if (!payload.security) {
    form_data.append('security', storeengine_nonce);
  }
  for (const key in payload) {
    const value = payload[key];
    if (!isRaw && typeof value === 'object' && value !== null) {
      form_data.append(key, JSON.stringify(value));
    } else {
      form_data.append(key, value);
    }
  }
  return form_data;
};

/**
 * Make AxiosError object.
 *
 * @param {string}              message
 * @param {axios.AxiosResponse} response
 * @param {string}              code
 * @return {AxiosError} Returns axios Error object.
 */
const makeAxiosError = (message, response, code = 'UNKNOWN') => {
  return new axios__WEBPACK_IMPORTED_MODULE_2__.AxiosError(message, 'ERR_' + (code ? code : 'UNKNOWN'), response.config, response.request, response);
};

/**
 * Process ajax error data and throw error.
 *
 * @template T Object with {code: string, message:string}
 *
 * @param {string|T|[T]}        data
 * @param {axios.AxiosResponse} response
 *
 * @throws {Error|AxiosError}
 */
const processAjaxError = (data, response) => {
  if ('string' === typeof data) {
    throw new Error(data);
  }
  if (data && 'object' === typeof data && data?.message) {
    const error = new Error(data.message);
    if (data?.code) {
      error.code = data.code;
    }
    throw error;
  }
  if (data && isArray(data) && data.length && data[0].code && data[0].message) {
    if (1 === data.length) {
      const error = new Error(data[0].message);
      error.code = data[0].code;
      throw error;
    } else {
      const errors = [...data];
      const codes = [];
      let message = '<ul class="storeengine-m-0" style="padding-left:1rem;">';
      for (const err of errors) {
        codes.push(err.code);
        message += `<li id="error-${err.code}">${err.message}</li>`;
      }
      message += '</ul>';
      throw makeAxiosError(message, response, codes.join('.'));
    }
  }
  throw new Error((0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Something went wrong. Please try again after sometime.', 'storeengine'));
};

/**
 * Send post request to WP ajax endpoint action.
 *
 * @deprecated use makeRequest2
 * @see makeRequest2
 *
 * @param {string} action        Ajax Action name.
 * @param {Object} payload       Payload data
 * @param {null}   [deprecated]  Optional. If true will not stringify nested object. Default false (stringify nested object).
 * @param {null}   [deprecated2] Optional. Suffix for plugin slug.
 * @return {Promise<axios.AxiosResponse>} Returns axios response object.
 */
const makeRequest = async (action, payload = {}, deprecated = null, deprecated2 = null) => {
  if (isBoolean(deprecated)) {
    // eslint-disable-next-line
    console.warn(`Function \`makeRequest\` was called with \`isRaw\` argument which is deprecated.`);
  }
  payload.action = `storeengine/${action}`;
  if (isString(deprecated2)) {
    // eslint-disable-next-line
    console.warn(`Function \`makeRequest\` was called with \`suffix\` argument which is deprecated.`);
    payload.action = `storeengine${deprecated2}/${action}`;
  }
  if (!payload.security) {
    payload.security = storeengine_nonce;
  }
  const response = await axios__WEBPACK_IMPORTED_MODULE_1__["default"].post(ajaxurl, (0,axios__WEBPACK_IMPORTED_MODULE_2__.toFormData)(payload));
  if (!response.data.success) {
    processAjaxError(response.data.data, response);
  }
  return response;
};

/**
 * Send post request to WP ajax endpoint action.
 *
 * Send post request and throw if success false, enhancing error handling.
 *
 * @param {string|false|null|undefined} action        Ajax Action name. Action will be get suffixed by the plugin slug.
 *                                                    To use custom action set it empty or false, and set action inside payload.
 * @param {Object}                      payload       Payload data
 * @param {null}                        [deprecated]  Optional. If true will not stringify nested object. Default false (stringify nested object).
 * @param {null}                        [deprecated2] Optional. Suffix for plugin slug.
 * @return {Promise<any>} Returns response data.
 * @throws {Error|AxiosError}
 */
const makeRequest2 = async (action, payload = {}, deprecated = null, deprecated2 = null) => {
  if (isBoolean(deprecated)) {
    // eslint-disable-next-line
    console.warn(`Function \`makeRequest2\` was called with \`isRaw\` argument which is deprecated.`);
  }
  if (action) {
    payload.action = `storeengine/${action}`;
    if (isString(deprecated2)) {
      // eslint-disable-next-line
      console.warn(`Function \`makeRequest2\` was called with \`suffix\` argument which is deprecated.`);
      payload.action = `storeengine${deprecated2}/${action}`;
    }
  }
  if (!payload.security) {
    payload.security = storeengine_nonce;
  }
  if (!payload.action) {
    throw new Error('Action is not defined for the request');
  }
  const response = await axios__WEBPACK_IMPORTED_MODULE_1__["default"].post(ajaxurl, (0,axios__WEBPACK_IMPORTED_MODULE_2__.toFormData)(payload));
  const {
    data: {
      success,
      data
    }
  } = response;
  if (!success) {
    processAjaxError(data, response);
  }
  return data;
};
const safeMax = (...n) => {
  const num = [];
  for (const x of n) {
    if (!isNaN(x) || isFinite(x)) {
      num.push(x);
    }
  }
  return Math.max(...num);
};

/**
 * @deprecated use useLocationQuery from `@Hooks` E.g. `import { useLocationQuery } from '@Hooks';`
 * @see useLocationQuery
 * @return {module:url.URLSearchParams} returns URLSearchParams.
 */
const useQuery = () => {
  return new URLSearchParams((0,react_router_dom__WEBPACK_IMPORTED_MODULE_3__.useLocation)().search);
};
const debounce = (callback, wait) => {
  let timeout;
  return (...args) => {
    clearTimeout(timeout);
    timeout = setTimeout(function () {
      callback.apply(this, args);
    }, wait);
  };
};

/**
 * @param {string} message
 * @param {string} type
 * @param {string} position
 * @deprecated use ssr.notification()
 */
const fireNotify = (message, type = '', position = 'top-right') => {
  // eslint-disable-line
  notification(type, message);
  // eslint-disable-next-line
  console.warn('`fireNotify` is deprecated, use `ssr.notification` instead.');
};
const runUploader = (config = {}, isMulti = false) => {
  return new Promise(resolve => {
    let frame; // eslint-disable-line
    // If the media frame already exists, reopen it.
    if (frame) {
      frame.open();
      return;
    }
    config = {
      attachment_id: 0,
      title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Select or Upload Media', 'storeengine'),
      button_text: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Use this media', 'storeengine'),
      ...config
    };
    const {
      title,
      button_text,
      attachment_id
    } = config;
    delete config.title;
    delete config.button_text;
    delete config.attachment_id;

    // @see wp-admin/js/site-icon.js for cropping support.

    // Create a new media frame
    frame = wp.media({
      title,
      button: {
        text: button_text
      },
      multiple: isMulti,
      // Set to true to allow multiple files to be selected
      ...config
    });
    if (attachment_id) {
      frame.on('open', function () {
        const selection = frame.state().get('selection');
        const attachment = wp.media.attachment(attachment_id);
        attachment.fetch();
        selection.add(attachment ? [attachment] : []); // Pre-select the attachment
      });
    }

    // When an image is selected in the media frame...
    frame.on('select', function () {
      const selection = frame.state().get('selection');
      const selected = isMulti ? selection.toArray().map(item => item.toJSON()) : selection.first().toJSON();
      resolve(selected);
    });

    // Finally, open the modal on click
    frame.open();
  });
};
const sliceString = (text, length = 20, more = '...') => {
  if (!text || text.length < length) {
    return text;
  }
  return text.slice(0, length).replace(/(^[\s]+|[\s]+$)/g, '') + more;
};
const statusLabel = {
  publish: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Published', 'storeengine'),
  submitted: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Submitted', 'storeengine'),
  pending: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Pending', 'storeengine'),
  draft: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Draft', 'storeengine'),
  trash: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Trash', 'storeengine'),
  completed: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Completed', 'storeengine'),
  approved: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Approve', 'storeengine'),
  processing: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Processing', 'storeengine'),
  cancel: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Cancel', 'storeengine'),
  private: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Private', 'storeengine'),
  pass: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Pass', 'storeengine'),
  passed: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Passed', 'storeengine'),
  success: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Success', 'storeengine'),
  answered: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Answered', 'storeengine'),
  active: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Active', 'storeengine'),
  expired: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Expired', 'storeengine'),
  running: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Running', 'storeengine'),
  rejected: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Rejected', 'storeengine'),
  failed: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Failed', 'storeengine'),
  paid: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Paid', 'storeengine'),
  payment_confirmed: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Payment Confirmed', 'storeengine'),
  pending_payment: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Pending Payment', 'storeengine'),
  cancelled: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Cancelled', 'storeengine')
};
const getTranslatedStatus = status => statusLabel[status];
const getAddonActiveStatus = (allAddons, addonName, isPro = false) => {
  // if pro is inactive
  if (isPro && !is_pro) {
    return false;
  }
  return hasOwnProperty.call(allAddons, addonName) && allAddons[addonName];
};
const capitalizeFirstLetter = (string = '') => {
  const cleanedString = string.replace(/_/g, ' ');
  return cleanedString.charAt(0).toUpperCase() + cleanedString.slice(1);
};
function ucfirst(str) {
  return !str ? '' : str.charAt(0).toUpperCase() + str.slice(1);
}
function ucwords(str) {
  return !str ? '' : str.split(' ').map(ucfirst).join(' ');
}
function uppercaseWordMatches(str, words) {
  // Escape regex special chars and join with word boundaries
  const pattern = new RegExp(`\\b(${words.map(w => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})\\b`, 'gi');
  return str.replace(pattern, match => match.toUpperCase());
}

/**
 * Check if an IP address is in a private/local range.
 * Works for IPv4 only.
 *
 * @param {string} ip - The IPv4 address (e.g., "192.168.1.1").
 * @return {boolean} - True if private, false if public.
 */
function isPrivateIP(ip) {
  const parts = ip.split('.').map(Number);
  if (parts.length !== 4 || parts.some(isNaN)) {
    return false;
  }
  const [a, b] = parts;
  return a === 10 ||
  // 10.0.0.0 – 10.255.255.255
  a === 172 && b >= 16 && b <= 31 ||
  // 172.16.0.0 – 172.31.255.255
  a === 192 && b === 168 ||
  // 192.168.0.0 – 192.168.255.255
  a === 127 ||
  // 127.0.0.0 – 127.255.255.255 (loopback)
  a === 169 && b === 254 // 169.254.0.0 – 169.254.255.255 (link-local)
  ;
}
const numberToRomanLookup = {
  M: 1000,
  CM: 900,
  D: 500,
  CD: 400,
  C: 100,
  XC: 90,
  L: 50,
  XL: 40,
  X: 10,
  IX: 9,
  V: 5,
  IV: 4,
  I: 1
};
const numberToRoman = num => {
  let roman = '';
  for (const i in numberToRomanLookup) {
    const q = Math.floor(num / numberToRomanLookup[i]);
    num -= q * numberToRomanLookup[i];
    roman += i.repeat(q);
  }
  return roman;
};

/**
 * Returns a random integer between min (inclusive) and max (inclusive).
 * The value is no lower than min (or the next integer greater than min
 * if min isn't an integer) and no greater than max (or the next integer
 * lower than max if max isn't an integer).
 * Using Math.round() will give you a non-uniform distribution!
 *
 * @see https://stackoverflow.com/a/1527820/3423996
 *
 * @param {number} min
 * @param {number} max
 * @return {number} random inteser between min & max.
 */
function getRandomInt(min, max) {
  min = Math.ceil(min);
  max = Math.floor(max);
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Generates a random password drawn from the defined set of characters.
 *
 * @param {number}  length              Optional. The length of password to generate. Default 12.
 * @param {boolean} special_chars       Optional. Whether to include standard special characters.
 *                                      Default true.
 * @param {boolean} extra_special_chars Optional. Whether to include other special characters.
 *                                      Used when generating secret keys and salts. Default false.
 * @return {string} The random password.
 */
function generate_password(length = 12, special_chars = true, extra_special_chars = false) {
  let password = '';
  let chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  if (special_chars) {
    chars += '!@#$%^&*()';
  }
  if (extra_special_chars) {
    chars += '-_[]{}<>~`+=,.;:/?|';
  }
  while (password.length < length) {
    const rand = getRandomInt(0, chars.length - 1);
    password += chars.substring(rand + 1, rand);
  }
  return password;
}

/**
 * Wait/Sleep util.
 *
 * @param {number} sleep wait/sleep time in ms.
 * @return {Promise<void>}
 */
const wait = sleep => new Promise(resolve => setTimeout(resolve, sleep));

/**
 *
 * @param {string|HTMLElement|Node|window|object|undefined|null} selector
 * @param {HTMLElement}                                          context
 * @return {HTMLElement[]|[]} Normalized element array.
 */
const normalizeElements = (selector, context) => {
  if (isUndefined(selector) || null === selector) {
    return [];
  }
  if (isString(selector)) {
    return Array.from(context.querySelectorAll(selector));
  }

  // eslint-disable-next-line
  if (selector instanceof Node || selector.nodeType) {
    return [selector];
  }

  // eslint-disable-next-line
  if (selector instanceof NodeList || Array.isArray(selector)) {
    return Array.from(selector);
  }
  if (selector === selector.window) {
    return [selector];
  }
  return [];
};
const acceptData = function (node) {
  // eslint-disable-line
  if (!node) {
    return false;
  }

  // Accepts only:
  //  - Node
  //    - Node.ELEMENT_NODE
  //    - Node.DOCUMENT_NODE
  //  - Object
  //    - Any
  return node.nodeType === 1 || node.nodeType === 9 || !+node.nodeType;
};

// Matches dashed string for camelizing
const rmsPrefix = /^-ms-/;
const rdashAlpha = /-([a-z])/g;
const rnothtmlwhite = /[^\x20\t\r\n\f]+/g;

// Used by camelCase as callback to replace()
function fcamelCase(_all, letter) {
  return letter.toUpperCase();
}

// Convert dashed to camelCase; used by the css and data modules
// Support: IE <=9 - 11, Edge 12 - 15
// Microsoft forgot to hump their vendor prefix (trac-9572)
function camelCase(string) {
  return string.replace(rmsPrefix, 'ms-').replace(rdashAlpha, fcamelCase);
}
function toKebabCase(str) {
  return str.replace(/([A-Z])/g, '-$1').toLowerCase();
}
const getFormData = form => Object.fromEntries(new FormData(form.get(0)));
const siblings = function (n, elem) {
  const matched = [];
  for (; n; n = n.nextSibling) {
    if (n.nodeType === 1 && n !== elem) {
      matched.push(n);
    }
  }
  return matched;
};
const propFix = {
  for: 'htmlFor',
  class: 'className'
};
['tabIndex', 'readOnly', 'maxLength', 'cellSpacing', 'cellPadding', 'rowSpan', 'colSpan', 'useMap', 'frameBorder', 'contentEditable'].forEach(function (attr) {
  propFix[attr.toLowerCase()] = attr;
});
const _eventRegistry = new WeakMap();

/**
 * A lightweight utility inspired by jQuery for DOM manipulation, event handling,
 * and traversal using modern JavaScript. Designed for internal StoreEngine use.
 *
 * ### Example usage:
 *
 * ```js
 * // Select elements and add a class
 * StoreEngineDQ('.btn').addClass('active');
 *
 * // Set input value
 * StoreEngineDQ('input.name').val('John');
 *
 * // Event delegation: handle 'change' or 'keyup' on .input-field
 * StoreEngineDQ(document).on('change keyup', '.input-field', function(e) {
 *   console.log('Input value:', this.value);
 * });
 *
 * // Chain multiple DOM operations
 * StoreEngineDQ('.box')
 *   .css('color', 'red')
 *   .addClass('highlight')
 *   .html('<strong>Updated</strong>');
 *
 * // Data attribute manipulation
 * StoreEngineDQ('#user').data('role', 'admin');
 * console.log(StoreEngineDQ('#user').data('role')); // "admin"
 *
 * // DOM traversal
 * StoreEngineDQ('.item').closest('.container').addClass('active');
 *
 * // Iterate over matched elements
 * StoreEngineDQ('.my-input').each(function(index, el) {
 *   console.log('Index:', index);
 *   console.log('Element value:', el.value);
 *   console.log('This value:', this.value);
 * });
 * ```
 *
 * @param {string|HTMLElement|NodeList|Array<HTMLElement>} selector           - A CSS selector string, single HTMLElement, NodeList, or array of elements.
 * @param {Document|HTMLElement}                           [context=document] - Context to query from; defaults to `document`.
 *
 * @return {StoreEngineDQ} Returns SEDQ object similar to jQuery.
 */
const StoreEngineDQ = (selector, context = document) => {
  const elements = normalizeElements(selector, context);
  return {
    elements,
    get length() {
      return this.elements.length;
    },
    exists() {
      return this.length > 0;
    },
    /**
     * Attach event.
     *
     * @param {string}                         events           - Event name(s), e.g., 'click' or 'input change'.
     * @param {(string|function(Event): void)} targetOrListener - A CSS selector for delegation or a direct event listener.
     * @param {function(Event): void}          [listener]       - Event listener function (only needed if the second argument is a selector).
     * @return {this} returns current instance.
     */
    on(events, targetOrListener, listener) {
      const eventList = events.split(/\s+/);
      this.elements.forEach(el => {
        eventList.forEach(event => {
          var _elEvents$event;
          let handler;
          if (typeof targetOrListener === 'string') {
            handler = function (e) {
              const delegateTarget = e.target.closest(targetOrListener);
              if (delegateTarget && el.contains(delegateTarget)) {
                listener.call(delegateTarget, e);
              }
            };
          } else {
            handler = targetOrListener;
          }
          el.addEventListener(event, handler);

          // Store in registry
          const elEvents = _eventRegistry.get(el) || {};
          (_elEvents$event = elEvents[event]) !== null && _elEvents$event !== void 0 ? _elEvents$event : elEvents[event] = [];
          elEvents[event].push({
            original: listener || targetOrListener,
            elSelector: typeof targetOrListener === 'string' ? targetOrListener : null,
            handler
          });
          _eventRegistry.set(el, elEvents);
        });
      });
      return this;
    },
    /**
     * Detach event listener(s).
     *
     * @param {string}                         [events]           - Event name(s), e.g., 'click' or 'input change'.
     * @param {(string|function(Event): void)} [delegateSelector] - A CSS selector for delegation or the listener function.
     * @param {function(Event): void}          [listener]         - The event listener function (required if second argument is a selector).
     * @return {this} returns current instance.
     */
    off(events, delegateSelector, listener) {
      const allArgsMissing = arguments.length === 0;
      this.elements.forEach(el => {
        const /** @member {Object} */elEvents = _eventRegistry.get(el);
        if (!elEvents) {
          return;
        }
        const eventList = allArgsMissing ? Object.keys(elEvents) : events.split(/\s+/);
        eventList.forEach(event => {
          const handlers = elEvents[event];
          if (!handlers) {
            return;
          }

          // Remove matching handlers
          elEvents[event] = handlers.filter(({
            handler,
            original,
            elSelector
          }) => {
            const matches = allArgsMissing || arguments.length === 1 ||
            // just events → remove all for this event
            typeof delegateSelector === 'function' && original === delegateSelector || typeof delegateSelector === 'string' && listener && elSelector === delegateSelector && original === listener;
            if (matches) {
              el.removeEventListener(event, handler);
            }
            return !matches;
          });

          // Clean up
          if (elEvents[event].length === 0) {
            delete elEvents[event];
          }
        });
        if (Object.keys(elEvents).length === 0) {
          _eventRegistry.delete(el);
        }
      });
      return this;
    },
    trigger(events, args) {
      const eventList = events.split(/\s+/);
      const {
        bubbles = true,
        cancelable = true,
        ...detail
      } = args || {};
      this.elements.forEach(el => {
        eventList.forEach(eventName => {
          let event;
          if (Object.keys(detail).length > 0) {
            event = new CustomEvent(eventName, {
              bubbles,
              cancelable,
              detail
            });
          } else {
            // Use standard Event for better compatibility with native listeners
            event = new Event(eventName, {
              bubbles,
              cancelable
            });
          }
          el.dispatchEvent(event);

          // Trigger native method if it exists and wasn't prevented
          // Note: Some native methods (like click) may fire another event.
          if (!event.defaultPrevented && typeof el[eventName] === 'function' && ['click', 'focus', 'blur', 'submit', 'select'].includes(eventName)) {
            el[eventName]();
          }
        });
      });
      return this;
    },
    /*css( property, value ) {
     if ( isUndefined( value ) ) {
    return this.elements[0]?.style[property];
     }
      this.elements.forEach( element => {
    if ( element.style ) {
      element.style[property] = value;
    }
     } );
      return this;
    },*/

    css(property, value) {
      const setStyle = (el, prop, val) => {
        if (!el || !el.style) {
          return;
        }
        const camelProp = camelCase(prop);
        el.style[camelProp] = val === null || val === '' ? '' : val;
      };

      // If first argument is an object → set multiple properties
      if (isObject(property)) {
        this.elements.forEach(element => {
          for (const key in property) {
            if (hasOwnProperty.call(property, key)) {
              setStyle(element, key, property[key]);
            }
          }
        });
        return this;
      }

      // GETTER (css('color'))
      if (isUndefined(value)) {
        const element = this.elements?.[0];
        if (!element) {
          return undefined;
        }
        const inline = element.style[camelCase(property)];

        // If inline style isn't set, return computed style
        if (!inline) {
          return window.getComputedStyle(element)[toKebabCase(property)];
        }
        return inline;
      }

      // SETTER (css('color', 'red'))
      this.elements.forEach(element => {
        setStyle(element, property, value);
      });
      return this;
    },
    addClass(className) {
      this.elements.forEach(el => el.classList?.add(className));
      return this;
    },
    removeClass(className) {
      this.elements.forEach(el => el.classList?.remove(className));
      return this;
    },
    /**
     * Toggle class
     * @param {string}  className
     * @param {boolean} [force]
     * @return {this} return current instance.
     */
    toggleClass(className, force) {
      this.elements.forEach(el => el.classList?.toggle(className, force));
      return this;
    },
    hasClass(className) {
      let elem,
        i = 0;
      while (elem = this.elements[i++]) {
        if (elem.nodeType === 1 && elem.classList.contains(className)) {
          return true;
        }
      }
      return false;
    },
    append(content) {
      if (!content) {
        return this;
      }
      let nodesToAppend = [];

      // Case 1: HTML string → convert to DOM nodes
      if (typeof content === 'string') {
        const template = document.createElement('template');
        template.innerHTML = content.trim();
        nodesToAppend = Array.from(template.content.childNodes);
      }
      // Case 2: Single HTMLElement
      else if (content instanceof HTMLElement) {
        nodesToAppend = [content];
      }
      // Case 3: NodeList or Array of HTMLElements
      else if (content instanceof NodeList || Array.isArray(content)) {
        nodesToAppend = Array.from(content);
      }
      // Case 4: SEQuery instance
      else if (content instanceof StoreEngineDQ) {
        nodesToAppend = content.elements;
      }

      // Append to each matched element
      this.elements.forEach((target, index) => {
        nodesToAppend.forEach(node => {
          // Clone if appending to more than one parent
          const toInsert = index === 0 ? node : node.cloneNode(true);
          target.appendChild(toInsert);
        });
      });
      return this;
    },
    html(content) {
      if (content !== undefined) {
        this.elements.forEach(el => el.innerHTML = content);
        return this;
      }
      return this.elements[0]?.innerHTML;
    },
    remove(selector) {
      // eslint-disable-line
      if (selector === undefined) {
        return this.each((_, el) => el.remove());
      }
      return this.find(selector).each((_, el) => el.remove());
    },
    text(content) {
      var _this$elements$0$inne;
      if (content !== undefined) {
        this.elements.forEach(el => el.innerText = content);
        return this;
      }
      return (_this$elements$0$inne = this.elements[0]?.innerText) !== null && _this$elements$0$inne !== void 0 ? _this$elements$0$inne : '';
    },
    val(value) {
      if (value !== undefined) {
        this.elements.forEach(el => {
          if ('value' in el) {
            el.value = value;
          }
        });
        return this;
      }
      return this.elements[0]?.value;
    },
    prop(prop, value) {
      if (value !== undefined) {
        this.elements.forEach(el => {
          // Don't get/set properties on text, comment and attribute nodes
          if ([3, 8, 2].includes(el.nodeType)) {
            return;
          }
          if (prop in el) {
            el[propFix[prop] || prop] = value;
          }
        });
        return this;
      }
      return this.elements[0][propFix[prop] || prop];
    },
    removeProp(name) {
      return this.each(function () {
        delete this[propFix[name] || name];
      });
    },
    attr(attrName, value) {
      if (value !== undefined) {
        if (value === null) {
          return this.removeAttribute(attrName);
        }
        this.elements.forEach(el => el.setAttribute(propFix[attrName] || attrName, value));
        return this;
      }
      return this.elements[0]?.getAttribute(propFix[attrName] || attrName);
    },
    removeAttr(attrName) {
      const attrNames = attrName && attrName.match(rnothtmlwhite);
      if (!attrNames.length) {
        return this;
      }
      this.elements.forEach(el => {
        if (el.nodeType === 1) {
          attrNames.forEach(name => {
            el.removeAttribute(propFix[name] || name);
          });
        }
      });
      return this;
    },
    data(key, value) {
      let data;
      if (!this.elements.length) {
        return data;
      }
      if (key === undefined) {
        return this.elements[0]?.dataset;
      }
      if (key.indexOf('data-') === 0) {
        key = key.slice(5);
      }
      key = camelCase(key);
      if (value !== undefined) {
        this.elements.forEach(el => el.dataset[key] = value);
        return this;
      }
      return this.parseVal(this.elements[0]?.dataset[key]);
    },
    parseVal(value) {
      /*if ('false' === value) {
      	return false;
      }
      if ('true' === value) {
      	return true;
      }*/

      if (!isNaN(value)) {
        return Number(value);
      }
      return value;
    },
    getFormData() {
      const maybeForm = this.elements.at(0);
      if (maybeForm.nodeName !== 'FORM') {
        return {};
      }
      return Object.fromEntries(new FormData(maybeForm));
    },
    get(index = 0) {
      return this.elements.at(index);
    },
    at(index = 0) {
      return StoreEngineDQ(this.elements.at(index));
    },
    first() {
      return StoreEngineDQ(this.elements.at(0));
    },
    last() {
      return StoreEngineDQ(this.elements.at(-1));
    },
    filter(predicate) {
      return StoreEngineDQ(this.elements.filter((el, index, array) => predicate.call(el, el, index, array)));
    },
    not(selector) {
      // eslint-disable-line
      if (isUndefined(selector) || selector === null) {
        return this;
      }
      let predicate;
      if (isString(selector)) {
        predicate = el => !el.matches(selector);
      } else if (isFunction(selector)) {
        predicate = (el, index, array) => !selector.call(el, el, index, array);
      } else if (selector.nodeType) {
        predicate = el => el !== selector;
      } else if (Array.isArray(selector)) {
        predicate = el => !selector.includes(el);
      } else if (selector.elements) {
        predicate = el => !selector.elements.includes(el);
      } else {
        return this;
      }
      return this.filter(predicate);
    },
    find(childSelector) {
      return StoreEngineDQ(this.elements.flatMap(el => Array.from(el.querySelectorAll(childSelector))));
    },
    closest(parentSelector) {
      return StoreEngineDQ(this.elements.map(el => el.closest(parentSelector)).filter(Boolean));
    },
    parent(parentSelector) {
      const parents = this.elements.map(el => el.parentNode).filter(node => node && node.nodeType === 1);

      // Distinct parents
      const uniqueParents = [...new Set(parents)];
      if (isUndefined(parentSelector)) {
        return StoreEngineDQ(uniqueParents);
      }
      return StoreEngineDQ(uniqueParents).filter(el => el.matches(parentSelector));
    },
    each(callback) {
      this.elements.forEach((el, index) => callback.call(el, index, el));
      return this;
    },
    clearOptions() {
      this.elements.forEach(el => {
        if (el.tagName === 'SELECT') {
          const firstOption = el.options[0];
          if (firstOption && firstOption.value) {
            // First option has value: remove all options
            while (el.options.length > 0) {
              el.remove(0);
            }
          } else {
            // First option is empty: keep only the first option
            while (el.options.length > 1) {
              el.remove(1);
            }
          }
        }
      });
      return this;
    },
    addOptions(options = []) {
      this.elements.forEach(el => {
        if (el.tagName === 'SELECT') {
          options.forEach(({
            value,
            label
          }) => {
            const option = document.createElement('option');
            option.value = value;
            option.textContent = label;
            el.appendChild(option);
          });
        }
      });
      return this;
    },
    toArray() {
      return [].slice.call(this.elements);
    },
    siblings() {
      if (this.length === 0) {
        return StoreEngineDQ(null);
      }
      return StoreEngineDQ(siblings((this.get(0).parentNode || {}).firstChild, this.get(0)));
    },
    children() {
      if (this.length === 0) {
        return StoreEngineDQ(null);
      }
      return StoreEngineDQ(siblings(this.get(0).firstChild));
    }
  };
};

/***/ }),

/***/ "./dev_storeengine/utils/pixel/facebook.ts":
/*!*************************************************!*\
  !*** ./dev_storeengine/utils/pixel/facebook.ts ***!
  \*************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   triggerTag: () => (/* binding */ triggerTag)
/* harmony export */ });
/**
 * Track an event with Facebook (Meta) Pixel.
 *
 * @param {string}                     event     The name of the event to track
 * @param {Record<string, any> | null} eventData The data to send with the event
 */
const triggerTag = (event, eventData) => {
  return new Promise(resolve => {
    if (!window.fbq || !eventData) return resolve();
    try {
      window.fbq('track', event, eventData);
      setTimeout(resolve, 150); // allow request to start
    } catch (error) {
      if (true) {
        console.error('Meta Pixel error:', error); // eslint-disable-line
      }
      resolve(); // resolve immediately to avoid blocking
    }
  });
};

/***/ }),

/***/ "./dev_storeengine/utils/pixel/google.ts":
/*!***********************************************!*\
  !*** ./dev_storeengine/utils/pixel/google.ts ***!
  \***********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   triggerTag: () => (/* binding */ triggerTag)
/* harmony export */ });
/**
 * Track an event with Google Analytics or Google Tag Manager
 *
 * @param {string}                         event     The name of the event to track
 * @param {Record<string, unknown> | null} eventData The data to send with the event
 */
const triggerTag = (event, eventData) => {
  return new Promise(resolve => {
    if (!eventData) return resolve();
    const {
      gtag,
      dataLayer
    } = window; // eslint-disable-line

    if (!gtag && !dataLayer) return resolve();
    const fallback = setTimeout(resolve, 2000);
    const done = () => {
      clearTimeout(fallback);
      resolve();
    };
    if (gtag) {
      gtag('event', event, {
        ...eventData,
        event_callback: done,
        event_timeout: 2000
      });
      return;
    }
    dataLayer.push({
      ecommerce: null
    });
    dataLayer.push({
      event,
      ecommerce: eventData,
      eventCallback: done,
      eventTimeout: 1500
    });
  });
};

/***/ }),

/***/ "./dev_storeengine/utils/pixel/utils.ts":
/*!**********************************************!*\
  !*** ./dev_storeengine/utils/pixel/utils.ts ***!
  \**********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   getCachedCartInfo: () => (/* binding */ getCachedCartInfo),
/* harmony export */   getCartInfo: () => (/* binding */ getCartInfo),
/* harmony export */   getPageTitle: () => (/* binding */ getPageTitle),
/* harmony export */   getProductDetailsFromPage: () => (/* binding */ getProductDetailsFromPage),
/* harmony export */   getProductListFromPage: () => (/* binding */ getProductListFromPage),
/* harmony export */   getSortName: () => (/* binding */ getSortName)
/* harmony export */ });
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _Utils_helper__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @Utils/helper */ "./dev_storeengine/utils/helper.js");


const getCartInfo = async () => {
  const {
    data
  } = await _Utils_helper__WEBPACK_IMPORTED_MODULE_1__.API.get(_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.namespace + 'mini-cart/current?render=0');
  return data;
};
const getSortName = sort => {
  switch (sort) {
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
  switch (sort.toLowerCase()) {
    case 'date:desc':
      return (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Newest first', 'storeengine');
    case 'date:asc':
      return (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Oldest first', 'storeengine');
    case 'modified:desc':
      return (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Recently updated', 'storeengine');
    case 'modified:asc':
      return (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Least recently updated', 'storeengine');
    case 'title:asc':
      return (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Alphabetical (A–Z)', 'storeengine');
    case 'title:desc':
      return (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Alphabetical (Z–A)', 'storeengine');
    case 'id:asc':
      return (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('ID (ascending)', 'storeengine');
    case 'id:desc':
      return (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('ID (descending)', 'storeengine');
    case 'menu_order:asc':
      return (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Custom order (ascending)', 'storeengine');
    case 'menu_order:desc':
      return (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Custom order (descending)', 'storeengine');
    default:
      return (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Sort', 'storeengine');
  }
};
const getPageTitle = (sort, search) => {
  const currentPage = parseInt((0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.StoreEngineDQ)('.storeengine-products__pagination, .wp-block-query-pagination-numbers')
  // @ts-expect-error StoreEngineDQ type issue. False alarm.
  .find('.page-numbers.current').text() || 0);
  return [document.querySelector('head title')?.textContent, isFinite(currentPage) && currentPage ? (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.sprintf)(
  // translators: %d: Current Page Number.
  (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Page %d', 'storeengine'), currentPage) : undefined, sort ? getSortName(sort) : undefined, search ? (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Search results', 'storeengine') : undefined].filter(item => !!item).join(' – ');
};
const getProductListFromPage = filterData => {
  const products = [];
  const pageTitle = getPageTitle(filterData?.orderby, filterData?.search);
  const isShop = (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.isPage)('shop');
  (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.StoreEngineDQ)('.storeengine-product-wrapper[data-product-id],.ablocks-loop-template-item.storeengine_product')
  // @ts-expect-error StoreEngineDQ type issue. False alarm.
  .each(function () {
    // @ts-expect-error StoreEngineDQ type issue. False alarm.
    const self = (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.StoreEngineDQ)(this);
    // @ts-expect-error StoreEngineDQ type issue. False alarm.
    const isAblocks = self.hasClass('.ablocks-loop-template-item');
    products.push({
      item_id: !isAblocks ?
      // @ts-expect-error StoreEngineDQ type issue. False alarm.
      self.data('product-id') :
      // @ts-expect-error StoreEngineDQ type issue. False alarm.
      self.find('[name="product_id"]').val(),
      item_name: self
      // @ts-expect-error StoreEngineDQ type issue. False alarm.
      .find(!isAblocks ? '.storeengine-product__title' : '.ablocks-heading-text').text().trim(),
      item_list_id: isShop ? 'shop' : 'related_products',
      item_list_name: isShop ? pageTitle : (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Related Products', 'storeengine')
    });
  });
  return products;
};
const getProductDetailsFromPage = () => {
  let price = (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.StoreEngineDQ)('.storeengine-single-product-simple-price .storeengine-price.amount');
  if (!price) {
    price = (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.StoreEngineDQ)('.storeengine-single-product-prices .storeengine-single-product-price-value .storeengine-price.amount')
    // @ts-expect-error StoreEngineDQ type issue. False alarm.
    .at(0);
  }

  // @ts-expect-error StoreEngineDQ type issue. False alarm.
  if (!price.exists()) {
    return null;
  }
  return {
    // @ts-expect-error StoreEngineDQ type issue. False alarm.
    item_id: Number((0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.StoreEngineDQ)('[name="product_id"]').val()),
    // @ts-expect-error StoreEngineDQ type issue. False alarm.
    item_name: String((0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.StoreEngineDQ)('.storeengine-single__title').text().trim()),
    // @ts-expect-error StoreEngineDQ type issue. False alarm.
    price: price.text() ?
    // @ts-expect-error StoreEngineDQ type issue. False alarm.
    Number(price.text().replace(/[^0-9.]/g, '')) : 0
  };
};
let cartInfo;
const getCachedCartInfo = async () => {
  if (!cartInfo) {
    cartInfo = await getCartInfo();
  }
  return cartInfo;
};

// End of file utils.ts.

/***/ }),

/***/ "./dev_storeengine/utils/ssr.js":
/*!**************************************!*\
  !*** ./dev_storeengine/utils/ssr.js ***!
  \**************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddressFormGroupEventHandler: () => (/* binding */ AddressFormGroupEventHandler),
/* harmony export */   ConvertTimestamps: () => (/* binding */ ConvertTimestamps),
/* harmony export */   DropdownToggleMenu: () => (/* binding */ DropdownToggleMenu),
/* harmony export */   HandleNoticeAlerts: () => (/* binding */ HandleNoticeAlerts),
/* harmony export */   QtyInputHandler: () => (/* binding */ QtyInputHandler),
/* harmony export */   StoreEngineFormAddress: () => (/* binding */ StoreEngineFormAddress),
/* harmony export */   StoreEngineLoopPriceDropdown: () => (/* binding */ StoreEngineLoopPriceDropdown),
/* harmony export */   UserConfirmAction: () => (/* binding */ UserConfirmAction),
/* harmony export */   couponAjaxFormHandler: () => (/* binding */ couponAjaxFormHandler),
/* harmony export */   couponRemoveAjaxFormHandler: () => (/* binding */ couponRemoveAjaxFormHandler),
/* harmony export */   handleCopyContentButton: () => (/* binding */ handleCopyContentButton),
/* harmony export */   handleReferralCopyButton: () => (/* binding */ handleReferralCopyButton),
/* harmony export */   maskedKeyPreview: () => (/* binding */ maskedKeyPreview),
/* harmony export */   priceTypeHandler: () => (/* binding */ priceTypeHandler),
/* harmony export */   singleProductCommentRating: () => (/* binding */ singleProductCommentRating),
/* harmony export */   storeengineArchiveProductFilter: () => (/* binding */ storeengineArchiveProductFilter),
/* harmony export */   storeengineLogin: () => (/* binding */ storeengineLogin),
/* harmony export */   toggleAddressForm: () => (/* binding */ toggleAddressForm),
/* harmony export */   togglePassword: () => (/* binding */ togglePassword)
/* harmony export */ });
/* harmony import */ var just_debounce_it__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! just-debounce-it */ "./node_modules/just-debounce-it/index.mjs");
/* harmony import */ var _Utils_helper__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @Utils/helper */ "./dev_storeengine/utils/helper.js");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var moment__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! moment */ "moment");
/* harmony import */ var moment__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(moment__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var jquery__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! jquery */ "jquery");
/* harmony import */ var jquery__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(jquery__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _wordpress_hooks__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @wordpress/hooks */ "@wordpress/hooks");
/* harmony import */ var _wordpress_hooks__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_wordpress_hooks__WEBPACK_IMPORTED_MODULE_5__);






const priceTypeHandler = () => {
  (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.StoreEngineDQ)('[name="price_id"][data-price_type]').on('change', function (e) {
    if (!this.checked) {
      return;
    }
    const selected = (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.StoreEngineDQ)(e.target);
    const form = selected.closest('.storeengine-ajax-add-to-cart-form');
    const addToCart = form.find('.storeengine-btn--add-to-cart');
    const qtyInputWrap = form.find('.storeengine-quantity-input');
    const qtyInput = qtyInputWrap.find('.storeengine-quantity-input__input');
    const directCheckout = selected.closest('.storeengine-ajax-add-to-cart-form').find('.storeengine-btn--direct-checkout');
    if (['subscription', 'installment-plan'].includes(this.dataset.price_type)) {
      qtyInputWrap.css('display', 'none');
      qtyInput.attr('readonly', true);
      qtyInput.val(1);
      if (directCheckout.length && addToCart.length) {
        addToCart.css('display', 'none');
      } else if (addToCart.length) {
        addToCart.text((0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.__)('Buy Now', 'storeengine'));
        addToCart.data('action', 'buy_now');
      }
    } else {
      qtyInputWrap.css('display', '');
      qtyInput.removeAttr('readonly');
      if (directCheckout.length && addToCart.length) {
        addToCart.css('display', '');
      }
      if (addToCart.length) {
        const cart_count = Number(this.dataset.cart_count);
        if (cart_count) {
          addToCart.text((0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.sprintf)(/* translators: %d is the number of products in the cart */
          (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__._n)('%d item in cart', '%d items in cart', cart_count, 'storeengine'), cart_count));
        } else {
          var _addToCart$data;
          addToCart.text((_addToCart$data = addToCart.data('label')) !== null && _addToCart$data !== void 0 ? _addToCart$data : (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.__)('Add to Cart', 'storeengine'));
        }
        addToCart.data('action', 'add_to_cart');
      }
    }
  }).trigger('change');
};

/**
 * Handle increment/decrement button clicks
 */
const QtyInputHandler = () => {
  const parseField = field => {
    const max = Math.abs(parseInt(field.attr('max'), 10)) || Infinity;
    const min = Math.abs(parseInt(field.attr('min'), 10)) || 1;
    const step = Math.abs(parseInt(field.attr('step'), 10)) || 1;
    const val = field.val();
    const mode = field.attr('inputmode') || 'numeric';
    return {
      max,
      min,
      step,
      val,
      mode
    };
  };
  (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.StoreEngineDQ)(document).on('click', '.storeengine-quantity-input__btn:not(:disabled)', function (event) {
    event.preventDefault();
    const self = (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.StoreEngineDQ)(this);
    const field = self.closest('.storeengine-quantity-input').find('.storeengine-quantity-input__input');
    if (!field.length || field.prop('disabled')) {
      return;
    }
    const {
      max,
      min,
      val,
      step
    } = parseField(field);
    const incMnt = self.hasClass('increment') ? step : -1 * step;
    const quantity = parseInt(val) + incMnt;
    if (quantity < min || quantity > max) {
      return;
    }
    field.val(quantity).trigger('change');
  });
  (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.StoreEngineDQ)('.storeengine-quantity-input__input:not(:disabled):not(readonly)').on('change', function () {
    const field = (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.StoreEngineDQ)(this);
    const {
      max,
      min,
      val
    } = parseField(field);
    const inputWrapper = field.closest('.storeengine-quantity-input');
    inputWrapper.find('.increment').toggleClass('storeengine-btn--disabled', val >= max).prop('disabled', val >= max);
    inputWrapper.find('.decrement').toggleClass('storeengine-btn--disabled', val <= min).prop('disabled', val <= min);
  }).trigger('change');
};
const couponAjaxFormHandler = () => {
  (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.StoreEngineDQ)(document).on('submit', '.storeengine-ajax-apply-coupon-form', function (e) {
    e.preventDefault();
    const coupon_code = (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.StoreEngineDQ)('[name="coupon_code"').val();
    if (!coupon_code) {
      return;
    }
    (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.makeRequest2)('apply_coupon_form', {
      coupon_code
    }).then(() => (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.StoreEngineDQ)(window).trigger('storeengine_cart_updated')).catch(_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.renderErrorNotification);
  });
};
const couponRemoveAjaxFormHandler = () => {
  (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.StoreEngineDQ)(document).on('click', '.storeengine-remove-coupon', async function (e) {
    e.preventDefault();
    try {
      const response = await (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.makeRequest2)('remove_applied_coupon', {
        coupon_code: (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.StoreEngineDQ)(this).data('coupon').toString().replace(/[()]/g, '')
      });
      (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.notification)(response, 'success');
      (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.StoreEngineDQ)(window).trigger('storeengine_cart_updated');
    } catch (error) {
      (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.renderErrorNotification)(error);
    }
  });
};
const togglePassword = () => {
  (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.StoreEngineDQ)('.toggle-password').data('toggle', false);
  (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.StoreEngineDQ)(document).on('click', '.toggle-password', function (e) {
    e.preventDefault();
    const self = jquery__WEBPACK_IMPORTED_MODULE_4___default()(this);
    const icon = self.find('.storeengine-icon');
    const password = self.prev('[name="password"]');
    if (self.data('toggle')) {
      icon.removeClass('storeengine-icon--eye-alt');
      icon.addClass('storeengine-icon--eye');
      password.attr('type', 'password');
      self.attr('aria-label', (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.__)('Show password', 'storeengine'));
    } else {
      password.attr('type', 'text');
      icon.removeClass('storeengine-icon--eye');
      icon.addClass('storeengine-icon--eye-alt');
      self.attr('aria-label', (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.__)('Hide password', 'storeengine'));
    }
    self.data('toggle', !self.data('toggle'));
  });
};
const storeengineLogin = function () {
  const validateLogin = payload => {
    if (!payload.username) {
      throw new Error((0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.__)('Username or email address is required.', 'storeengine'));
    }
    if (!payload.password) {
      throw new Error((0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.__)('Password is required.', 'storeengine'));
    }
  };
  (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.StoreEngineDQ)(document).on('submit', '#storeengine_login_form', async function (e) {
    e.preventDefault();
    const self = (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.StoreEngineDQ)(this);
    try {
      self.addClass('processing');
      const payload = self.getFormData();
      validateLogin(payload);
      const {
        redirect_url,
        message
      } = await (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.makeRequest2)('customer_login', payload);
      (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.notification)(message, 'success');
      await (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.redirectOrReload)(redirect_url, 1010);
    } catch (error) {
      await (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.wait)(100);
      (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.renderErrorNotification)(error, 2000);
    } finally {
      await (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.wait)(100);
      self.removeClass('processing');
    }
  });
};
const toggleAddressForm = () => {
  const contentForm = document.getElementById('storeengine-checkout-billingaddres');
  if (contentForm) {
    const shippingLabel = document.getElementById('same_as_shipping');
    const diffrentAddressLabel = document.getElementById('different_billing_address');
    const diffrentAddressForm = document.getElementById('storeengine-shipping-address-form');
    if (shippingLabel?.checked) {
      diffrentAddressForm.style.display = 'none';
    }
    if (diffrentAddressLabel?.checked) {
      diffrentAddressForm.style.display = 'flex';
    }
  }
};
const singleProductCommentRating = () => {
  const reviewBtn = jquery__WEBPACK_IMPORTED_MODULE_4___default()('.storeengine-btn-add-review');
  if (!reviewBtn.length) {
    return;
  }
  const reviewForm = jquery__WEBPACK_IMPORTED_MODULE_4___default()('.storeengine-review-form');
  reviewBtn.on('click', e => {
    e.preventDefault();
    reviewForm.toggleClass('storeengine-review-form--open-form');
  });
  jquery__WEBPACK_IMPORTED_MODULE_4___default()('#storeengine_rating').hide().before(`<p class="stars">
      <span>
        <a class="star-1" href="#">1</a>
        <a class="star-2" href="#">2</a>
        <a class="star-3" href="#">3</a>
        <a class="star-4" href="#">4</a>
        <a class="star-5" href="#">5</a>
      </span>
    </p>`);
  jquery__WEBPACK_IMPORTED_MODULE_4___default()(document).on('click', '.storeengine-review-form p.stars a', function (e) {
    e.preventDefault();
    const $star = jquery__WEBPACK_IMPORTED_MODULE_4___default()(this);
    const $ratingInput = jquery__WEBPACK_IMPORTED_MODULE_4___default()('#storeengine_rating');
    const $container = $star.closest('.stars');
    $ratingInput.val($star.text());
    $star.siblings('a').removeClass('active');
    $star.addClass('active');
    $container.addClass('selected');
  }).on('submit', '.storeengine-review-form #commentform', function (e) {
    const comment = jquery__WEBPACK_IMPORTED_MODULE_4___default()(this).find('textarea[name="comment"]').val();
    if (!comment) {
      (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.notification)((0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.__)('Please write something to comment.', 'storeengine'), 'error');
      e.preventDefault();
      return false;
    }
    const rating = jquery__WEBPACK_IMPORTED_MODULE_4___default()(this).find('#storeengine_rating').val();
    if (!rating) {
      (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.notification)((0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.__)('Please select a star rating.', 'storeengine'), 'error');
      e.preventDefault();
      return false;
    }
    jquery__WEBPACK_IMPORTED_MODULE_4___default()(this).find('#submit').prop('disabled', true);
    return true;
  }).on('change', '.storeengine-product-review-survey-form input[type="radio"]', function () {
    const name = jquery__WEBPACK_IMPORTED_MODULE_4___default()(this).attr('name');
    jquery__WEBPACK_IMPORTED_MODULE_4___default()(`input[name="${name}"]`).closest('td').removeClass('active');
    jquery__WEBPACK_IMPORTED_MODULE_4___default()(this).closest('td').addClass('active');
  });
};
const storeengineArchiveProductFilter = function () {
  const $productsBody = jquery__WEBPACK_IMPORTED_MODULE_4___default()('.storeengine-products .storeengine-products__body');
  if ($productsBody.length === 0) {
    return;
  }
  const $footerArchive = jquery__WEBPACK_IMPORTED_MODULE_4___default()('.storeengine--footer-archive');
  const filterData = {
    category: [],
    tags: [],
    search: '',
    orderby: 'DESC',
    paged: '3',
    per_row: $footerArchive.data('per-row'),
    per_page: $footerArchive.data('per-page')
  };
  filterObserver('input.storeengine-archive-product-filter', 'change');
  jquery__WEBPACK_IMPORTED_MODULE_4___default()('input.storeengine-archive-product-search').on('input', (0,just_debounce_it__WEBPACK_IMPORTED_MODULE_0__["default"])(e => {
    resetPaged();
    filterData.search = e.target.value;
    dispatchFilter();
  }, 500));
  const $gridData = jquery__WEBPACK_IMPORTED_MODULE_4___default()('.storeengine-products--grid');
  if ($gridData.length) {
    $gridData.each(function () {
      Object.assign(filterData, jquery__WEBPACK_IMPORTED_MODULE_4___default()(this).data());
    });
  }
  jquery__WEBPACK_IMPORTED_MODULE_4___default()(document).on('click', '.page-numbers', function (e) {
    e.preventDefault();
    const self = jquery__WEBPACK_IMPORTED_MODULE_4___default()(this);
    let page = parseInt(self.text().trim());
    if (self.hasClass('next') || self.hasClass('prev')) {
      const current = parseInt(self.closest('.storeengine-pagination').find('.current').text().trim());
      const next = self.hasClass('next') ? 1 : -1;
      page = current + next;
    }
    if (page) {
      filterData.paged = page;
      dispatchFilter();
    }
  });
  function resetPaged() {
    filterData.paged = 1;
  }
  function filterObserver(selector, eventType) {
    jquery__WEBPACK_IMPORTED_MODULE_4___default()(selector).on(eventType, function () {
      setVariableData(jquery__WEBPACK_IMPORTED_MODULE_4___default()(this).attr('name'), jquery__WEBPACK_IMPORTED_MODULE_4___default()(this).val(), jquery__WEBPACK_IMPORTED_MODULE_4___default()(this).is(':checked'));
      resetPaged();
      dispatchFilter();
    });
  }
  function setVariableData(key, value, isChecked) {
    if (isChecked) {
      filterData[key].push(value);
    } else {
      filterData[key] = filterData[key].filter(item => item !== value);
    }
  }
  function dispatchFilter() {
    $productsBody.css({
      width: $productsBody.width()
    });
    jquery__WEBPACK_IMPORTED_MODULE_4___default()('.storeengine-products').addClass('processing');
    jquery__WEBPACK_IMPORTED_MODULE_4___default()('html,body').css('cursor', 'progress');
    const payload = {
      action: 'storeengine/archive_product_filter',
      security: _Utils_helper__WEBPACK_IMPORTED_MODULE_1__.storeengine_nonce,
      ...filterData
    };
    jquery__WEBPACK_IMPORTED_MODULE_4___default().get(_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.ajaxurl, payload, response => {
      if (response.success) {
        $productsBody.html(response.data.markup);
        // Re call Multi Price Script - need to improve it later
        StoreEngineLoopPriceDropdown();
        priceTypeHandler();
        (0,_wordpress_hooks__WEBPACK_IMPORTED_MODULE_5__.doActionAsync)('storeengine.shop.after_product_filter', {
          response,
          payload: filterData
        });
      } else {
        var _response$data;
        (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.notification)((_response$data = response?.data) !== null && _response$data !== void 0 ? _response$data : (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.__)('Products not found.', 'storeengine'), 'error');
      }
      jquery__WEBPACK_IMPORTED_MODULE_4___default()('.storeengine-products').removeClass('processing');
      jquery__WEBPACK_IMPORTED_MODULE_4___default()('html,body').css('cursor', 'inherit');
    });
  }
};
const AddressFormGroupEventHandler = (fieldPrefix = '') => {
  // @TODO replace with StoreEngineDQ.each
  (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.StoreEngineDQ)('.storeengine-form-address-group').elements.forEach(group => {
    const form = group.closest('form');
    if (!form) {
      return;
    }
    const $form = (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.StoreEngineDQ)(form);
    let billingState = $form.find(`[name="${fieldPrefix}state"]`);
    const resetBillingFields = () => {
      $form.find(`[name="${fieldPrefix}city"]`).val('');
      $form.find(`[name="${fieldPrefix}postcode"]`).val('');
      $form.find(`[name="${fieldPrefix}postal_code"]`).val('');
      billingState.val('');
      billingState.clearOptions();
    };
    $form.on('change', `[name="${fieldPrefix}country"]`, async e => {
      resetBillingFields();
      const countryCode = e.target?.value;
      const response = await (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.makeRequest2)('country_to_state_lists', {
        country_code: countryCode
      });
      const currentField = billingState.get();
      if (response && Object.keys(response).length) {
        // Convert to <select> if needed
        if (currentField.tagName !== 'SELECT') {
          const select = document.createElement('select');
          select.name = fieldPrefix + 'state';
          select.className = currentField.className;
          currentField.replaceWith(select);
        }
        billingState = $form.find(`[name="${fieldPrefix}state"]`);
        const selectEl = billingState.get();

        // Clear existing options
        selectEl.clearOptions?.();

        // Add new options
        Object.entries(response).forEach(([value, label]) => {
          const option = document.createElement('option');
          option.value = value;
          option.textContent = label;
          selectEl.appendChild(option);
        });
      } else {
        // Convert to <input type="text"> if needed
        if (currentField.tagName !== 'INPUT') {
          const input = document.createElement('input');
          input.type = 'text';
          input.name = fieldPrefix + 'state';
          input.className = currentField.className;
          currentField.replaceWith(input);
        }
        billingState = $form.find(`[name="${fieldPrefix}state"]`);
      }
    });
  });
};
const StoreEngineFormAddress = () => {
  // Auto-initialize for common prefixes if their fields exist
  ['', 'billing_', 'shipping_'].forEach(prefix => {
    if ((0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.StoreEngineDQ)(`[name="${prefix}country"]`).elements.length > 0) {
      AddressFormGroupEventHandler(prefix);
    }
  });
};
const StoreEngineLoopPriceDropdown = () => {
  const dropdowns = document.querySelectorAll('[data-dropdown]');
  dropdowns.forEach(dropdown => {
    const toggle = dropdown.querySelector('[data-dropdown-toggle]');
    const hiddenInput = dropdown.querySelector('input[type="hidden"]');
    const options = dropdown.querySelectorAll('.storeengine-product__multi-price');
    function updateSelected(option) {
      const label = option.querySelector('label');
      const input = option.querySelector('input[type="radio"]');
      if (!label || !input) {
        return;
      }
      toggle.innerHTML = label.innerHTML;
      input.checked = true;
      hiddenInput.value = input.value;
    }

    // Set initial selected (first checked)
    const firstChecked = dropdown.querySelector('input[type="radio"]:checked');
    if (firstChecked) {
      updateSelected(firstChecked.closest('.storeengine-product__multi-price'));
    }

    // Toggle open/close
    if (toggle) {
      toggle.addEventListener('click', e => {
        e.stopPropagation(); // prevent document click
        dropdowns.forEach(d => d.classList.remove('open')); // close others
        dropdown.classList.toggle('open');
      });
    }

    // On option select
    options.forEach(option => {
      option.addEventListener('click', (0,just_debounce_it__WEBPACK_IMPORTED_MODULE_0__["default"])(function (event) {
        // Without debounce this fires twice and doesn't trigger the radio change event automatically.
        // Subscription buy-now toggle depends on the radio change event.
        event.stopPropagation(); // prevent outside close
        updateSelected(option);
        dropdown.classList.remove('open');
      }, 100));
    });
  });

  // Click outside closes all
  document.addEventListener('click', () => {
    document.querySelectorAll('[data-dropdown]').forEach(d => d.classList.remove('open'));
  });
};
const HandleNoticeAlerts = () => {
  const doc = (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.StoreEngineDQ)(document);
  (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.StoreEngineDQ)('.storeengine-notice.is-dismissible .storeengine-notice--close');
  doc.on('click', '.storeengine-notice.is-dismissible .storeengine-notice--close', function (e) {
    e.preventDefault();
    const notice = (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.StoreEngineDQ)(e.target).closest('.storeengine-notice');
    notice.remove();
    //doc.trigger( 'notice-dismissed', {notice: notice.attr( 'id' )} );
  });
};
const ConvertTimestamps = () => {
  const elems = (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.StoreEngineDQ)('time:not(.moment-init),.moment:not(.moment-init)');
  if (!elems.length) {
    return;
  }
  const defaultFormat = (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__._x)('DD MMM YYYY, hh:mm A', 'JS default moment output date format', 'storeengine');
  elems.each((_, elem) => {
    elem.classList.add('moment-init');
    const source = elem.dateTime || elem.dataset.dateTime || elem.dataset.datetime;
    const localDateTime = moment__WEBPACK_IMPORTED_MODULE_3___default().utc(source).local();
    elem.dateTime = localDateTime.toISOString();
    elem.innerHTML = localDateTime.format(elem.dataset.format || defaultFormat);
  });
};

// eslint-disable-next-line
function positionDropdownBottomStart(controlEl, targetEl) {
  const toggleRect = controlEl.getBoundingClientRect();
  const parentRect = controlEl.offsetParent.getBoundingClientRect();
  const top = toggleRect.bottom - parentRect.top;
  const left = toggleRect.left - parentRect.left;
  targetEl.style.position = 'absolute';
  targetEl.style.top = '0px';
  targetEl.style.left = '0px';
  targetEl.style.transform = `translate3d(${left}px, ${top}px, 0)`;
  targetEl.style.willChange = 'transform';
}
function positionDropdownBottomEnd(controlEl, targetEl) {
  const parentRect = controlEl.offsetParent.getBoundingClientRect();
  const triggerRect = controlEl.getBoundingClientRect();
  const offsetLeft = triggerRect.right - parentRect.left - targetEl.offsetWidth;
  const offsetTop = triggerRect.bottom - parentRect.top;
  targetEl.style.position = 'absolute';
  targetEl.style.top = '0px';
  targetEl.style.left = '0px';
  targetEl.style.willChange = 'transform';
  targetEl.style.transform = `translate3d(${offsetLeft}px, ${offsetTop}px, 0px)`;
}
const DropdownToggleMenu = () => {
  const currentActiveDropdown = {
    toggleEl: null,
    menu: null,
    parent: null,
    /**
     * @param {HTMLElement} toggle
     */
    init(toggle) {
      const parent = (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.StoreEngineDQ)(toggle).closest('.storeengine-dropdown');
      this.toggleEl = toggle;
      this.menu = parent.find('.storeengine-dropdown--menu').get(0);
      this.parent = parent.get(0);
      return this;
    },
    isActive() {
      return this.menu && this.menu.classList.contains('show');
    },
    show() {
      if (this.menu) {
        this.menu.classList.add('show');
        this.parent.classList.add('show');
        this.toggleEl.ariaExpanded = true;
        positionDropdownBottomEnd(this.toggleEl, this.menu);
      }
    },
    hide(e) {
      if (this.isActive()) {
        if (e && e.target) {
          const shouldDestroy = !this.toggleEl.contains(e.target) && !this.menu.contains(e.target);
          if (shouldDestroy) {
            this.destroy();
          }
          return;
        }
        this.destroy();
      }
    },
    toggle() {
      if (this.isActive()) {
        this.hide();
      } else {
        this.show();
      }
    },
    update() {
      if (this.isActive()) {
        positionDropdownBottomEnd(this.toggleEl, this.menu);
      }
    },
    destroy() {
      if (this.menu) {
        this.menu.classList.remove('show');
        this.parent.classList.remove('show');
        this.toggleEl.ariaExpanded = false;
      }
      this.toggleEl = null;
      this.menu = null;
      this.parent = null;
    }
  };
  (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.StoreEngineDQ)(document).on('click', '.storeengine-dropdown--toggle', function (e) {
    e.preventDefault();
    currentActiveDropdown.init(this);
    if (!currentActiveDropdown.isActive()) {
      currentActiveDropdown.show();
    } else {
      currentActiveDropdown.hide();
    }
  });
  const updateDropdown = () => currentActiveDropdown.update.bind(currentActiveDropdown);
  window.addEventListener('scroll', updateDropdown, true); // `true` catches nested scroll containers too
  window.addEventListener('resize', updateDropdown);
  document.addEventListener('click', currentActiveDropdown.hide.bind(currentActiveDropdown));
};
const UserConfirmAction = () => {
  (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.StoreEngineDQ)(document).on('click', '[data-confirm-action]', function (e) {
    const {
      confirmAction = ''
    } = this.dataset;
    if (confirmAction) {
      // eslint-disable-next-line no-alert
      if (!window.confirm(confirmAction)) {
        e.preventDefault();
        return false;
      }
    }
    return true;
  });
};
const handleReferralCopyButton = () => {
  (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.StoreEngineDQ)(document).on('click', '.storeengine-btn--referral-url', function (e) {
    e.preventDefault();
    const input = (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.StoreEngineDQ)('#storeengine-input--referral-url');
    if (!input.length) {
      return;
    }
    const link = input.val();
    (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.copyToClipboard)(link);
    (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.notification)((0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.__)('Referral URL copied to clipboard!', 'storeengine'), 'success');
  });
};
const maskedKeyPreview = () => {
  (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.StoreEngineDQ)(document).on('click', '.masked-key-preview .toggle-key-mask', function (e) {
    e.preventDefault();
    const self = (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.StoreEngineDQ)(this);
    const icon = self.find('.storeengine-icon');
    const parent = self.closest('.masked-key-preview');
    const masked = parent.find('.preview-masked');
    const unmasked = parent.find('.preview-unmasked');
    const name = self.data('key-name');
    if (!self.data('toggled')) {
      icon.removeClass('storeengine-icon--eye-alt');
      icon.addClass('storeengine-icon--eye');
      masked.css('display', 'none');
      unmasked.css('display', '');
      self.data('toggled', true);
      if (name) {
        self.attr('aria-label',
        // translators: %s Masked key name.
        (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.sprintf)((0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.__)('Hide %s', 'storeengine'), name));
      } else {
        self.attr('aria-label', (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.__)('Hide key', 'storeengine'));
      }
      return;
    }
    self.data('toggled', false);
    icon.removeClass('storeengine-icon--eye');
    icon.addClass('storeengine-icon--eye-alt');
    masked.css('display', '');
    unmasked.css('display', 'none');
    if (name) {
      self.attr('aria-label',
      // translators: %s Masked key name.
      (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.sprintf)((0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.__)('Show %s', 'storeengine'), name));
    } else {
      self.attr('aria-label', (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.__)('Show key', 'storeengine'));
    }
  });
};
const handleCopyContentButton = () => {
  (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.StoreEngineDQ)(document).on('click', '.copy-to-clipboard', function (e) {
    e.preventDefault();
    const self = (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.StoreEngineDQ)(this);
    const content = self.data('content');
    if (!content) {
      return;
    }
    (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.copyToClipboard)(content);
    if (typeof self.data('message') === 'string') {
      (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.notification)(self.data('message'), 'success');
      return;
    }
    if (typeof self.data('content-name') === 'string') {
      (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.notification)((0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.sprintf)(
      // translators: %s content label.
      (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.__)('%s copied to clipboard!', 'storeengine'), self.data('content-name')), 'success');
      return;
    }
    (0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.notification)((0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.__)('Content copied to clipboard!', 'storeengine'), 'success');
  });
};

/***/ }),

/***/ "./node_modules/@remix-run/router/dist/router.js":
/*!*******************************************************!*\
  !*** ./node_modules/@remix-run/router/dist/router.js ***!
  \*******************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AbortedDeferredError: () => (/* binding */ AbortedDeferredError),
/* harmony export */   Action: () => (/* binding */ Action),
/* harmony export */   IDLE_BLOCKER: () => (/* binding */ IDLE_BLOCKER),
/* harmony export */   IDLE_FETCHER: () => (/* binding */ IDLE_FETCHER),
/* harmony export */   IDLE_NAVIGATION: () => (/* binding */ IDLE_NAVIGATION),
/* harmony export */   UNSAFE_DEFERRED_SYMBOL: () => (/* binding */ UNSAFE_DEFERRED_SYMBOL),
/* harmony export */   UNSAFE_DeferredData: () => (/* binding */ DeferredData),
/* harmony export */   UNSAFE_ErrorResponseImpl: () => (/* binding */ ErrorResponseImpl),
/* harmony export */   UNSAFE_convertRouteMatchToUiMatch: () => (/* binding */ convertRouteMatchToUiMatch),
/* harmony export */   UNSAFE_convertRoutesToDataRoutes: () => (/* binding */ convertRoutesToDataRoutes),
/* harmony export */   UNSAFE_decodePath: () => (/* binding */ decodePath),
/* harmony export */   UNSAFE_getResolveToMatches: () => (/* binding */ getResolveToMatches),
/* harmony export */   UNSAFE_invariant: () => (/* binding */ invariant),
/* harmony export */   UNSAFE_warning: () => (/* binding */ warning),
/* harmony export */   createBrowserHistory: () => (/* binding */ createBrowserHistory),
/* harmony export */   createHashHistory: () => (/* binding */ createHashHistory),
/* harmony export */   createMemoryHistory: () => (/* binding */ createMemoryHistory),
/* harmony export */   createPath: () => (/* binding */ createPath),
/* harmony export */   createRouter: () => (/* binding */ createRouter),
/* harmony export */   createStaticHandler: () => (/* binding */ createStaticHandler),
/* harmony export */   data: () => (/* binding */ data),
/* harmony export */   defer: () => (/* binding */ defer),
/* harmony export */   generatePath: () => (/* binding */ generatePath),
/* harmony export */   getStaticContextFromError: () => (/* binding */ getStaticContextFromError),
/* harmony export */   getToPathname: () => (/* binding */ getToPathname),
/* harmony export */   isDataWithResponseInit: () => (/* binding */ isDataWithResponseInit),
/* harmony export */   isDeferredData: () => (/* binding */ isDeferredData),
/* harmony export */   isRouteErrorResponse: () => (/* binding */ isRouteErrorResponse),
/* harmony export */   joinPaths: () => (/* binding */ joinPaths),
/* harmony export */   json: () => (/* binding */ json),
/* harmony export */   matchPath: () => (/* binding */ matchPath),
/* harmony export */   matchRoutes: () => (/* binding */ matchRoutes),
/* harmony export */   normalizePathname: () => (/* binding */ normalizePathname),
/* harmony export */   parsePath: () => (/* binding */ parsePath),
/* harmony export */   redirect: () => (/* binding */ redirect),
/* harmony export */   redirectDocument: () => (/* binding */ redirectDocument),
/* harmony export */   replace: () => (/* binding */ replace),
/* harmony export */   resolvePath: () => (/* binding */ resolvePath),
/* harmony export */   resolveTo: () => (/* binding */ resolveTo),
/* harmony export */   stripBasename: () => (/* binding */ stripBasename)
/* harmony export */ });
/**
 * @remix-run/router v1.23.0
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */
function _extends() {
  _extends = Object.assign ? Object.assign.bind() : function (target) {
    for (var i = 1; i < arguments.length; i++) {
      var source = arguments[i];
      for (var key in source) {
        if (Object.prototype.hasOwnProperty.call(source, key)) {
          target[key] = source[key];
        }
      }
    }
    return target;
  };
  return _extends.apply(this, arguments);
}

////////////////////////////////////////////////////////////////////////////////
//#region Types and Constants
////////////////////////////////////////////////////////////////////////////////
/**
 * Actions represent the type of change to a location value.
 */
var Action;
(function (Action) {
  /**
   * A POP indicates a change to an arbitrary index in the history stack, such
   * as a back or forward navigation. It does not describe the direction of the
   * navigation, only that the current index changed.
   *
   * Note: This is the default action for newly created history objects.
   */
  Action["Pop"] = "POP";
  /**
   * A PUSH indicates a new entry being added to the history stack, such as when
   * a link is clicked and a new page loads. When this happens, all subsequent
   * entries in the stack are lost.
   */
  Action["Push"] = "PUSH";
  /**
   * A REPLACE indicates the entry at the current index in the history stack
   * being replaced by a new one.
   */
  Action["Replace"] = "REPLACE";
})(Action || (Action = {}));
const PopStateEventType = "popstate";
/**
 * Memory history stores the current location in memory. It is designed for use
 * in stateful non-browser environments like tests and React Native.
 */
function createMemoryHistory(options) {
  if (options === void 0) {
    options = {};
  }
  let {
    initialEntries = ["/"],
    initialIndex,
    v5Compat = false
  } = options;
  let entries; // Declare so we can access from createMemoryLocation
  entries = initialEntries.map((entry, index) => createMemoryLocation(entry, typeof entry === "string" ? null : entry.state, index === 0 ? "default" : undefined));
  let index = clampIndex(initialIndex == null ? entries.length - 1 : initialIndex);
  let action = Action.Pop;
  let listener = null;
  function clampIndex(n) {
    return Math.min(Math.max(n, 0), entries.length - 1);
  }
  function getCurrentLocation() {
    return entries[index];
  }
  function createMemoryLocation(to, state, key) {
    if (state === void 0) {
      state = null;
    }
    let location = createLocation(entries ? getCurrentLocation().pathname : "/", to, state, key);
    warning(location.pathname.charAt(0) === "/", "relative pathnames are not supported in memory history: " + JSON.stringify(to));
    return location;
  }
  function createHref(to) {
    return typeof to === "string" ? to : createPath(to);
  }
  let history = {
    get index() {
      return index;
    },
    get action() {
      return action;
    },
    get location() {
      return getCurrentLocation();
    },
    createHref,
    createURL(to) {
      return new URL(createHref(to), "http://localhost");
    },
    encodeLocation(to) {
      let path = typeof to === "string" ? parsePath(to) : to;
      return {
        pathname: path.pathname || "",
        search: path.search || "",
        hash: path.hash || ""
      };
    },
    push(to, state) {
      action = Action.Push;
      let nextLocation = createMemoryLocation(to, state);
      index += 1;
      entries.splice(index, entries.length, nextLocation);
      if (v5Compat && listener) {
        listener({
          action,
          location: nextLocation,
          delta: 1
        });
      }
    },
    replace(to, state) {
      action = Action.Replace;
      let nextLocation = createMemoryLocation(to, state);
      entries[index] = nextLocation;
      if (v5Compat && listener) {
        listener({
          action,
          location: nextLocation,
          delta: 0
        });
      }
    },
    go(delta) {
      action = Action.Pop;
      let nextIndex = clampIndex(index + delta);
      let nextLocation = entries[nextIndex];
      index = nextIndex;
      if (listener) {
        listener({
          action,
          location: nextLocation,
          delta
        });
      }
    },
    listen(fn) {
      listener = fn;
      return () => {
        listener = null;
      };
    }
  };
  return history;
}
/**
 * Browser history stores the location in regular URLs. This is the standard for
 * most web apps, but it requires some configuration on the server to ensure you
 * serve the same app at multiple URLs.
 *
 * @see https://github.com/remix-run/history/tree/main/docs/api-reference.md#createbrowserhistory
 */
function createBrowserHistory(options) {
  if (options === void 0) {
    options = {};
  }
  function createBrowserLocation(window, globalHistory) {
    let {
      pathname,
      search,
      hash
    } = window.location;
    return createLocation("", {
      pathname,
      search,
      hash
    },
    // state defaults to `null` because `window.history.state` does
    globalHistory.state && globalHistory.state.usr || null, globalHistory.state && globalHistory.state.key || "default");
  }
  function createBrowserHref(window, to) {
    return typeof to === "string" ? to : createPath(to);
  }
  return getUrlBasedHistory(createBrowserLocation, createBrowserHref, null, options);
}
/**
 * Hash history stores the location in window.location.hash. This makes it ideal
 * for situations where you don't want to send the location to the server for
 * some reason, either because you do cannot configure it or the URL space is
 * reserved for something else.
 *
 * @see https://github.com/remix-run/history/tree/main/docs/api-reference.md#createhashhistory
 */
function createHashHistory(options) {
  if (options === void 0) {
    options = {};
  }
  function createHashLocation(window, globalHistory) {
    let {
      pathname = "/",
      search = "",
      hash = ""
    } = parsePath(window.location.hash.substr(1));
    // Hash URL should always have a leading / just like window.location.pathname
    // does, so if an app ends up at a route like /#something then we add a
    // leading slash so all of our path-matching behaves the same as if it would
    // in a browser router.  This is particularly important when there exists a
    // root splat route (<Route path="*">) since that matches internally against
    // "/*" and we'd expect /#something to 404 in a hash router app.
    if (!pathname.startsWith("/") && !pathname.startsWith(".")) {
      pathname = "/" + pathname;
    }
    return createLocation("", {
      pathname,
      search,
      hash
    },
    // state defaults to `null` because `window.history.state` does
    globalHistory.state && globalHistory.state.usr || null, globalHistory.state && globalHistory.state.key || "default");
  }
  function createHashHref(window, to) {
    let base = window.document.querySelector("base");
    let href = "";
    if (base && base.getAttribute("href")) {
      let url = window.location.href;
      let hashIndex = url.indexOf("#");
      href = hashIndex === -1 ? url : url.slice(0, hashIndex);
    }
    return href + "#" + (typeof to === "string" ? to : createPath(to));
  }
  function validateHashLocation(location, to) {
    warning(location.pathname.charAt(0) === "/", "relative pathnames are not supported in hash history.push(" + JSON.stringify(to) + ")");
  }
  return getUrlBasedHistory(createHashLocation, createHashHref, validateHashLocation, options);
}
function invariant(value, message) {
  if (value === false || value === null || typeof value === "undefined") {
    throw new Error(message);
  }
}
function warning(cond, message) {
  if (!cond) {
    // eslint-disable-next-line no-console
    if (typeof console !== "undefined") console.warn(message);
    try {
      // Welcome to debugging history!
      //
      // This error is thrown as a convenience, so you can more easily
      // find the source for a warning that appears in the console by
      // enabling "pause on exceptions" in your JavaScript debugger.
      throw new Error(message);
      // eslint-disable-next-line no-empty
    } catch (e) {}
  }
}
function createKey() {
  return Math.random().toString(36).substr(2, 8);
}
/**
 * For browser-based histories, we combine the state and key into an object
 */
function getHistoryState(location, index) {
  return {
    usr: location.state,
    key: location.key,
    idx: index
  };
}
/**
 * Creates a Location object with a unique key from the given Path
 */
function createLocation(current, to, state, key) {
  if (state === void 0) {
    state = null;
  }
  let location = _extends({
    pathname: typeof current === "string" ? current : current.pathname,
    search: "",
    hash: ""
  }, typeof to === "string" ? parsePath(to) : to, {
    state,
    // TODO: This could be cleaned up.  push/replace should probably just take
    // full Locations now and avoid the need to run through this flow at all
    // But that's a pretty big refactor to the current test suite so going to
    // keep as is for the time being and just let any incoming keys take precedence
    key: to && to.key || key || createKey()
  });
  return location;
}
/**
 * Creates a string URL path from the given pathname, search, and hash components.
 */
function createPath(_ref) {
  let {
    pathname = "/",
    search = "",
    hash = ""
  } = _ref;
  if (search && search !== "?") pathname += search.charAt(0) === "?" ? search : "?" + search;
  if (hash && hash !== "#") pathname += hash.charAt(0) === "#" ? hash : "#" + hash;
  return pathname;
}
/**
 * Parses a string URL path into its separate pathname, search, and hash components.
 */
function parsePath(path) {
  let parsedPath = {};
  if (path) {
    let hashIndex = path.indexOf("#");
    if (hashIndex >= 0) {
      parsedPath.hash = path.substr(hashIndex);
      path = path.substr(0, hashIndex);
    }
    let searchIndex = path.indexOf("?");
    if (searchIndex >= 0) {
      parsedPath.search = path.substr(searchIndex);
      path = path.substr(0, searchIndex);
    }
    if (path) {
      parsedPath.pathname = path;
    }
  }
  return parsedPath;
}
function getUrlBasedHistory(getLocation, createHref, validateLocation, options) {
  if (options === void 0) {
    options = {};
  }
  let {
    window = document.defaultView,
    v5Compat = false
  } = options;
  let globalHistory = window.history;
  let action = Action.Pop;
  let listener = null;
  let index = getIndex();
  // Index should only be null when we initialize. If not, it's because the
  // user called history.pushState or history.replaceState directly, in which
  // case we should log a warning as it will result in bugs.
  if (index == null) {
    index = 0;
    globalHistory.replaceState(_extends({}, globalHistory.state, {
      idx: index
    }), "");
  }
  function getIndex() {
    let state = globalHistory.state || {
      idx: null
    };
    return state.idx;
  }
  function handlePop() {
    action = Action.Pop;
    let nextIndex = getIndex();
    let delta = nextIndex == null ? null : nextIndex - index;
    index = nextIndex;
    if (listener) {
      listener({
        action,
        location: history.location,
        delta
      });
    }
  }
  function push(to, state) {
    action = Action.Push;
    let location = createLocation(history.location, to, state);
    if (validateLocation) validateLocation(location, to);
    index = getIndex() + 1;
    let historyState = getHistoryState(location, index);
    let url = history.createHref(location);
    // try...catch because iOS limits us to 100 pushState calls :/
    try {
      globalHistory.pushState(historyState, "", url);
    } catch (error) {
      // If the exception is because `state` can't be serialized, let that throw
      // outwards just like a replace call would so the dev knows the cause
      // https://html.spec.whatwg.org/multipage/nav-history-apis.html#shared-history-push/replace-state-steps
      // https://html.spec.whatwg.org/multipage/structured-data.html#structuredserializeinternal
      if (error instanceof DOMException && error.name === "DataCloneError") {
        throw error;
      }
      // They are going to lose state here, but there is no real
      // way to warn them about it since the page will refresh...
      window.location.assign(url);
    }
    if (v5Compat && listener) {
      listener({
        action,
        location: history.location,
        delta: 1
      });
    }
  }
  function replace(to, state) {
    action = Action.Replace;
    let location = createLocation(history.location, to, state);
    if (validateLocation) validateLocation(location, to);
    index = getIndex();
    let historyState = getHistoryState(location, index);
    let url = history.createHref(location);
    globalHistory.replaceState(historyState, "", url);
    if (v5Compat && listener) {
      listener({
        action,
        location: history.location,
        delta: 0
      });
    }
  }
  function createURL(to) {
    // window.location.origin is "null" (the literal string value) in Firefox
    // under certain conditions, notably when serving from a local HTML file
    // See https://bugzilla.mozilla.org/show_bug.cgi?id=878297
    let base = window.location.origin !== "null" ? window.location.origin : window.location.href;
    let href = typeof to === "string" ? to : createPath(to);
    // Treating this as a full URL will strip any trailing spaces so we need to
    // pre-encode them since they might be part of a matching splat param from
    // an ancestor route
    href = href.replace(/ $/, "%20");
    invariant(base, "No window.location.(origin|href) available to create URL for href: " + href);
    return new URL(href, base);
  }
  let history = {
    get action() {
      return action;
    },
    get location() {
      return getLocation(window, globalHistory);
    },
    listen(fn) {
      if (listener) {
        throw new Error("A history only accepts one active listener");
      }
      window.addEventListener(PopStateEventType, handlePop);
      listener = fn;
      return () => {
        window.removeEventListener(PopStateEventType, handlePop);
        listener = null;
      };
    },
    createHref(to) {
      return createHref(window, to);
    },
    createURL,
    encodeLocation(to) {
      // Encode a Location the same way window.location would
      let url = createURL(to);
      return {
        pathname: url.pathname,
        search: url.search,
        hash: url.hash
      };
    },
    push,
    replace,
    go(n) {
      return globalHistory.go(n);
    }
  };
  return history;
}
//#endregion

var ResultType;
(function (ResultType) {
  ResultType["data"] = "data";
  ResultType["deferred"] = "deferred";
  ResultType["redirect"] = "redirect";
  ResultType["error"] = "error";
})(ResultType || (ResultType = {}));
const immutableRouteKeys = new Set(["lazy", "caseSensitive", "path", "id", "index", "children"]);
function isIndexRoute(route) {
  return route.index === true;
}
// Walk the route tree generating unique IDs where necessary, so we are working
// solely with AgnosticDataRouteObject's within the Router
function convertRoutesToDataRoutes(routes, mapRouteProperties, parentPath, manifest) {
  if (parentPath === void 0) {
    parentPath = [];
  }
  if (manifest === void 0) {
    manifest = {};
  }
  return routes.map((route, index) => {
    let treePath = [...parentPath, String(index)];
    let id = typeof route.id === "string" ? route.id : treePath.join("-");
    invariant(route.index !== true || !route.children, "Cannot specify children on an index route");
    invariant(!manifest[id], "Found a route id collision on id \"" + id + "\".  Route " + "id's must be globally unique within Data Router usages");
    if (isIndexRoute(route)) {
      let indexRoute = _extends({}, route, mapRouteProperties(route), {
        id
      });
      manifest[id] = indexRoute;
      return indexRoute;
    } else {
      let pathOrLayoutRoute = _extends({}, route, mapRouteProperties(route), {
        id,
        children: undefined
      });
      manifest[id] = pathOrLayoutRoute;
      if (route.children) {
        pathOrLayoutRoute.children = convertRoutesToDataRoutes(route.children, mapRouteProperties, treePath, manifest);
      }
      return pathOrLayoutRoute;
    }
  });
}
/**
 * Matches the given routes to a location and returns the match data.
 *
 * @see https://reactrouter.com/v6/utils/match-routes
 */
function matchRoutes(routes, locationArg, basename) {
  if (basename === void 0) {
    basename = "/";
  }
  return matchRoutesImpl(routes, locationArg, basename, false);
}
function matchRoutesImpl(routes, locationArg, basename, allowPartial) {
  let location = typeof locationArg === "string" ? parsePath(locationArg) : locationArg;
  let pathname = stripBasename(location.pathname || "/", basename);
  if (pathname == null) {
    return null;
  }
  let branches = flattenRoutes(routes);
  rankRouteBranches(branches);
  let matches = null;
  for (let i = 0; matches == null && i < branches.length; ++i) {
    // Incoming pathnames are generally encoded from either window.location
    // or from router.navigate, but we want to match against the unencoded
    // paths in the route definitions.  Memory router locations won't be
    // encoded here but there also shouldn't be anything to decode so this
    // should be a safe operation.  This avoids needing matchRoutes to be
    // history-aware.
    let decoded = decodePath(pathname);
    matches = matchRouteBranch(branches[i], decoded, allowPartial);
  }
  return matches;
}
function convertRouteMatchToUiMatch(match, loaderData) {
  let {
    route,
    pathname,
    params
  } = match;
  return {
    id: route.id,
    pathname,
    params,
    data: loaderData[route.id],
    handle: route.handle
  };
}
function flattenRoutes(routes, branches, parentsMeta, parentPath) {
  if (branches === void 0) {
    branches = [];
  }
  if (parentsMeta === void 0) {
    parentsMeta = [];
  }
  if (parentPath === void 0) {
    parentPath = "";
  }
  let flattenRoute = (route, index, relativePath) => {
    let meta = {
      relativePath: relativePath === undefined ? route.path || "" : relativePath,
      caseSensitive: route.caseSensitive === true,
      childrenIndex: index,
      route
    };
    if (meta.relativePath.startsWith("/")) {
      invariant(meta.relativePath.startsWith(parentPath), "Absolute route path \"" + meta.relativePath + "\" nested under path " + ("\"" + parentPath + "\" is not valid. An absolute child route path ") + "must start with the combined path of all its parent routes.");
      meta.relativePath = meta.relativePath.slice(parentPath.length);
    }
    let path = joinPaths([parentPath, meta.relativePath]);
    let routesMeta = parentsMeta.concat(meta);
    // Add the children before adding this route to the array, so we traverse the
    // route tree depth-first and child routes appear before their parents in
    // the "flattened" version.
    if (route.children && route.children.length > 0) {
      invariant(
      // Our types know better, but runtime JS may not!
      // @ts-expect-error
      route.index !== true, "Index routes must not have child routes. Please remove " + ("all child routes from route path \"" + path + "\"."));
      flattenRoutes(route.children, branches, routesMeta, path);
    }
    // Routes without a path shouldn't ever match by themselves unless they are
    // index routes, so don't add them to the list of possible branches.
    if (route.path == null && !route.index) {
      return;
    }
    branches.push({
      path,
      score: computeScore(path, route.index),
      routesMeta
    });
  };
  routes.forEach((route, index) => {
    var _route$path;
    // coarse-grain check for optional params
    if (route.path === "" || !((_route$path = route.path) != null && _route$path.includes("?"))) {
      flattenRoute(route, index);
    } else {
      for (let exploded of explodeOptionalSegments(route.path)) {
        flattenRoute(route, index, exploded);
      }
    }
  });
  return branches;
}
/**
 * Computes all combinations of optional path segments for a given path,
 * excluding combinations that are ambiguous and of lower priority.
 *
 * For example, `/one/:two?/three/:four?/:five?` explodes to:
 * - `/one/three`
 * - `/one/:two/three`
 * - `/one/three/:four`
 * - `/one/three/:five`
 * - `/one/:two/three/:four`
 * - `/one/:two/three/:five`
 * - `/one/three/:four/:five`
 * - `/one/:two/three/:four/:five`
 */
function explodeOptionalSegments(path) {
  let segments = path.split("/");
  if (segments.length === 0) return [];
  let [first, ...rest] = segments;
  // Optional path segments are denoted by a trailing `?`
  let isOptional = first.endsWith("?");
  // Compute the corresponding required segment: `foo?` -> `foo`
  let required = first.replace(/\?$/, "");
  if (rest.length === 0) {
    // Intepret empty string as omitting an optional segment
    // `["one", "", "three"]` corresponds to omitting `:two` from `/one/:two?/three` -> `/one/three`
    return isOptional ? [required, ""] : [required];
  }
  let restExploded = explodeOptionalSegments(rest.join("/"));
  let result = [];
  // All child paths with the prefix.  Do this for all children before the
  // optional version for all children, so we get consistent ordering where the
  // parent optional aspect is preferred as required.  Otherwise, we can get
  // child sections interspersed where deeper optional segments are higher than
  // parent optional segments, where for example, /:two would explode _earlier_
  // then /:one.  By always including the parent as required _for all children_
  // first, we avoid this issue
  result.push(...restExploded.map(subpath => subpath === "" ? required : [required, subpath].join("/")));
  // Then, if this is an optional value, add all child versions without
  if (isOptional) {
    result.push(...restExploded);
  }
  // for absolute paths, ensure `/` instead of empty segment
  return result.map(exploded => path.startsWith("/") && exploded === "" ? "/" : exploded);
}
function rankRouteBranches(branches) {
  branches.sort((a, b) => a.score !== b.score ? b.score - a.score // Higher score first
  : compareIndexes(a.routesMeta.map(meta => meta.childrenIndex), b.routesMeta.map(meta => meta.childrenIndex)));
}
const paramRe = /^:[\w-]+$/;
const dynamicSegmentValue = 3;
const indexRouteValue = 2;
const emptySegmentValue = 1;
const staticSegmentValue = 10;
const splatPenalty = -2;
const isSplat = s => s === "*";
function computeScore(path, index) {
  let segments = path.split("/");
  let initialScore = segments.length;
  if (segments.some(isSplat)) {
    initialScore += splatPenalty;
  }
  if (index) {
    initialScore += indexRouteValue;
  }
  return segments.filter(s => !isSplat(s)).reduce((score, segment) => score + (paramRe.test(segment) ? dynamicSegmentValue : segment === "" ? emptySegmentValue : staticSegmentValue), initialScore);
}
function compareIndexes(a, b) {
  let siblings = a.length === b.length && a.slice(0, -1).every((n, i) => n === b[i]);
  return siblings ?
  // If two routes are siblings, we should try to match the earlier sibling
  // first. This allows people to have fine-grained control over the matching
  // behavior by simply putting routes with identical paths in the order they
  // want them tried.
  a[a.length - 1] - b[b.length - 1] :
  // Otherwise, it doesn't really make sense to rank non-siblings by index,
  // so they sort equally.
  0;
}
function matchRouteBranch(branch, pathname, allowPartial) {
  if (allowPartial === void 0) {
    allowPartial = false;
  }
  let {
    routesMeta
  } = branch;
  let matchedParams = {};
  let matchedPathname = "/";
  let matches = [];
  for (let i = 0; i < routesMeta.length; ++i) {
    let meta = routesMeta[i];
    let end = i === routesMeta.length - 1;
    let remainingPathname = matchedPathname === "/" ? pathname : pathname.slice(matchedPathname.length) || "/";
    let match = matchPath({
      path: meta.relativePath,
      caseSensitive: meta.caseSensitive,
      end
    }, remainingPathname);
    let route = meta.route;
    if (!match && end && allowPartial && !routesMeta[routesMeta.length - 1].route.index) {
      match = matchPath({
        path: meta.relativePath,
        caseSensitive: meta.caseSensitive,
        end: false
      }, remainingPathname);
    }
    if (!match) {
      return null;
    }
    Object.assign(matchedParams, match.params);
    matches.push({
      // TODO: Can this as be avoided?
      params: matchedParams,
      pathname: joinPaths([matchedPathname, match.pathname]),
      pathnameBase: normalizePathname(joinPaths([matchedPathname, match.pathnameBase])),
      route
    });
    if (match.pathnameBase !== "/") {
      matchedPathname = joinPaths([matchedPathname, match.pathnameBase]);
    }
  }
  return matches;
}
/**
 * Returns a path with params interpolated.
 *
 * @see https://reactrouter.com/v6/utils/generate-path
 */
function generatePath(originalPath, params) {
  if (params === void 0) {
    params = {};
  }
  let path = originalPath;
  if (path.endsWith("*") && path !== "*" && !path.endsWith("/*")) {
    warning(false, "Route path \"" + path + "\" will be treated as if it were " + ("\"" + path.replace(/\*$/, "/*") + "\" because the `*` character must ") + "always follow a `/` in the pattern. To get rid of this warning, " + ("please change the route path to \"" + path.replace(/\*$/, "/*") + "\"."));
    path = path.replace(/\*$/, "/*");
  }
  // ensure `/` is added at the beginning if the path is absolute
  const prefix = path.startsWith("/") ? "/" : "";
  const stringify = p => p == null ? "" : typeof p === "string" ? p : String(p);
  const segments = path.split(/\/+/).map((segment, index, array) => {
    const isLastSegment = index === array.length - 1;
    // only apply the splat if it's the last segment
    if (isLastSegment && segment === "*") {
      const star = "*";
      // Apply the splat
      return stringify(params[star]);
    }
    const keyMatch = segment.match(/^:([\w-]+)(\??)$/);
    if (keyMatch) {
      const [, key, optional] = keyMatch;
      let param = params[key];
      invariant(optional === "?" || param != null, "Missing \":" + key + "\" param");
      return stringify(param);
    }
    // Remove any optional markers from optional static segments
    return segment.replace(/\?$/g, "");
  })
  // Remove empty segments
  .filter(segment => !!segment);
  return prefix + segments.join("/");
}
/**
 * Performs pattern matching on a URL pathname and returns information about
 * the match.
 *
 * @see https://reactrouter.com/v6/utils/match-path
 */
function matchPath(pattern, pathname) {
  if (typeof pattern === "string") {
    pattern = {
      path: pattern,
      caseSensitive: false,
      end: true
    };
  }
  let [matcher, compiledParams] = compilePath(pattern.path, pattern.caseSensitive, pattern.end);
  let match = pathname.match(matcher);
  if (!match) return null;
  let matchedPathname = match[0];
  let pathnameBase = matchedPathname.replace(/(.)\/+$/, "$1");
  let captureGroups = match.slice(1);
  let params = compiledParams.reduce((memo, _ref, index) => {
    let {
      paramName,
      isOptional
    } = _ref;
    // We need to compute the pathnameBase here using the raw splat value
    // instead of using params["*"] later because it will be decoded then
    if (paramName === "*") {
      let splatValue = captureGroups[index] || "";
      pathnameBase = matchedPathname.slice(0, matchedPathname.length - splatValue.length).replace(/(.)\/+$/, "$1");
    }
    const value = captureGroups[index];
    if (isOptional && !value) {
      memo[paramName] = undefined;
    } else {
      memo[paramName] = (value || "").replace(/%2F/g, "/");
    }
    return memo;
  }, {});
  return {
    params,
    pathname: matchedPathname,
    pathnameBase,
    pattern
  };
}
function compilePath(path, caseSensitive, end) {
  if (caseSensitive === void 0) {
    caseSensitive = false;
  }
  if (end === void 0) {
    end = true;
  }
  warning(path === "*" || !path.endsWith("*") || path.endsWith("/*"), "Route path \"" + path + "\" will be treated as if it were " + ("\"" + path.replace(/\*$/, "/*") + "\" because the `*` character must ") + "always follow a `/` in the pattern. To get rid of this warning, " + ("please change the route path to \"" + path.replace(/\*$/, "/*") + "\"."));
  let params = [];
  let regexpSource = "^" + path.replace(/\/*\*?$/, "") // Ignore trailing / and /*, we'll handle it below
  .replace(/^\/*/, "/") // Make sure it has a leading /
  .replace(/[\\.*+^${}|()[\]]/g, "\\$&") // Escape special regex chars
  .replace(/\/:([\w-]+)(\?)?/g, (_, paramName, isOptional) => {
    params.push({
      paramName,
      isOptional: isOptional != null
    });
    return isOptional ? "/?([^\\/]+)?" : "/([^\\/]+)";
  });
  if (path.endsWith("*")) {
    params.push({
      paramName: "*"
    });
    regexpSource += path === "*" || path === "/*" ? "(.*)$" // Already matched the initial /, just match the rest
    : "(?:\\/(.+)|\\/*)$"; // Don't include the / in params["*"]
  } else if (end) {
    // When matching to the end, ignore trailing slashes
    regexpSource += "\\/*$";
  } else if (path !== "" && path !== "/") {
    // If our path is non-empty and contains anything beyond an initial slash,
    // then we have _some_ form of path in our regex, so we should expect to
    // match only if we find the end of this path segment.  Look for an optional
    // non-captured trailing slash (to match a portion of the URL) or the end
    // of the path (if we've matched to the end).  We used to do this with a
    // word boundary but that gives false positives on routes like
    // /user-preferences since `-` counts as a word boundary.
    regexpSource += "(?:(?=\\/|$))";
  } else ;
  let matcher = new RegExp(regexpSource, caseSensitive ? undefined : "i");
  return [matcher, params];
}
function decodePath(value) {
  try {
    return value.split("/").map(v => decodeURIComponent(v).replace(/\//g, "%2F")).join("/");
  } catch (error) {
    warning(false, "The URL path \"" + value + "\" could not be decoded because it is is a " + "malformed URL segment. This is probably due to a bad percent " + ("encoding (" + error + ")."));
    return value;
  }
}
/**
 * @private
 */
function stripBasename(pathname, basename) {
  if (basename === "/") return pathname;
  if (!pathname.toLowerCase().startsWith(basename.toLowerCase())) {
    return null;
  }
  // We want to leave trailing slash behavior in the user's control, so if they
  // specify a basename with a trailing slash, we should support it
  let startIndex = basename.endsWith("/") ? basename.length - 1 : basename.length;
  let nextChar = pathname.charAt(startIndex);
  if (nextChar && nextChar !== "/") {
    // pathname does not start with basename/
    return null;
  }
  return pathname.slice(startIndex) || "/";
}
/**
 * Returns a resolved path object relative to the given pathname.
 *
 * @see https://reactrouter.com/v6/utils/resolve-path
 */
function resolvePath(to, fromPathname) {
  if (fromPathname === void 0) {
    fromPathname = "/";
  }
  let {
    pathname: toPathname,
    search = "",
    hash = ""
  } = typeof to === "string" ? parsePath(to) : to;
  let pathname = toPathname ? toPathname.startsWith("/") ? toPathname : resolvePathname(toPathname, fromPathname) : fromPathname;
  return {
    pathname,
    search: normalizeSearch(search),
    hash: normalizeHash(hash)
  };
}
function resolvePathname(relativePath, fromPathname) {
  let segments = fromPathname.replace(/\/+$/, "").split("/");
  let relativeSegments = relativePath.split("/");
  relativeSegments.forEach(segment => {
    if (segment === "..") {
      // Keep the root "" segment so the pathname starts at /
      if (segments.length > 1) segments.pop();
    } else if (segment !== ".") {
      segments.push(segment);
    }
  });
  return segments.length > 1 ? segments.join("/") : "/";
}
function getInvalidPathError(char, field, dest, path) {
  return "Cannot include a '" + char + "' character in a manually specified " + ("`to." + field + "` field [" + JSON.stringify(path) + "].  Please separate it out to the ") + ("`to." + dest + "` field. Alternatively you may provide the full path as ") + "a string in <Link to=\"...\"> and the router will parse it for you.";
}
/**
 * @private
 *
 * When processing relative navigation we want to ignore ancestor routes that
 * do not contribute to the path, such that index/pathless layout routes don't
 * interfere.
 *
 * For example, when moving a route element into an index route and/or a
 * pathless layout route, relative link behavior contained within should stay
 * the same.  Both of the following examples should link back to the root:
 *
 *   <Route path="/">
 *     <Route path="accounts" element={<Link to=".."}>
 *   </Route>
 *
 *   <Route path="/">
 *     <Route path="accounts">
 *       <Route element={<AccountsLayout />}>       // <-- Does not contribute
 *         <Route index element={<Link to=".."} />  // <-- Does not contribute
 *       </Route
 *     </Route>
 *   </Route>
 */
function getPathContributingMatches(matches) {
  return matches.filter((match, index) => index === 0 || match.route.path && match.route.path.length > 0);
}
// Return the array of pathnames for the current route matches - used to
// generate the routePathnames input for resolveTo()
function getResolveToMatches(matches, v7_relativeSplatPath) {
  let pathMatches = getPathContributingMatches(matches);
  // When v7_relativeSplatPath is enabled, use the full pathname for the leaf
  // match so we include splat values for "." links.  See:
  // https://github.com/remix-run/react-router/issues/11052#issuecomment-1836589329
  if (v7_relativeSplatPath) {
    return pathMatches.map((match, idx) => idx === pathMatches.length - 1 ? match.pathname : match.pathnameBase);
  }
  return pathMatches.map(match => match.pathnameBase);
}
/**
 * @private
 */
function resolveTo(toArg, routePathnames, locationPathname, isPathRelative) {
  if (isPathRelative === void 0) {
    isPathRelative = false;
  }
  let to;
  if (typeof toArg === "string") {
    to = parsePath(toArg);
  } else {
    to = _extends({}, toArg);
    invariant(!to.pathname || !to.pathname.includes("?"), getInvalidPathError("?", "pathname", "search", to));
    invariant(!to.pathname || !to.pathname.includes("#"), getInvalidPathError("#", "pathname", "hash", to));
    invariant(!to.search || !to.search.includes("#"), getInvalidPathError("#", "search", "hash", to));
  }
  let isEmptyPath = toArg === "" || to.pathname === "";
  let toPathname = isEmptyPath ? "/" : to.pathname;
  let from;
  // Routing is relative to the current pathname if explicitly requested.
  //
  // If a pathname is explicitly provided in `to`, it should be relative to the
  // route context. This is explained in `Note on `<Link to>` values` in our
  // migration guide from v5 as a means of disambiguation between `to` values
  // that begin with `/` and those that do not. However, this is problematic for
  // `to` values that do not provide a pathname. `to` can simply be a search or
  // hash string, in which case we should assume that the navigation is relative
  // to the current location's pathname and *not* the route pathname.
  if (toPathname == null) {
    from = locationPathname;
  } else {
    let routePathnameIndex = routePathnames.length - 1;
    // With relative="route" (the default), each leading .. segment means
    // "go up one route" instead of "go up one URL segment".  This is a key
    // difference from how <a href> works and a major reason we call this a
    // "to" value instead of a "href".
    if (!isPathRelative && toPathname.startsWith("..")) {
      let toSegments = toPathname.split("/");
      while (toSegments[0] === "..") {
        toSegments.shift();
        routePathnameIndex -= 1;
      }
      to.pathname = toSegments.join("/");
    }
    from = routePathnameIndex >= 0 ? routePathnames[routePathnameIndex] : "/";
  }
  let path = resolvePath(to, from);
  // Ensure the pathname has a trailing slash if the original "to" had one
  let hasExplicitTrailingSlash = toPathname && toPathname !== "/" && toPathname.endsWith("/");
  // Or if this was a link to the current path which has a trailing slash
  let hasCurrentTrailingSlash = (isEmptyPath || toPathname === ".") && locationPathname.endsWith("/");
  if (!path.pathname.endsWith("/") && (hasExplicitTrailingSlash || hasCurrentTrailingSlash)) {
    path.pathname += "/";
  }
  return path;
}
/**
 * @private
 */
function getToPathname(to) {
  // Empty strings should be treated the same as / paths
  return to === "" || to.pathname === "" ? "/" : typeof to === "string" ? parsePath(to).pathname : to.pathname;
}
/**
 * @private
 */
const joinPaths = paths => paths.join("/").replace(/\/\/+/g, "/");
/**
 * @private
 */
const normalizePathname = pathname => pathname.replace(/\/+$/, "").replace(/^\/*/, "/");
/**
 * @private
 */
const normalizeSearch = search => !search || search === "?" ? "" : search.startsWith("?") ? search : "?" + search;
/**
 * @private
 */
const normalizeHash = hash => !hash || hash === "#" ? "" : hash.startsWith("#") ? hash : "#" + hash;
/**
 * This is a shortcut for creating `application/json` responses. Converts `data`
 * to JSON and sets the `Content-Type` header.
 *
 * @deprecated The `json` method is deprecated in favor of returning raw objects.
 * This method will be removed in v7.
 */
const json = function json(data, init) {
  if (init === void 0) {
    init = {};
  }
  let responseInit = typeof init === "number" ? {
    status: init
  } : init;
  let headers = new Headers(responseInit.headers);
  if (!headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json; charset=utf-8");
  }
  return new Response(JSON.stringify(data), _extends({}, responseInit, {
    headers
  }));
};
class DataWithResponseInit {
  constructor(data, init) {
    this.type = "DataWithResponseInit";
    this.data = data;
    this.init = init || null;
  }
}
/**
 * Create "responses" that contain `status`/`headers` without forcing
 * serialization into an actual `Response` - used by Remix single fetch
 */
function data(data, init) {
  return new DataWithResponseInit(data, typeof init === "number" ? {
    status: init
  } : init);
}
class AbortedDeferredError extends Error {}
class DeferredData {
  constructor(data, responseInit) {
    this.pendingKeysSet = new Set();
    this.subscribers = new Set();
    this.deferredKeys = [];
    invariant(data && typeof data === "object" && !Array.isArray(data), "defer() only accepts plain objects");
    // Set up an AbortController + Promise we can race against to exit early
    // cancellation
    let reject;
    this.abortPromise = new Promise((_, r) => reject = r);
    this.controller = new AbortController();
    let onAbort = () => reject(new AbortedDeferredError("Deferred data aborted"));
    this.unlistenAbortSignal = () => this.controller.signal.removeEventListener("abort", onAbort);
    this.controller.signal.addEventListener("abort", onAbort);
    this.data = Object.entries(data).reduce((acc, _ref2) => {
      let [key, value] = _ref2;
      return Object.assign(acc, {
        [key]: this.trackPromise(key, value)
      });
    }, {});
    if (this.done) {
      // All incoming values were resolved
      this.unlistenAbortSignal();
    }
    this.init = responseInit;
  }
  trackPromise(key, value) {
    if (!(value instanceof Promise)) {
      return value;
    }
    this.deferredKeys.push(key);
    this.pendingKeysSet.add(key);
    // We store a little wrapper promise that will be extended with
    // _data/_error props upon resolve/reject
    let promise = Promise.race([value, this.abortPromise]).then(data => this.onSettle(promise, key, undefined, data), error => this.onSettle(promise, key, error));
    // Register rejection listeners to avoid uncaught promise rejections on
    // errors or aborted deferred values
    promise.catch(() => {});
    Object.defineProperty(promise, "_tracked", {
      get: () => true
    });
    return promise;
  }
  onSettle(promise, key, error, data) {
    if (this.controller.signal.aborted && error instanceof AbortedDeferredError) {
      this.unlistenAbortSignal();
      Object.defineProperty(promise, "_error", {
        get: () => error
      });
      return Promise.reject(error);
    }
    this.pendingKeysSet.delete(key);
    if (this.done) {
      // Nothing left to abort!
      this.unlistenAbortSignal();
    }
    // If the promise was resolved/rejected with undefined, we'll throw an error as you
    // should always resolve with a value or null
    if (error === undefined && data === undefined) {
      let undefinedError = new Error("Deferred data for key \"" + key + "\" resolved/rejected with `undefined`, " + "you must resolve/reject with a value or `null`.");
      Object.defineProperty(promise, "_error", {
        get: () => undefinedError
      });
      this.emit(false, key);
      return Promise.reject(undefinedError);
    }
    if (data === undefined) {
      Object.defineProperty(promise, "_error", {
        get: () => error
      });
      this.emit(false, key);
      return Promise.reject(error);
    }
    Object.defineProperty(promise, "_data", {
      get: () => data
    });
    this.emit(false, key);
    return data;
  }
  emit(aborted, settledKey) {
    this.subscribers.forEach(subscriber => subscriber(aborted, settledKey));
  }
  subscribe(fn) {
    this.subscribers.add(fn);
    return () => this.subscribers.delete(fn);
  }
  cancel() {
    this.controller.abort();
    this.pendingKeysSet.forEach((v, k) => this.pendingKeysSet.delete(k));
    this.emit(true);
  }
  async resolveData(signal) {
    let aborted = false;
    if (!this.done) {
      let onAbort = () => this.cancel();
      signal.addEventListener("abort", onAbort);
      aborted = await new Promise(resolve => {
        this.subscribe(aborted => {
          signal.removeEventListener("abort", onAbort);
          if (aborted || this.done) {
            resolve(aborted);
          }
        });
      });
    }
    return aborted;
  }
  get done() {
    return this.pendingKeysSet.size === 0;
  }
  get unwrappedData() {
    invariant(this.data !== null && this.done, "Can only unwrap data on initialized and settled deferreds");
    return Object.entries(this.data).reduce((acc, _ref3) => {
      let [key, value] = _ref3;
      return Object.assign(acc, {
        [key]: unwrapTrackedPromise(value)
      });
    }, {});
  }
  get pendingKeys() {
    return Array.from(this.pendingKeysSet);
  }
}
function isTrackedPromise(value) {
  return value instanceof Promise && value._tracked === true;
}
function unwrapTrackedPromise(value) {
  if (!isTrackedPromise(value)) {
    return value;
  }
  if (value._error) {
    throw value._error;
  }
  return value._data;
}
/**
 * @deprecated The `defer` method is deprecated in favor of returning raw
 * objects. This method will be removed in v7.
 */
const defer = function defer(data, init) {
  if (init === void 0) {
    init = {};
  }
  let responseInit = typeof init === "number" ? {
    status: init
  } : init;
  return new DeferredData(data, responseInit);
};
/**
 * A redirect response. Sets the status code and the `Location` header.
 * Defaults to "302 Found".
 */
const redirect = function redirect(url, init) {
  if (init === void 0) {
    init = 302;
  }
  let responseInit = init;
  if (typeof responseInit === "number") {
    responseInit = {
      status: responseInit
    };
  } else if (typeof responseInit.status === "undefined") {
    responseInit.status = 302;
  }
  let headers = new Headers(responseInit.headers);
  headers.set("Location", url);
  return new Response(null, _extends({}, responseInit, {
    headers
  }));
};
/**
 * A redirect response that will force a document reload to the new location.
 * Sets the status code and the `Location` header.
 * Defaults to "302 Found".
 */
const redirectDocument = (url, init) => {
  let response = redirect(url, init);
  response.headers.set("X-Remix-Reload-Document", "true");
  return response;
};
/**
 * A redirect response that will perform a `history.replaceState` instead of a
 * `history.pushState` for client-side navigation redirects.
 * Sets the status code and the `Location` header.
 * Defaults to "302 Found".
 */
const replace = (url, init) => {
  let response = redirect(url, init);
  response.headers.set("X-Remix-Replace", "true");
  return response;
};
/**
 * @private
 * Utility class we use to hold auto-unwrapped 4xx/5xx Response bodies
 *
 * We don't export the class for public use since it's an implementation
 * detail, but we export the interface above so folks can build their own
 * abstractions around instances via isRouteErrorResponse()
 */
class ErrorResponseImpl {
  constructor(status, statusText, data, internal) {
    if (internal === void 0) {
      internal = false;
    }
    this.status = status;
    this.statusText = statusText || "";
    this.internal = internal;
    if (data instanceof Error) {
      this.data = data.toString();
      this.error = data;
    } else {
      this.data = data;
    }
  }
}
/**
 * Check if the given error is an ErrorResponse generated from a 4xx/5xx
 * Response thrown from an action/loader
 */
function isRouteErrorResponse(error) {
  return error != null && typeof error.status === "number" && typeof error.statusText === "string" && typeof error.internal === "boolean" && "data" in error;
}

const validMutationMethodsArr = ["post", "put", "patch", "delete"];
const validMutationMethods = new Set(validMutationMethodsArr);
const validRequestMethodsArr = ["get", ...validMutationMethodsArr];
const validRequestMethods = new Set(validRequestMethodsArr);
const redirectStatusCodes = new Set([301, 302, 303, 307, 308]);
const redirectPreserveMethodStatusCodes = new Set([307, 308]);
const IDLE_NAVIGATION = {
  state: "idle",
  location: undefined,
  formMethod: undefined,
  formAction: undefined,
  formEncType: undefined,
  formData: undefined,
  json: undefined,
  text: undefined
};
const IDLE_FETCHER = {
  state: "idle",
  data: undefined,
  formMethod: undefined,
  formAction: undefined,
  formEncType: undefined,
  formData: undefined,
  json: undefined,
  text: undefined
};
const IDLE_BLOCKER = {
  state: "unblocked",
  proceed: undefined,
  reset: undefined,
  location: undefined
};
const ABSOLUTE_URL_REGEX = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i;
const defaultMapRouteProperties = route => ({
  hasErrorBoundary: Boolean(route.hasErrorBoundary)
});
const TRANSITIONS_STORAGE_KEY = "remix-router-transitions";
//#endregion
////////////////////////////////////////////////////////////////////////////////
//#region createRouter
////////////////////////////////////////////////////////////////////////////////
/**
 * Create a router and listen to history POP navigations
 */
function createRouter(init) {
  const routerWindow = init.window ? init.window : typeof window !== "undefined" ? window : undefined;
  const isBrowser = typeof routerWindow !== "undefined" && typeof routerWindow.document !== "undefined" && typeof routerWindow.document.createElement !== "undefined";
  const isServer = !isBrowser;
  invariant(init.routes.length > 0, "You must provide a non-empty routes array to createRouter");
  let mapRouteProperties;
  if (init.mapRouteProperties) {
    mapRouteProperties = init.mapRouteProperties;
  } else if (init.detectErrorBoundary) {
    // If they are still using the deprecated version, wrap it with the new API
    let detectErrorBoundary = init.detectErrorBoundary;
    mapRouteProperties = route => ({
      hasErrorBoundary: detectErrorBoundary(route)
    });
  } else {
    mapRouteProperties = defaultMapRouteProperties;
  }
  // Routes keyed by ID
  let manifest = {};
  // Routes in tree format for matching
  let dataRoutes = convertRoutesToDataRoutes(init.routes, mapRouteProperties, undefined, manifest);
  let inFlightDataRoutes;
  let basename = init.basename || "/";
  let dataStrategyImpl = init.dataStrategy || defaultDataStrategy;
  let patchRoutesOnNavigationImpl = init.patchRoutesOnNavigation;
  // Config driven behavior flags
  let future = _extends({
    v7_fetcherPersist: false,
    v7_normalizeFormMethod: false,
    v7_partialHydration: false,
    v7_prependBasename: false,
    v7_relativeSplatPath: false,
    v7_skipActionErrorRevalidation: false
  }, init.future);
  // Cleanup function for history
  let unlistenHistory = null;
  // Externally-provided functions to call on all state changes
  let subscribers = new Set();
  // Externally-provided object to hold scroll restoration locations during routing
  let savedScrollPositions = null;
  // Externally-provided function to get scroll restoration keys
  let getScrollRestorationKey = null;
  // Externally-provided function to get current scroll position
  let getScrollPosition = null;
  // One-time flag to control the initial hydration scroll restoration.  Because
  // we don't get the saved positions from <ScrollRestoration /> until _after_
  // the initial render, we need to manually trigger a separate updateState to
  // send along the restoreScrollPosition
  // Set to true if we have `hydrationData` since we assume we were SSR'd and that
  // SSR did the initial scroll restoration.
  let initialScrollRestored = init.hydrationData != null;
  let initialMatches = matchRoutes(dataRoutes, init.history.location, basename);
  let initialMatchesIsFOW = false;
  let initialErrors = null;
  if (initialMatches == null && !patchRoutesOnNavigationImpl) {
    // If we do not match a user-provided-route, fall back to the root
    // to allow the error boundary to take over
    let error = getInternalRouterError(404, {
      pathname: init.history.location.pathname
    });
    let {
      matches,
      route
    } = getShortCircuitMatches(dataRoutes);
    initialMatches = matches;
    initialErrors = {
      [route.id]: error
    };
  }
  // In SPA apps, if the user provided a patchRoutesOnNavigation implementation and
  // our initial match is a splat route, clear them out so we run through lazy
  // discovery on hydration in case there's a more accurate lazy route match.
  // In SSR apps (with `hydrationData`), we expect that the server will send
  // up the proper matched routes so we don't want to run lazy discovery on
  // initial hydration and want to hydrate into the splat route.
  if (initialMatches && !init.hydrationData) {
    let fogOfWar = checkFogOfWar(initialMatches, dataRoutes, init.history.location.pathname);
    if (fogOfWar.active) {
      initialMatches = null;
    }
  }
  let initialized;
  if (!initialMatches) {
    initialized = false;
    initialMatches = [];
    // If partial hydration and fog of war is enabled, we will be running
    // `patchRoutesOnNavigation` during hydration so include any partial matches as
    // the initial matches so we can properly render `HydrateFallback`'s
    if (future.v7_partialHydration) {
      let fogOfWar = checkFogOfWar(null, dataRoutes, init.history.location.pathname);
      if (fogOfWar.active && fogOfWar.matches) {
        initialMatchesIsFOW = true;
        initialMatches = fogOfWar.matches;
      }
    }
  } else if (initialMatches.some(m => m.route.lazy)) {
    // All initialMatches need to be loaded before we're ready.  If we have lazy
    // functions around still then we'll need to run them in initialize()
    initialized = false;
  } else if (!initialMatches.some(m => m.route.loader)) {
    // If we've got no loaders to run, then we're good to go
    initialized = true;
  } else if (future.v7_partialHydration) {
    // If partial hydration is enabled, we're initialized so long as we were
    // provided with hydrationData for every route with a loader, and no loaders
    // were marked for explicit hydration
    let loaderData = init.hydrationData ? init.hydrationData.loaderData : null;
    let errors = init.hydrationData ? init.hydrationData.errors : null;
    // If errors exist, don't consider routes below the boundary
    if (errors) {
      let idx = initialMatches.findIndex(m => errors[m.route.id] !== undefined);
      initialized = initialMatches.slice(0, idx + 1).every(m => !shouldLoadRouteOnHydration(m.route, loaderData, errors));
    } else {
      initialized = initialMatches.every(m => !shouldLoadRouteOnHydration(m.route, loaderData, errors));
    }
  } else {
    // Without partial hydration - we're initialized if we were provided any
    // hydrationData - which is expected to be complete
    initialized = init.hydrationData != null;
  }
  let router;
  let state = {
    historyAction: init.history.action,
    location: init.history.location,
    matches: initialMatches,
    initialized,
    navigation: IDLE_NAVIGATION,
    // Don't restore on initial updateState() if we were SSR'd
    restoreScrollPosition: init.hydrationData != null ? false : null,
    preventScrollReset: false,
    revalidation: "idle",
    loaderData: init.hydrationData && init.hydrationData.loaderData || {},
    actionData: init.hydrationData && init.hydrationData.actionData || null,
    errors: init.hydrationData && init.hydrationData.errors || initialErrors,
    fetchers: new Map(),
    blockers: new Map()
  };
  // -- Stateful internal variables to manage navigations --
  // Current navigation in progress (to be committed in completeNavigation)
  let pendingAction = Action.Pop;
  // Should the current navigation prevent the scroll reset if scroll cannot
  // be restored?
  let pendingPreventScrollReset = false;
  // AbortController for the active navigation
  let pendingNavigationController;
  // Should the current navigation enable document.startViewTransition?
  let pendingViewTransitionEnabled = false;
  // Store applied view transitions so we can apply them on POP
  let appliedViewTransitions = new Map();
  // Cleanup function for persisting applied transitions to sessionStorage
  let removePageHideEventListener = null;
  // We use this to avoid touching history in completeNavigation if a
  // revalidation is entirely uninterrupted
  let isUninterruptedRevalidation = false;
  // Use this internal flag to force revalidation of all loaders:
  //  - submissions (completed or interrupted)
  //  - useRevalidator()
  //  - X-Remix-Revalidate (from redirect)
  let isRevalidationRequired = false;
  // Use this internal array to capture routes that require revalidation due
  // to a cancelled deferred on action submission
  let cancelledDeferredRoutes = [];
  // Use this internal array to capture fetcher loads that were cancelled by an
  // action navigation and require revalidation
  let cancelledFetcherLoads = new Set();
  // AbortControllers for any in-flight fetchers
  let fetchControllers = new Map();
  // Track loads based on the order in which they started
  let incrementingLoadId = 0;
  // Track the outstanding pending navigation data load to be compared against
  // the globally incrementing load when a fetcher load lands after a completed
  // navigation
  let pendingNavigationLoadId = -1;
  // Fetchers that triggered data reloads as a result of their actions
  let fetchReloadIds = new Map();
  // Fetchers that triggered redirect navigations
  let fetchRedirectIds = new Set();
  // Most recent href/match for fetcher.load calls for fetchers
  let fetchLoadMatches = new Map();
  // Ref-count mounted fetchers so we know when it's ok to clean them up
  let activeFetchers = new Map();
  // Fetchers that have requested a delete when using v7_fetcherPersist,
  // they'll be officially removed after they return to idle
  let deletedFetchers = new Set();
  // Store DeferredData instances for active route matches.  When a
  // route loader returns defer() we stick one in here.  Then, when a nested
  // promise resolves we update loaderData.  If a new navigation starts we
  // cancel active deferreds for eliminated routes.
  let activeDeferreds = new Map();
  // Store blocker functions in a separate Map outside of router state since
  // we don't need to update UI state if they change
  let blockerFunctions = new Map();
  // Flag to ignore the next history update, so we can revert the URL change on
  // a POP navigation that was blocked by the user without touching router state
  let unblockBlockerHistoryUpdate = undefined;
  // Initialize the router, all side effects should be kicked off from here.
  // Implemented as a Fluent API for ease of:
  //   let router = createRouter(init).initialize();
  function initialize() {
    // If history informs us of a POP navigation, start the navigation but do not update
    // state.  We'll update our own state once the navigation completes
    unlistenHistory = init.history.listen(_ref => {
      let {
        action: historyAction,
        location,
        delta
      } = _ref;
      // Ignore this event if it was just us resetting the URL from a
      // blocked POP navigation
      if (unblockBlockerHistoryUpdate) {
        unblockBlockerHistoryUpdate();
        unblockBlockerHistoryUpdate = undefined;
        return;
      }
      warning(blockerFunctions.size === 0 || delta != null, "You are trying to use a blocker on a POP navigation to a location " + "that was not created by @remix-run/router. This will fail silently in " + "production. This can happen if you are navigating outside the router " + "via `window.history.pushState`/`window.location.hash` instead of using " + "router navigation APIs.  This can also happen if you are using " + "createHashRouter and the user manually changes the URL.");
      let blockerKey = shouldBlockNavigation({
        currentLocation: state.location,
        nextLocation: location,
        historyAction
      });
      if (blockerKey && delta != null) {
        // Restore the URL to match the current UI, but don't update router state
        let nextHistoryUpdatePromise = new Promise(resolve => {
          unblockBlockerHistoryUpdate = resolve;
        });
        init.history.go(delta * -1);
        // Put the blocker into a blocked state
        updateBlocker(blockerKey, {
          state: "blocked",
          location,
          proceed() {
            updateBlocker(blockerKey, {
              state: "proceeding",
              proceed: undefined,
              reset: undefined,
              location
            });
            // Re-do the same POP navigation we just blocked, after the url
            // restoration is also complete.  See:
            // https://github.com/remix-run/react-router/issues/11613
            nextHistoryUpdatePromise.then(() => init.history.go(delta));
          },
          reset() {
            let blockers = new Map(state.blockers);
            blockers.set(blockerKey, IDLE_BLOCKER);
            updateState({
              blockers
            });
          }
        });
        return;
      }
      return startNavigation(historyAction, location);
    });
    if (isBrowser) {
      // FIXME: This feels gross.  How can we cleanup the lines between
      // scrollRestoration/appliedTransitions persistance?
      restoreAppliedTransitions(routerWindow, appliedViewTransitions);
      let _saveAppliedTransitions = () => persistAppliedTransitions(routerWindow, appliedViewTransitions);
      routerWindow.addEventListener("pagehide", _saveAppliedTransitions);
      removePageHideEventListener = () => routerWindow.removeEventListener("pagehide", _saveAppliedTransitions);
    }
    // Kick off initial data load if needed.  Use Pop to avoid modifying history
    // Note we don't do any handling of lazy here.  For SPA's it'll get handled
    // in the normal navigation flow.  For SSR it's expected that lazy modules are
    // resolved prior to router creation since we can't go into a fallbackElement
    // UI for SSR'd apps
    if (!state.initialized) {
      startNavigation(Action.Pop, state.location, {
        initialHydration: true
      });
    }
    return router;
  }
  // Clean up a router and it's side effects
  function dispose() {
    if (unlistenHistory) {
      unlistenHistory();
    }
    if (removePageHideEventListener) {
      removePageHideEventListener();
    }
    subscribers.clear();
    pendingNavigationController && pendingNavigationController.abort();
    state.fetchers.forEach((_, key) => deleteFetcher(key));
    state.blockers.forEach((_, key) => deleteBlocker(key));
  }
  // Subscribe to state updates for the router
  function subscribe(fn) {
    subscribers.add(fn);
    return () => subscribers.delete(fn);
  }
  // Update our state and notify the calling context of the change
  function updateState(newState, opts) {
    if (opts === void 0) {
      opts = {};
    }
    state = _extends({}, state, newState);
    // Prep fetcher cleanup so we can tell the UI which fetcher data entries
    // can be removed
    let completedFetchers = [];
    let deletedFetchersKeys = [];
    if (future.v7_fetcherPersist) {
      state.fetchers.forEach((fetcher, key) => {
        if (fetcher.state === "idle") {
          if (deletedFetchers.has(key)) {
            // Unmounted from the UI and can be totally removed
            deletedFetchersKeys.push(key);
          } else {
            // Returned to idle but still mounted in the UI, so semi-remains for
            // revalidations and such
            completedFetchers.push(key);
          }
        }
      });
    }
    // Remove any lingering deleted fetchers that have already been removed
    // from state.fetchers
    deletedFetchers.forEach(key => {
      if (!state.fetchers.has(key) && !fetchControllers.has(key)) {
        deletedFetchersKeys.push(key);
      }
    });
    // Iterate over a local copy so that if flushSync is used and we end up
    // removing and adding a new subscriber due to the useCallback dependencies,
    // we don't get ourselves into a loop calling the new subscriber immediately
    [...subscribers].forEach(subscriber => subscriber(state, {
      deletedFetchers: deletedFetchersKeys,
      viewTransitionOpts: opts.viewTransitionOpts,
      flushSync: opts.flushSync === true
    }));
    // Remove idle fetchers from state since we only care about in-flight fetchers.
    if (future.v7_fetcherPersist) {
      completedFetchers.forEach(key => state.fetchers.delete(key));
      deletedFetchersKeys.forEach(key => deleteFetcher(key));
    } else {
      // We already called deleteFetcher() on these, can remove them from this
      // Set now that we've handed the keys off to the data layer
      deletedFetchersKeys.forEach(key => deletedFetchers.delete(key));
    }
  }
  // Complete a navigation returning the state.navigation back to the IDLE_NAVIGATION
  // and setting state.[historyAction/location/matches] to the new route.
  // - Location is a required param
  // - Navigation will always be set to IDLE_NAVIGATION
  // - Can pass any other state in newState
  function completeNavigation(location, newState, _temp) {
    var _location$state, _location$state2;
    let {
      flushSync
    } = _temp === void 0 ? {} : _temp;
    // Deduce if we're in a loading/actionReload state:
    // - We have committed actionData in the store
    // - The current navigation was a mutation submission
    // - We're past the submitting state and into the loading state
    // - The location being loaded is not the result of a redirect
    let isActionReload = state.actionData != null && state.navigation.formMethod != null && isMutationMethod(state.navigation.formMethod) && state.navigation.state === "loading" && ((_location$state = location.state) == null ? void 0 : _location$state._isRedirect) !== true;
    let actionData;
    if (newState.actionData) {
      if (Object.keys(newState.actionData).length > 0) {
        actionData = newState.actionData;
      } else {
        // Empty actionData -> clear prior actionData due to an action error
        actionData = null;
      }
    } else if (isActionReload) {
      // Keep the current data if we're wrapping up the action reload
      actionData = state.actionData;
    } else {
      // Clear actionData on any other completed navigations
      actionData = null;
    }
    // Always preserve any existing loaderData from re-used routes
    let loaderData = newState.loaderData ? mergeLoaderData(state.loaderData, newState.loaderData, newState.matches || [], newState.errors) : state.loaderData;
    // On a successful navigation we can assume we got through all blockers
    // so we can start fresh
    let blockers = state.blockers;
    if (blockers.size > 0) {
      blockers = new Map(blockers);
      blockers.forEach((_, k) => blockers.set(k, IDLE_BLOCKER));
    }
    // Always respect the user flag.  Otherwise don't reset on mutation
    // submission navigations unless they redirect
    let preventScrollReset = pendingPreventScrollReset === true || state.navigation.formMethod != null && isMutationMethod(state.navigation.formMethod) && ((_location$state2 = location.state) == null ? void 0 : _location$state2._isRedirect) !== true;
    // Commit any in-flight routes at the end of the HMR revalidation "navigation"
    if (inFlightDataRoutes) {
      dataRoutes = inFlightDataRoutes;
      inFlightDataRoutes = undefined;
    }
    if (isUninterruptedRevalidation) ; else if (pendingAction === Action.Pop) ; else if (pendingAction === Action.Push) {
      init.history.push(location, location.state);
    } else if (pendingAction === Action.Replace) {
      init.history.replace(location, location.state);
    }
    let viewTransitionOpts;
    // On POP, enable transitions if they were enabled on the original navigation
    if (pendingAction === Action.Pop) {
      // Forward takes precedence so they behave like the original navigation
      let priorPaths = appliedViewTransitions.get(state.location.pathname);
      if (priorPaths && priorPaths.has(location.pathname)) {
        viewTransitionOpts = {
          currentLocation: state.location,
          nextLocation: location
        };
      } else if (appliedViewTransitions.has(location.pathname)) {
        // If we don't have a previous forward nav, assume we're popping back to
        // the new location and enable if that location previously enabled
        viewTransitionOpts = {
          currentLocation: location,
          nextLocation: state.location
        };
      }
    } else if (pendingViewTransitionEnabled) {
      // Store the applied transition on PUSH/REPLACE
      let toPaths = appliedViewTransitions.get(state.location.pathname);
      if (toPaths) {
        toPaths.add(location.pathname);
      } else {
        toPaths = new Set([location.pathname]);
        appliedViewTransitions.set(state.location.pathname, toPaths);
      }
      viewTransitionOpts = {
        currentLocation: state.location,
        nextLocation: location
      };
    }
    updateState(_extends({}, newState, {
      actionData,
      loaderData,
      historyAction: pendingAction,
      location,
      initialized: true,
      navigation: IDLE_NAVIGATION,
      revalidation: "idle",
      restoreScrollPosition: getSavedScrollPosition(location, newState.matches || state.matches),
      preventScrollReset,
      blockers
    }), {
      viewTransitionOpts,
      flushSync: flushSync === true
    });
    // Reset stateful navigation vars
    pendingAction = Action.Pop;
    pendingPreventScrollReset = false;
    pendingViewTransitionEnabled = false;
    isUninterruptedRevalidation = false;
    isRevalidationRequired = false;
    cancelledDeferredRoutes = [];
  }
  // Trigger a navigation event, which can either be a numerical POP or a PUSH
  // replace with an optional submission
  async function navigate(to, opts) {
    if (typeof to === "number") {
      init.history.go(to);
      return;
    }
    let normalizedPath = normalizeTo(state.location, state.matches, basename, future.v7_prependBasename, to, future.v7_relativeSplatPath, opts == null ? void 0 : opts.fromRouteId, opts == null ? void 0 : opts.relative);
    let {
      path,
      submission,
      error
    } = normalizeNavigateOptions(future.v7_normalizeFormMethod, false, normalizedPath, opts);
    let currentLocation = state.location;
    let nextLocation = createLocation(state.location, path, opts && opts.state);
    // When using navigate as a PUSH/REPLACE we aren't reading an already-encoded
    // URL from window.location, so we need to encode it here so the behavior
    // remains the same as POP and non-data-router usages.  new URL() does all
    // the same encoding we'd get from a history.pushState/window.location read
    // without having to touch history
    nextLocation = _extends({}, nextLocation, init.history.encodeLocation(nextLocation));
    let userReplace = opts && opts.replace != null ? opts.replace : undefined;
    let historyAction = Action.Push;
    if (userReplace === true) {
      historyAction = Action.Replace;
    } else if (userReplace === false) ; else if (submission != null && isMutationMethod(submission.formMethod) && submission.formAction === state.location.pathname + state.location.search) {
      // By default on submissions to the current location we REPLACE so that
      // users don't have to double-click the back button to get to the prior
      // location.  If the user redirects to a different location from the
      // action/loader this will be ignored and the redirect will be a PUSH
      historyAction = Action.Replace;
    }
    let preventScrollReset = opts && "preventScrollReset" in opts ? opts.preventScrollReset === true : undefined;
    let flushSync = (opts && opts.flushSync) === true;
    let blockerKey = shouldBlockNavigation({
      currentLocation,
      nextLocation,
      historyAction
    });
    if (blockerKey) {
      // Put the blocker into a blocked state
      updateBlocker(blockerKey, {
        state: "blocked",
        location: nextLocation,
        proceed() {
          updateBlocker(blockerKey, {
            state: "proceeding",
            proceed: undefined,
            reset: undefined,
            location: nextLocation
          });
          // Send the same navigation through
          navigate(to, opts);
        },
        reset() {
          let blockers = new Map(state.blockers);
          blockers.set(blockerKey, IDLE_BLOCKER);
          updateState({
            blockers
          });
        }
      });
      return;
    }
    return await startNavigation(historyAction, nextLocation, {
      submission,
      // Send through the formData serialization error if we have one so we can
      // render at the right error boundary after we match routes
      pendingError: error,
      preventScrollReset,
      replace: opts && opts.replace,
      enableViewTransition: opts && opts.viewTransition,
      flushSync
    });
  }
  // Revalidate all current loaders.  If a navigation is in progress or if this
  // is interrupted by a navigation, allow this to "succeed" by calling all
  // loaders during the next loader round
  function revalidate() {
    interruptActiveLoads();
    updateState({
      revalidation: "loading"
    });
    // If we're currently submitting an action, we don't need to start a new
    // navigation, we'll just let the follow up loader execution call all loaders
    if (state.navigation.state === "submitting") {
      return;
    }
    // If we're currently in an idle state, start a new navigation for the current
    // action/location and mark it as uninterrupted, which will skip the history
    // update in completeNavigation
    if (state.navigation.state === "idle") {
      startNavigation(state.historyAction, state.location, {
        startUninterruptedRevalidation: true
      });
      return;
    }
    // Otherwise, if we're currently in a loading state, just start a new
    // navigation to the navigation.location but do not trigger an uninterrupted
    // revalidation so that history correctly updates once the navigation completes
    startNavigation(pendingAction || state.historyAction, state.navigation.location, {
      overrideNavigation: state.navigation,
      // Proxy through any rending view transition
      enableViewTransition: pendingViewTransitionEnabled === true
    });
  }
  // Start a navigation to the given action/location.  Can optionally provide a
  // overrideNavigation which will override the normalLoad in the case of a redirect
  // navigation
  async function startNavigation(historyAction, location, opts) {
    // Abort any in-progress navigations and start a new one. Unset any ongoing
    // uninterrupted revalidations unless told otherwise, since we want this
    // new navigation to update history normally
    pendingNavigationController && pendingNavigationController.abort();
    pendingNavigationController = null;
    pendingAction = historyAction;
    isUninterruptedRevalidation = (opts && opts.startUninterruptedRevalidation) === true;
    // Save the current scroll position every time we start a new navigation,
    // and track whether we should reset scroll on completion
    saveScrollPosition(state.location, state.matches);
    pendingPreventScrollReset = (opts && opts.preventScrollReset) === true;
    pendingViewTransitionEnabled = (opts && opts.enableViewTransition) === true;
    let routesToUse = inFlightDataRoutes || dataRoutes;
    let loadingNavigation = opts && opts.overrideNavigation;
    let matches = opts != null && opts.initialHydration && state.matches && state.matches.length > 0 && !initialMatchesIsFOW ?
    // `matchRoutes()` has already been called if we're in here via `router.initialize()`
    state.matches : matchRoutes(routesToUse, location, basename);
    let flushSync = (opts && opts.flushSync) === true;
    // Short circuit if it's only a hash change and not a revalidation or
    // mutation submission.
    //
    // Ignore on initial page loads because since the initial hydration will always
    // be "same hash".  For example, on /page#hash and submit a <Form method="post">
    // which will default to a navigation to /page
    if (matches && state.initialized && !isRevalidationRequired && isHashChangeOnly(state.location, location) && !(opts && opts.submission && isMutationMethod(opts.submission.formMethod))) {
      completeNavigation(location, {
        matches
      }, {
        flushSync
      });
      return;
    }
    let fogOfWar = checkFogOfWar(matches, routesToUse, location.pathname);
    if (fogOfWar.active && fogOfWar.matches) {
      matches = fogOfWar.matches;
    }
    // Short circuit with a 404 on the root error boundary if we match nothing
    if (!matches) {
      let {
        error,
        notFoundMatches,
        route
      } = handleNavigational404(location.pathname);
      completeNavigation(location, {
        matches: notFoundMatches,
        loaderData: {},
        errors: {
          [route.id]: error
        }
      }, {
        flushSync
      });
      return;
    }
    // Create a controller/Request for this navigation
    pendingNavigationController = new AbortController();
    let request = createClientSideRequest(init.history, location, pendingNavigationController.signal, opts && opts.submission);
    let pendingActionResult;
    if (opts && opts.pendingError) {
      // If we have a pendingError, it means the user attempted a GET submission
      // with binary FormData so assign here and skip to handleLoaders.  That
      // way we handle calling loaders above the boundary etc.  It's not really
      // different from an actionError in that sense.
      pendingActionResult = [findNearestBoundary(matches).route.id, {
        type: ResultType.error,
        error: opts.pendingError
      }];
    } else if (opts && opts.submission && isMutationMethod(opts.submission.formMethod)) {
      // Call action if we received an action submission
      let actionResult = await handleAction(request, location, opts.submission, matches, fogOfWar.active, {
        replace: opts.replace,
        flushSync
      });
      if (actionResult.shortCircuited) {
        return;
      }
      // If we received a 404 from handleAction, it's because we couldn't lazily
      // discover the destination route so we don't want to call loaders
      if (actionResult.pendingActionResult) {
        let [routeId, result] = actionResult.pendingActionResult;
        if (isErrorResult(result) && isRouteErrorResponse(result.error) && result.error.status === 404) {
          pendingNavigationController = null;
          completeNavigation(location, {
            matches: actionResult.matches,
            loaderData: {},
            errors: {
              [routeId]: result.error
            }
          });
          return;
        }
      }
      matches = actionResult.matches || matches;
      pendingActionResult = actionResult.pendingActionResult;
      loadingNavigation = getLoadingNavigation(location, opts.submission);
      flushSync = false;
      // No need to do fog of war matching again on loader execution
      fogOfWar.active = false;
      // Create a GET request for the loaders
      request = createClientSideRequest(init.history, request.url, request.signal);
    }
    // Call loaders
    let {
      shortCircuited,
      matches: updatedMatches,
      loaderData,
      errors
    } = await handleLoaders(request, location, matches, fogOfWar.active, loadingNavigation, opts && opts.submission, opts && opts.fetcherSubmission, opts && opts.replace, opts && opts.initialHydration === true, flushSync, pendingActionResult);
    if (shortCircuited) {
      return;
    }
    // Clean up now that the action/loaders have completed.  Don't clean up if
    // we short circuited because pendingNavigationController will have already
    // been assigned to a new controller for the next navigation
    pendingNavigationController = null;
    completeNavigation(location, _extends({
      matches: updatedMatches || matches
    }, getActionDataForCommit(pendingActionResult), {
      loaderData,
      errors
    }));
  }
  // Call the action matched by the leaf route for this navigation and handle
  // redirects/errors
  async function handleAction(request, location, submission, matches, isFogOfWar, opts) {
    if (opts === void 0) {
      opts = {};
    }
    interruptActiveLoads();
    // Put us in a submitting state
    let navigation = getSubmittingNavigation(location, submission);
    updateState({
      navigation
    }, {
      flushSync: opts.flushSync === true
    });
    if (isFogOfWar) {
      let discoverResult = await discoverRoutes(matches, location.pathname, request.signal);
      if (discoverResult.type === "aborted") {
        return {
          shortCircuited: true
        };
      } else if (discoverResult.type === "error") {
        let boundaryId = findNearestBoundary(discoverResult.partialMatches).route.id;
        return {
          matches: discoverResult.partialMatches,
          pendingActionResult: [boundaryId, {
            type: ResultType.error,
            error: discoverResult.error
          }]
        };
      } else if (!discoverResult.matches) {
        let {
          notFoundMatches,
          error,
          route
        } = handleNavigational404(location.pathname);
        return {
          matches: notFoundMatches,
          pendingActionResult: [route.id, {
            type: ResultType.error,
            error
          }]
        };
      } else {
        matches = discoverResult.matches;
      }
    }
    // Call our action and get the result
    let result;
    let actionMatch = getTargetMatch(matches, location);
    if (!actionMatch.route.action && !actionMatch.route.lazy) {
      result = {
        type: ResultType.error,
        error: getInternalRouterError(405, {
          method: request.method,
          pathname: location.pathname,
          routeId: actionMatch.route.id
        })
      };
    } else {
      let results = await callDataStrategy("action", state, request, [actionMatch], matches, null);
      result = results[actionMatch.route.id];
      if (request.signal.aborted) {
        return {
          shortCircuited: true
        };
      }
    }
    if (isRedirectResult(result)) {
      let replace;
      if (opts && opts.replace != null) {
        replace = opts.replace;
      } else {
        // If the user didn't explicity indicate replace behavior, replace if
        // we redirected to the exact same location we're currently at to avoid
        // double back-buttons
        let location = normalizeRedirectLocation(result.response.headers.get("Location"), new URL(request.url), basename);
        replace = location === state.location.pathname + state.location.search;
      }
      await startRedirectNavigation(request, result, true, {
        submission,
        replace
      });
      return {
        shortCircuited: true
      };
    }
    if (isDeferredResult(result)) {
      throw getInternalRouterError(400, {
        type: "defer-action"
      });
    }
    if (isErrorResult(result)) {
      // Store off the pending error - we use it to determine which loaders
      // to call and will commit it when we complete the navigation
      let boundaryMatch = findNearestBoundary(matches, actionMatch.route.id);
      // By default, all submissions to the current location are REPLACE
      // navigations, but if the action threw an error that'll be rendered in
      // an errorElement, we fall back to PUSH so that the user can use the
      // back button to get back to the pre-submission form location to try
      // again
      if ((opts && opts.replace) !== true) {
        pendingAction = Action.Push;
      }
      return {
        matches,
        pendingActionResult: [boundaryMatch.route.id, result]
      };
    }
    return {
      matches,
      pendingActionResult: [actionMatch.route.id, result]
    };
  }
  // Call all applicable loaders for the given matches, handling redirects,
  // errors, etc.
  async function handleLoaders(request, location, matches, isFogOfWar, overrideNavigation, submission, fetcherSubmission, replace, initialHydration, flushSync, pendingActionResult) {
    // Figure out the right navigation we want to use for data loading
    let loadingNavigation = overrideNavigation || getLoadingNavigation(location, submission);
    // If this was a redirect from an action we don't have a "submission" but
    // we have it on the loading navigation so use that if available
    let activeSubmission = submission || fetcherSubmission || getSubmissionFromNavigation(loadingNavigation);
    // If this is an uninterrupted revalidation, we remain in our current idle
    // state.  If not, we need to switch to our loading state and load data,
    // preserving any new action data or existing action data (in the case of
    // a revalidation interrupting an actionReload)
    // If we have partialHydration enabled, then don't update the state for the
    // initial data load since it's not a "navigation"
    let shouldUpdateNavigationState = !isUninterruptedRevalidation && (!future.v7_partialHydration || !initialHydration);
    // When fog of war is enabled, we enter our `loading` state earlier so we
    // can discover new routes during the `loading` state.  We skip this if
    // we've already run actions since we would have done our matching already.
    // If the children() function threw then, we want to proceed with the
    // partial matches it discovered.
    if (isFogOfWar) {
      if (shouldUpdateNavigationState) {
        let actionData = getUpdatedActionData(pendingActionResult);
        updateState(_extends({
          navigation: loadingNavigation
        }, actionData !== undefined ? {
          actionData
        } : {}), {
          flushSync
        });
      }
      let discoverResult = await discoverRoutes(matches, location.pathname, request.signal);
      if (discoverResult.type === "aborted") {
        return {
          shortCircuited: true
        };
      } else if (discoverResult.type === "error") {
        let boundaryId = findNearestBoundary(discoverResult.partialMatches).route.id;
        return {
          matches: discoverResult.partialMatches,
          loaderData: {},
          errors: {
            [boundaryId]: discoverResult.error
          }
        };
      } else if (!discoverResult.matches) {
        let {
          error,
          notFoundMatches,
          route
        } = handleNavigational404(location.pathname);
        return {
          matches: notFoundMatches,
          loaderData: {},
          errors: {
            [route.id]: error
          }
        };
      } else {
        matches = discoverResult.matches;
      }
    }
    let routesToUse = inFlightDataRoutes || dataRoutes;
    let [matchesToLoad, revalidatingFetchers] = getMatchesToLoad(init.history, state, matches, activeSubmission, location, future.v7_partialHydration && initialHydration === true, future.v7_skipActionErrorRevalidation, isRevalidationRequired, cancelledDeferredRoutes, cancelledFetcherLoads, deletedFetchers, fetchLoadMatches, fetchRedirectIds, routesToUse, basename, pendingActionResult);
    // Cancel pending deferreds for no-longer-matched routes or routes we're
    // about to reload.  Note that if this is an action reload we would have
    // already cancelled all pending deferreds so this would be a no-op
    cancelActiveDeferreds(routeId => !(matches && matches.some(m => m.route.id === routeId)) || matchesToLoad && matchesToLoad.some(m => m.route.id === routeId));
    pendingNavigationLoadId = ++incrementingLoadId;
    // Short circuit if we have no loaders to run
    if (matchesToLoad.length === 0 && revalidatingFetchers.length === 0) {
      let updatedFetchers = markFetchRedirectsDone();
      completeNavigation(location, _extends({
        matches,
        loaderData: {},
        // Commit pending error if we're short circuiting
        errors: pendingActionResult && isErrorResult(pendingActionResult[1]) ? {
          [pendingActionResult[0]]: pendingActionResult[1].error
        } : null
      }, getActionDataForCommit(pendingActionResult), updatedFetchers ? {
        fetchers: new Map(state.fetchers)
      } : {}), {
        flushSync
      });
      return {
        shortCircuited: true
      };
    }
    if (shouldUpdateNavigationState) {
      let updates = {};
      if (!isFogOfWar) {
        // Only update navigation/actionNData if we didn't already do it above
        updates.navigation = loadingNavigation;
        let actionData = getUpdatedActionData(pendingActionResult);
        if (actionData !== undefined) {
          updates.actionData = actionData;
        }
      }
      if (revalidatingFetchers.length > 0) {
        updates.fetchers = getUpdatedRevalidatingFetchers(revalidatingFetchers);
      }
      updateState(updates, {
        flushSync
      });
    }
    revalidatingFetchers.forEach(rf => {
      abortFetcher(rf.key);
      if (rf.controller) {
        // Fetchers use an independent AbortController so that aborting a fetcher
        // (via deleteFetcher) does not abort the triggering navigation that
        // triggered the revalidation
        fetchControllers.set(rf.key, rf.controller);
      }
    });
    // Proxy navigation abort through to revalidation fetchers
    let abortPendingFetchRevalidations = () => revalidatingFetchers.forEach(f => abortFetcher(f.key));
    if (pendingNavigationController) {
      pendingNavigationController.signal.addEventListener("abort", abortPendingFetchRevalidations);
    }
    let {
      loaderResults,
      fetcherResults
    } = await callLoadersAndMaybeResolveData(state, matches, matchesToLoad, revalidatingFetchers, request);
    if (request.signal.aborted) {
      return {
        shortCircuited: true
      };
    }
    // Clean up _after_ loaders have completed.  Don't clean up if we short
    // circuited because fetchControllers would have been aborted and
    // reassigned to new controllers for the next navigation
    if (pendingNavigationController) {
      pendingNavigationController.signal.removeEventListener("abort", abortPendingFetchRevalidations);
    }
    revalidatingFetchers.forEach(rf => fetchControllers.delete(rf.key));
    // If any loaders returned a redirect Response, start a new REPLACE navigation
    let redirect = findRedirect(loaderResults);
    if (redirect) {
      await startRedirectNavigation(request, redirect.result, true, {
        replace
      });
      return {
        shortCircuited: true
      };
    }
    redirect = findRedirect(fetcherResults);
    if (redirect) {
      // If this redirect came from a fetcher make sure we mark it in
      // fetchRedirectIds so it doesn't get revalidated on the next set of
      // loader executions
      fetchRedirectIds.add(redirect.key);
      await startRedirectNavigation(request, redirect.result, true, {
        replace
      });
      return {
        shortCircuited: true
      };
    }
    // Process and commit output from loaders
    let {
      loaderData,
      errors
    } = processLoaderData(state, matches, loaderResults, pendingActionResult, revalidatingFetchers, fetcherResults, activeDeferreds);
    // Wire up subscribers to update loaderData as promises settle
    activeDeferreds.forEach((deferredData, routeId) => {
      deferredData.subscribe(aborted => {
        // Note: No need to updateState here since the TrackedPromise on
        // loaderData is stable across resolve/reject
        // Remove this instance if we were aborted or if promises have settled
        if (aborted || deferredData.done) {
          activeDeferreds.delete(routeId);
        }
      });
    });
    // Preserve SSR errors during partial hydration
    if (future.v7_partialHydration && initialHydration && state.errors) {
      errors = _extends({}, state.errors, errors);
    }
    let updatedFetchers = markFetchRedirectsDone();
    let didAbortFetchLoads = abortStaleFetchLoads(pendingNavigationLoadId);
    let shouldUpdateFetchers = updatedFetchers || didAbortFetchLoads || revalidatingFetchers.length > 0;
    return _extends({
      matches,
      loaderData,
      errors
    }, shouldUpdateFetchers ? {
      fetchers: new Map(state.fetchers)
    } : {});
  }
  function getUpdatedActionData(pendingActionResult) {
    if (pendingActionResult && !isErrorResult(pendingActionResult[1])) {
      // This is cast to `any` currently because `RouteData`uses any and it
      // would be a breaking change to use any.
      // TODO: v7 - change `RouteData` to use `unknown` instead of `any`
      return {
        [pendingActionResult[0]]: pendingActionResult[1].data
      };
    } else if (state.actionData) {
      if (Object.keys(state.actionData).length === 0) {
        return null;
      } else {
        return state.actionData;
      }
    }
  }
  function getUpdatedRevalidatingFetchers(revalidatingFetchers) {
    revalidatingFetchers.forEach(rf => {
      let fetcher = state.fetchers.get(rf.key);
      let revalidatingFetcher = getLoadingFetcher(undefined, fetcher ? fetcher.data : undefined);
      state.fetchers.set(rf.key, revalidatingFetcher);
    });
    return new Map(state.fetchers);
  }
  // Trigger a fetcher load/submit for the given fetcher key
  function fetch(key, routeId, href, opts) {
    if (isServer) {
      throw new Error("router.fetch() was called during the server render, but it shouldn't be. " + "You are likely calling a useFetcher() method in the body of your component. " + "Try moving it to a useEffect or a callback.");
    }
    abortFetcher(key);
    let flushSync = (opts && opts.flushSync) === true;
    let routesToUse = inFlightDataRoutes || dataRoutes;
    let normalizedPath = normalizeTo(state.location, state.matches, basename, future.v7_prependBasename, href, future.v7_relativeSplatPath, routeId, opts == null ? void 0 : opts.relative);
    let matches = matchRoutes(routesToUse, normalizedPath, basename);
    let fogOfWar = checkFogOfWar(matches, routesToUse, normalizedPath);
    if (fogOfWar.active && fogOfWar.matches) {
      matches = fogOfWar.matches;
    }
    if (!matches) {
      setFetcherError(key, routeId, getInternalRouterError(404, {
        pathname: normalizedPath
      }), {
        flushSync
      });
      return;
    }
    let {
      path,
      submission,
      error
    } = normalizeNavigateOptions(future.v7_normalizeFormMethod, true, normalizedPath, opts);
    if (error) {
      setFetcherError(key, routeId, error, {
        flushSync
      });
      return;
    }
    let match = getTargetMatch(matches, path);
    let preventScrollReset = (opts && opts.preventScrollReset) === true;
    if (submission && isMutationMethod(submission.formMethod)) {
      handleFetcherAction(key, routeId, path, match, matches, fogOfWar.active, flushSync, preventScrollReset, submission);
      return;
    }
    // Store off the match so we can call it's shouldRevalidate on subsequent
    // revalidations
    fetchLoadMatches.set(key, {
      routeId,
      path
    });
    handleFetcherLoader(key, routeId, path, match, matches, fogOfWar.active, flushSync, preventScrollReset, submission);
  }
  // Call the action for the matched fetcher.submit(), and then handle redirects,
  // errors, and revalidation
  async function handleFetcherAction(key, routeId, path, match, requestMatches, isFogOfWar, flushSync, preventScrollReset, submission) {
    interruptActiveLoads();
    fetchLoadMatches.delete(key);
    function detectAndHandle405Error(m) {
      if (!m.route.action && !m.route.lazy) {
        let error = getInternalRouterError(405, {
          method: submission.formMethod,
          pathname: path,
          routeId: routeId
        });
        setFetcherError(key, routeId, error, {
          flushSync
        });
        return true;
      }
      return false;
    }
    if (!isFogOfWar && detectAndHandle405Error(match)) {
      return;
    }
    // Put this fetcher into it's submitting state
    let existingFetcher = state.fetchers.get(key);
    updateFetcherState(key, getSubmittingFetcher(submission, existingFetcher), {
      flushSync
    });
    let abortController = new AbortController();
    let fetchRequest = createClientSideRequest(init.history, path, abortController.signal, submission);
    if (isFogOfWar) {
      let discoverResult = await discoverRoutes(requestMatches, new URL(fetchRequest.url).pathname, fetchRequest.signal, key);
      if (discoverResult.type === "aborted") {
        return;
      } else if (discoverResult.type === "error") {
        setFetcherError(key, routeId, discoverResult.error, {
          flushSync
        });
        return;
      } else if (!discoverResult.matches) {
        setFetcherError(key, routeId, getInternalRouterError(404, {
          pathname: path
        }), {
          flushSync
        });
        return;
      } else {
        requestMatches = discoverResult.matches;
        match = getTargetMatch(requestMatches, path);
        if (detectAndHandle405Error(match)) {
          return;
        }
      }
    }
    // Call the action for the fetcher
    fetchControllers.set(key, abortController);
    let originatingLoadId = incrementingLoadId;
    let actionResults = await callDataStrategy("action", state, fetchRequest, [match], requestMatches, key);
    let actionResult = actionResults[match.route.id];
    if (fetchRequest.signal.aborted) {
      // We can delete this so long as we weren't aborted by our own fetcher
      // re-submit which would have put _new_ controller is in fetchControllers
      if (fetchControllers.get(key) === abortController) {
        fetchControllers.delete(key);
      }
      return;
    }
    // When using v7_fetcherPersist, we don't want errors bubbling up to the UI
    // or redirects processed for unmounted fetchers so we just revert them to
    // idle
    if (future.v7_fetcherPersist && deletedFetchers.has(key)) {
      if (isRedirectResult(actionResult) || isErrorResult(actionResult)) {
        updateFetcherState(key, getDoneFetcher(undefined));
        return;
      }
      // Let SuccessResult's fall through for revalidation
    } else {
      if (isRedirectResult(actionResult)) {
        fetchControllers.delete(key);
        if (pendingNavigationLoadId > originatingLoadId) {
          // A new navigation was kicked off after our action started, so that
          // should take precedence over this redirect navigation.  We already
          // set isRevalidationRequired so all loaders for the new route should
          // fire unless opted out via shouldRevalidate
          updateFetcherState(key, getDoneFetcher(undefined));
          return;
        } else {
          fetchRedirectIds.add(key);
          updateFetcherState(key, getLoadingFetcher(submission));
          return startRedirectNavigation(fetchRequest, actionResult, false, {
            fetcherSubmission: submission,
            preventScrollReset
          });
        }
      }
      // Process any non-redirect errors thrown
      if (isErrorResult(actionResult)) {
        setFetcherError(key, routeId, actionResult.error);
        return;
      }
    }
    if (isDeferredResult(actionResult)) {
      throw getInternalRouterError(400, {
        type: "defer-action"
      });
    }
    // Start the data load for current matches, or the next location if we're
    // in the middle of a navigation
    let nextLocation = state.navigation.location || state.location;
    let revalidationRequest = createClientSideRequest(init.history, nextLocation, abortController.signal);
    let routesToUse = inFlightDataRoutes || dataRoutes;
    let matches = state.navigation.state !== "idle" ? matchRoutes(routesToUse, state.navigation.location, basename) : state.matches;
    invariant(matches, "Didn't find any matches after fetcher action");
    let loadId = ++incrementingLoadId;
    fetchReloadIds.set(key, loadId);
    let loadFetcher = getLoadingFetcher(submission, actionResult.data);
    state.fetchers.set(key, loadFetcher);
    let [matchesToLoad, revalidatingFetchers] = getMatchesToLoad(init.history, state, matches, submission, nextLocation, false, future.v7_skipActionErrorRevalidation, isRevalidationRequired, cancelledDeferredRoutes, cancelledFetcherLoads, deletedFetchers, fetchLoadMatches, fetchRedirectIds, routesToUse, basename, [match.route.id, actionResult]);
    // Put all revalidating fetchers into the loading state, except for the
    // current fetcher which we want to keep in it's current loading state which
    // contains it's action submission info + action data
    revalidatingFetchers.filter(rf => rf.key !== key).forEach(rf => {
      let staleKey = rf.key;
      let existingFetcher = state.fetchers.get(staleKey);
      let revalidatingFetcher = getLoadingFetcher(undefined, existingFetcher ? existingFetcher.data : undefined);
      state.fetchers.set(staleKey, revalidatingFetcher);
      abortFetcher(staleKey);
      if (rf.controller) {
        fetchControllers.set(staleKey, rf.controller);
      }
    });
    updateState({
      fetchers: new Map(state.fetchers)
    });
    let abortPendingFetchRevalidations = () => revalidatingFetchers.forEach(rf => abortFetcher(rf.key));
    abortController.signal.addEventListener("abort", abortPendingFetchRevalidations);
    let {
      loaderResults,
      fetcherResults
    } = await callLoadersAndMaybeResolveData(state, matches, matchesToLoad, revalidatingFetchers, revalidationRequest);
    if (abortController.signal.aborted) {
      return;
    }
    abortController.signal.removeEventListener("abort", abortPendingFetchRevalidations);
    fetchReloadIds.delete(key);
    fetchControllers.delete(key);
    revalidatingFetchers.forEach(r => fetchControllers.delete(r.key));
    let redirect = findRedirect(loaderResults);
    if (redirect) {
      return startRedirectNavigation(revalidationRequest, redirect.result, false, {
        preventScrollReset
      });
    }
    redirect = findRedirect(fetcherResults);
    if (redirect) {
      // If this redirect came from a fetcher make sure we mark it in
      // fetchRedirectIds so it doesn't get revalidated on the next set of
      // loader executions
      fetchRedirectIds.add(redirect.key);
      return startRedirectNavigation(revalidationRequest, redirect.result, false, {
        preventScrollReset
      });
    }
    // Process and commit output from loaders
    let {
      loaderData,
      errors
    } = processLoaderData(state, matches, loaderResults, undefined, revalidatingFetchers, fetcherResults, activeDeferreds);
    // Since we let revalidations complete even if the submitting fetcher was
    // deleted, only put it back to idle if it hasn't been deleted
    if (state.fetchers.has(key)) {
      let doneFetcher = getDoneFetcher(actionResult.data);
      state.fetchers.set(key, doneFetcher);
    }
    abortStaleFetchLoads(loadId);
    // If we are currently in a navigation loading state and this fetcher is
    // more recent than the navigation, we want the newer data so abort the
    // navigation and complete it with the fetcher data
    if (state.navigation.state === "loading" && loadId > pendingNavigationLoadId) {
      invariant(pendingAction, "Expected pending action");
      pendingNavigationController && pendingNavigationController.abort();
      completeNavigation(state.navigation.location, {
        matches,
        loaderData,
        errors,
        fetchers: new Map(state.fetchers)
      });
    } else {
      // otherwise just update with the fetcher data, preserving any existing
      // loaderData for loaders that did not need to reload.  We have to
      // manually merge here since we aren't going through completeNavigation
      updateState({
        errors,
        loaderData: mergeLoaderData(state.loaderData, loaderData, matches, errors),
        fetchers: new Map(state.fetchers)
      });
      isRevalidationRequired = false;
    }
  }
  // Call the matched loader for fetcher.load(), handling redirects, errors, etc.
  async function handleFetcherLoader(key, routeId, path, match, matches, isFogOfWar, flushSync, preventScrollReset, submission) {
    let existingFetcher = state.fetchers.get(key);
    updateFetcherState(key, getLoadingFetcher(submission, existingFetcher ? existingFetcher.data : undefined), {
      flushSync
    });
    let abortController = new AbortController();
    let fetchRequest = createClientSideRequest(init.history, path, abortController.signal);
    if (isFogOfWar) {
      let discoverResult = await discoverRoutes(matches, new URL(fetchRequest.url).pathname, fetchRequest.signal, key);
      if (discoverResult.type === "aborted") {
        return;
      } else if (discoverResult.type === "error") {
        setFetcherError(key, routeId, discoverResult.error, {
          flushSync
        });
        return;
      } else if (!discoverResult.matches) {
        setFetcherError(key, routeId, getInternalRouterError(404, {
          pathname: path
        }), {
          flushSync
        });
        return;
      } else {
        matches = discoverResult.matches;
        match = getTargetMatch(matches, path);
      }
    }
    // Call the loader for this fetcher route match
    fetchControllers.set(key, abortController);
    let originatingLoadId = incrementingLoadId;
    let results = await callDataStrategy("loader", state, fetchRequest, [match], matches, key);
    let result = results[match.route.id];
    // Deferred isn't supported for fetcher loads, await everything and treat it
    // as a normal load.  resolveDeferredData will return undefined if this
    // fetcher gets aborted, so we just leave result untouched and short circuit
    // below if that happens
    if (isDeferredResult(result)) {
      result = (await resolveDeferredData(result, fetchRequest.signal, true)) || result;
    }
    // We can delete this so long as we weren't aborted by our our own fetcher
    // re-load which would have put _new_ controller is in fetchControllers
    if (fetchControllers.get(key) === abortController) {
      fetchControllers.delete(key);
    }
    if (fetchRequest.signal.aborted) {
      return;
    }
    // We don't want errors bubbling up or redirects followed for unmounted
    // fetchers, so short circuit here if it was removed from the UI
    if (deletedFetchers.has(key)) {
      updateFetcherState(key, getDoneFetcher(undefined));
      return;
    }
    // If the loader threw a redirect Response, start a new REPLACE navigation
    if (isRedirectResult(result)) {
      if (pendingNavigationLoadId > originatingLoadId) {
        // A new navigation was kicked off after our loader started, so that
        // should take precedence over this redirect navigation
        updateFetcherState(key, getDoneFetcher(undefined));
        return;
      } else {
        fetchRedirectIds.add(key);
        await startRedirectNavigation(fetchRequest, result, false, {
          preventScrollReset
        });
        return;
      }
    }
    // Process any non-redirect errors thrown
    if (isErrorResult(result)) {
      setFetcherError(key, routeId, result.error);
      return;
    }
    invariant(!isDeferredResult(result), "Unhandled fetcher deferred data");
    // Put the fetcher back into an idle state
    updateFetcherState(key, getDoneFetcher(result.data));
  }
  /**
   * Utility function to handle redirects returned from an action or loader.
   * Normally, a redirect "replaces" the navigation that triggered it.  So, for
   * example:
   *
   *  - user is on /a
   *  - user clicks a link to /b
   *  - loader for /b redirects to /c
   *
   * In a non-JS app the browser would track the in-flight navigation to /b and
   * then replace it with /c when it encountered the redirect response.  In
   * the end it would only ever update the URL bar with /c.
   *
   * In client-side routing using pushState/replaceState, we aim to emulate
   * this behavior and we also do not update history until the end of the
   * navigation (including processed redirects).  This means that we never
   * actually touch history until we've processed redirects, so we just use
   * the history action from the original navigation (PUSH or REPLACE).
   */
  async function startRedirectNavigation(request, redirect, isNavigation, _temp2) {
    let {
      submission,
      fetcherSubmission,
      preventScrollReset,
      replace
    } = _temp2 === void 0 ? {} : _temp2;
    if (redirect.response.headers.has("X-Remix-Revalidate")) {
      isRevalidationRequired = true;
    }
    let location = redirect.response.headers.get("Location");
    invariant(location, "Expected a Location header on the redirect Response");
    location = normalizeRedirectLocation(location, new URL(request.url), basename);
    let redirectLocation = createLocation(state.location, location, {
      _isRedirect: true
    });
    if (isBrowser) {
      let isDocumentReload = false;
      if (redirect.response.headers.has("X-Remix-Reload-Document")) {
        // Hard reload if the response contained X-Remix-Reload-Document
        isDocumentReload = true;
      } else if (ABSOLUTE_URL_REGEX.test(location)) {
        const url = init.history.createURL(location);
        isDocumentReload =
        // Hard reload if it's an absolute URL to a new origin
        url.origin !== routerWindow.location.origin ||
        // Hard reload if it's an absolute URL that does not match our basename
        stripBasename(url.pathname, basename) == null;
      }
      if (isDocumentReload) {
        if (replace) {
          routerWindow.location.replace(location);
        } else {
          routerWindow.location.assign(location);
        }
        return;
      }
    }
    // There's no need to abort on redirects, since we don't detect the
    // redirect until the action/loaders have settled
    pendingNavigationController = null;
    let redirectHistoryAction = replace === true || redirect.response.headers.has("X-Remix-Replace") ? Action.Replace : Action.Push;
    // Use the incoming submission if provided, fallback on the active one in
    // state.navigation
    let {
      formMethod,
      formAction,
      formEncType
    } = state.navigation;
    if (!submission && !fetcherSubmission && formMethod && formAction && formEncType) {
      submission = getSubmissionFromNavigation(state.navigation);
    }
    // If this was a 307/308 submission we want to preserve the HTTP method and
    // re-submit the GET/POST/PUT/PATCH/DELETE as a submission navigation to the
    // redirected location
    let activeSubmission = submission || fetcherSubmission;
    if (redirectPreserveMethodStatusCodes.has(redirect.response.status) && activeSubmission && isMutationMethod(activeSubmission.formMethod)) {
      await startNavigation(redirectHistoryAction, redirectLocation, {
        submission: _extends({}, activeSubmission, {
          formAction: location
        }),
        // Preserve these flags across redirects
        preventScrollReset: preventScrollReset || pendingPreventScrollReset,
        enableViewTransition: isNavigation ? pendingViewTransitionEnabled : undefined
      });
    } else {
      // If we have a navigation submission, we will preserve it through the
      // redirect navigation
      let overrideNavigation = getLoadingNavigation(redirectLocation, submission);
      await startNavigation(redirectHistoryAction, redirectLocation, {
        overrideNavigation,
        // Send fetcher submissions through for shouldRevalidate
        fetcherSubmission,
        // Preserve these flags across redirects
        preventScrollReset: preventScrollReset || pendingPreventScrollReset,
        enableViewTransition: isNavigation ? pendingViewTransitionEnabled : undefined
      });
    }
  }
  // Utility wrapper for calling dataStrategy client-side without having to
  // pass around the manifest, mapRouteProperties, etc.
  async function callDataStrategy(type, state, request, matchesToLoad, matches, fetcherKey) {
    let results;
    let dataResults = {};
    try {
      results = await callDataStrategyImpl(dataStrategyImpl, type, state, request, matchesToLoad, matches, fetcherKey, manifest, mapRouteProperties);
    } catch (e) {
      // If the outer dataStrategy method throws, just return the error for all
      // matches - and it'll naturally bubble to the root
      matchesToLoad.forEach(m => {
        dataResults[m.route.id] = {
          type: ResultType.error,
          error: e
        };
      });
      return dataResults;
    }
    for (let [routeId, result] of Object.entries(results)) {
      if (isRedirectDataStrategyResultResult(result)) {
        let response = result.result;
        dataResults[routeId] = {
          type: ResultType.redirect,
          response: normalizeRelativeRoutingRedirectResponse(response, request, routeId, matches, basename, future.v7_relativeSplatPath)
        };
      } else {
        dataResults[routeId] = await convertDataStrategyResultToDataResult(result);
      }
    }
    return dataResults;
  }
  async function callLoadersAndMaybeResolveData(state, matches, matchesToLoad, fetchersToLoad, request) {
    let currentMatches = state.matches;
    // Kick off loaders and fetchers in parallel
    let loaderResultsPromise = callDataStrategy("loader", state, request, matchesToLoad, matches, null);
    let fetcherResultsPromise = Promise.all(fetchersToLoad.map(async f => {
      if (f.matches && f.match && f.controller) {
        let results = await callDataStrategy("loader", state, createClientSideRequest(init.history, f.path, f.controller.signal), [f.match], f.matches, f.key);
        let result = results[f.match.route.id];
        // Fetcher results are keyed by fetcher key from here on out, not routeId
        return {
          [f.key]: result
        };
      } else {
        return Promise.resolve({
          [f.key]: {
            type: ResultType.error,
            error: getInternalRouterError(404, {
              pathname: f.path
            })
          }
        });
      }
    }));
    let loaderResults = await loaderResultsPromise;
    let fetcherResults = (await fetcherResultsPromise).reduce((acc, r) => Object.assign(acc, r), {});
    await Promise.all([resolveNavigationDeferredResults(matches, loaderResults, request.signal, currentMatches, state.loaderData), resolveFetcherDeferredResults(matches, fetcherResults, fetchersToLoad)]);
    return {
      loaderResults,
      fetcherResults
    };
  }
  function interruptActiveLoads() {
    // Every interruption triggers a revalidation
    isRevalidationRequired = true;
    // Cancel pending route-level deferreds and mark cancelled routes for
    // revalidation
    cancelledDeferredRoutes.push(...cancelActiveDeferreds());
    // Abort in-flight fetcher loads
    fetchLoadMatches.forEach((_, key) => {
      if (fetchControllers.has(key)) {
        cancelledFetcherLoads.add(key);
      }
      abortFetcher(key);
    });
  }
  function updateFetcherState(key, fetcher, opts) {
    if (opts === void 0) {
      opts = {};
    }
    state.fetchers.set(key, fetcher);
    updateState({
      fetchers: new Map(state.fetchers)
    }, {
      flushSync: (opts && opts.flushSync) === true
    });
  }
  function setFetcherError(key, routeId, error, opts) {
    if (opts === void 0) {
      opts = {};
    }
    let boundaryMatch = findNearestBoundary(state.matches, routeId);
    deleteFetcher(key);
    updateState({
      errors: {
        [boundaryMatch.route.id]: error
      },
      fetchers: new Map(state.fetchers)
    }, {
      flushSync: (opts && opts.flushSync) === true
    });
  }
  function getFetcher(key) {
    activeFetchers.set(key, (activeFetchers.get(key) || 0) + 1);
    // If this fetcher was previously marked for deletion, unmark it since we
    // have a new instance
    if (deletedFetchers.has(key)) {
      deletedFetchers.delete(key);
    }
    return state.fetchers.get(key) || IDLE_FETCHER;
  }
  function deleteFetcher(key) {
    let fetcher = state.fetchers.get(key);
    // Don't abort the controller if this is a deletion of a fetcher.submit()
    // in it's loading phase since - we don't want to abort the corresponding
    // revalidation and want them to complete and land
    if (fetchControllers.has(key) && !(fetcher && fetcher.state === "loading" && fetchReloadIds.has(key))) {
      abortFetcher(key);
    }
    fetchLoadMatches.delete(key);
    fetchReloadIds.delete(key);
    fetchRedirectIds.delete(key);
    // If we opted into the flag we can clear this now since we're calling
    // deleteFetcher() at the end of updateState() and we've already handed the
    // deleted fetcher keys off to the data layer.
    // If not, we're eagerly calling deleteFetcher() and we need to keep this
    // Set populated until the next updateState call, and we'll clear
    // `deletedFetchers` then
    if (future.v7_fetcherPersist) {
      deletedFetchers.delete(key);
    }
    cancelledFetcherLoads.delete(key);
    state.fetchers.delete(key);
  }
  function deleteFetcherAndUpdateState(key) {
    let count = (activeFetchers.get(key) || 0) - 1;
    if (count <= 0) {
      activeFetchers.delete(key);
      deletedFetchers.add(key);
      if (!future.v7_fetcherPersist) {
        deleteFetcher(key);
      }
    } else {
      activeFetchers.set(key, count);
    }
    updateState({
      fetchers: new Map(state.fetchers)
    });
  }
  function abortFetcher(key) {
    let controller = fetchControllers.get(key);
    if (controller) {
      controller.abort();
      fetchControllers.delete(key);
    }
  }
  function markFetchersDone(keys) {
    for (let key of keys) {
      let fetcher = getFetcher(key);
      let doneFetcher = getDoneFetcher(fetcher.data);
      state.fetchers.set(key, doneFetcher);
    }
  }
  function markFetchRedirectsDone() {
    let doneKeys = [];
    let updatedFetchers = false;
    for (let key of fetchRedirectIds) {
      let fetcher = state.fetchers.get(key);
      invariant(fetcher, "Expected fetcher: " + key);
      if (fetcher.state === "loading") {
        fetchRedirectIds.delete(key);
        doneKeys.push(key);
        updatedFetchers = true;
      }
    }
    markFetchersDone(doneKeys);
    return updatedFetchers;
  }
  function abortStaleFetchLoads(landedId) {
    let yeetedKeys = [];
    for (let [key, id] of fetchReloadIds) {
      if (id < landedId) {
        let fetcher = state.fetchers.get(key);
        invariant(fetcher, "Expected fetcher: " + key);
        if (fetcher.state === "loading") {
          abortFetcher(key);
          fetchReloadIds.delete(key);
          yeetedKeys.push(key);
        }
      }
    }
    markFetchersDone(yeetedKeys);
    return yeetedKeys.length > 0;
  }
  function getBlocker(key, fn) {
    let blocker = state.blockers.get(key) || IDLE_BLOCKER;
    if (blockerFunctions.get(key) !== fn) {
      blockerFunctions.set(key, fn);
    }
    return blocker;
  }
  function deleteBlocker(key) {
    state.blockers.delete(key);
    blockerFunctions.delete(key);
  }
  // Utility function to update blockers, ensuring valid state transitions
  function updateBlocker(key, newBlocker) {
    let blocker = state.blockers.get(key) || IDLE_BLOCKER;
    // Poor mans state machine :)
    // https://mermaid.live/edit#pako:eNqVkc9OwzAMxl8l8nnjAYrEtDIOHEBIgwvKJTReGy3_lDpIqO27k6awMG0XcrLlnz87nwdonESogKXXBuE79rq75XZO3-yHds0RJVuv70YrPlUrCEe2HfrORS3rubqZfuhtpg5C9wk5tZ4VKcRUq88q9Z8RS0-48cE1iHJkL0ugbHuFLus9L6spZy8nX9MP2CNdomVaposqu3fGayT8T8-jJQwhepo_UtpgBQaDEUom04dZhAN1aJBDlUKJBxE1ceB2Smj0Mln-IBW5AFU2dwUiktt_2Qaq2dBfaKdEup85UV7Yd-dKjlnkabl2Pvr0DTkTreM
    invariant(blocker.state === "unblocked" && newBlocker.state === "blocked" || blocker.state === "blocked" && newBlocker.state === "blocked" || blocker.state === "blocked" && newBlocker.state === "proceeding" || blocker.state === "blocked" && newBlocker.state === "unblocked" || blocker.state === "proceeding" && newBlocker.state === "unblocked", "Invalid blocker state transition: " + blocker.state + " -> " + newBlocker.state);
    let blockers = new Map(state.blockers);
    blockers.set(key, newBlocker);
    updateState({
      blockers
    });
  }
  function shouldBlockNavigation(_ref2) {
    let {
      currentLocation,
      nextLocation,
      historyAction
    } = _ref2;
    if (blockerFunctions.size === 0) {
      return;
    }
    // We ony support a single active blocker at the moment since we don't have
    // any compelling use cases for multi-blocker yet
    if (blockerFunctions.size > 1) {
      warning(false, "A router only supports one blocker at a time");
    }
    let entries = Array.from(blockerFunctions.entries());
    let [blockerKey, blockerFunction] = entries[entries.length - 1];
    let blocker = state.blockers.get(blockerKey);
    if (blocker && blocker.state === "proceeding") {
      // If the blocker is currently proceeding, we don't need to re-check
      // it and can let this navigation continue
      return;
    }
    // At this point, we know we're unblocked/blocked so we need to check the
    // user-provided blocker function
    if (blockerFunction({
      currentLocation,
      nextLocation,
      historyAction
    })) {
      return blockerKey;
    }
  }
  function handleNavigational404(pathname) {
    let error = getInternalRouterError(404, {
      pathname
    });
    let routesToUse = inFlightDataRoutes || dataRoutes;
    let {
      matches,
      route
    } = getShortCircuitMatches(routesToUse);
    // Cancel all pending deferred on 404s since we don't keep any routes
    cancelActiveDeferreds();
    return {
      notFoundMatches: matches,
      route,
      error
    };
  }
  function cancelActiveDeferreds(predicate) {
    let cancelledRouteIds = [];
    activeDeferreds.forEach((dfd, routeId) => {
      if (!predicate || predicate(routeId)) {
        // Cancel the deferred - but do not remove from activeDeferreds here -
        // we rely on the subscribers to do that so our tests can assert proper
        // cleanup via _internalActiveDeferreds
        dfd.cancel();
        cancelledRouteIds.push(routeId);
        activeDeferreds.delete(routeId);
      }
    });
    return cancelledRouteIds;
  }
  // Opt in to capturing and reporting scroll positions during navigations,
  // used by the <ScrollRestoration> component
  function enableScrollRestoration(positions, getPosition, getKey) {
    savedScrollPositions = positions;
    getScrollPosition = getPosition;
    getScrollRestorationKey = getKey || null;
    // Perform initial hydration scroll restoration, since we miss the boat on
    // the initial updateState() because we've not yet rendered <ScrollRestoration/>
    // and therefore have no savedScrollPositions available
    if (!initialScrollRestored && state.navigation === IDLE_NAVIGATION) {
      initialScrollRestored = true;
      let y = getSavedScrollPosition(state.location, state.matches);
      if (y != null) {
        updateState({
          restoreScrollPosition: y
        });
      }
    }
    return () => {
      savedScrollPositions = null;
      getScrollPosition = null;
      getScrollRestorationKey = null;
    };
  }
  function getScrollKey(location, matches) {
    if (getScrollRestorationKey) {
      let key = getScrollRestorationKey(location, matches.map(m => convertRouteMatchToUiMatch(m, state.loaderData)));
      return key || location.key;
    }
    return location.key;
  }
  function saveScrollPosition(location, matches) {
    if (savedScrollPositions && getScrollPosition) {
      let key = getScrollKey(location, matches);
      savedScrollPositions[key] = getScrollPosition();
    }
  }
  function getSavedScrollPosition(location, matches) {
    if (savedScrollPositions) {
      let key = getScrollKey(location, matches);
      let y = savedScrollPositions[key];
      if (typeof y === "number") {
        return y;
      }
    }
    return null;
  }
  function checkFogOfWar(matches, routesToUse, pathname) {
    if (patchRoutesOnNavigationImpl) {
      if (!matches) {
        let fogMatches = matchRoutesImpl(routesToUse, pathname, basename, true);
        return {
          active: true,
          matches: fogMatches || []
        };
      } else {
        if (Object.keys(matches[0].params).length > 0) {
          // If we matched a dynamic param or a splat, it might only be because
          // we haven't yet discovered other routes that would match with a
          // higher score.  Call patchRoutesOnNavigation just to be sure
          let partialMatches = matchRoutesImpl(routesToUse, pathname, basename, true);
          return {
            active: true,
            matches: partialMatches
          };
        }
      }
    }
    return {
      active: false,
      matches: null
    };
  }
  async function discoverRoutes(matches, pathname, signal, fetcherKey) {
    if (!patchRoutesOnNavigationImpl) {
      return {
        type: "success",
        matches
      };
    }
    let partialMatches = matches;
    while (true) {
      let isNonHMR = inFlightDataRoutes == null;
      let routesToUse = inFlightDataRoutes || dataRoutes;
      let localManifest = manifest;
      try {
        await patchRoutesOnNavigationImpl({
          signal,
          path: pathname,
          matches: partialMatches,
          fetcherKey,
          patch: (routeId, children) => {
            if (signal.aborted) return;
            patchRoutesImpl(routeId, children, routesToUse, localManifest, mapRouteProperties);
          }
        });
      } catch (e) {
        return {
          type: "error",
          error: e,
          partialMatches
        };
      } finally {
        // If we are not in the middle of an HMR revalidation and we changed the
        // routes, provide a new identity so when we `updateState` at the end of
        // this navigation/fetch `router.routes` will be a new identity and
        // trigger a re-run of memoized `router.routes` dependencies.
        // HMR will already update the identity and reflow when it lands
        // `inFlightDataRoutes` in `completeNavigation`
        if (isNonHMR && !signal.aborted) {
          dataRoutes = [...dataRoutes];
        }
      }
      if (signal.aborted) {
        return {
          type: "aborted"
        };
      }
      let newMatches = matchRoutes(routesToUse, pathname, basename);
      if (newMatches) {
        return {
          type: "success",
          matches: newMatches
        };
      }
      let newPartialMatches = matchRoutesImpl(routesToUse, pathname, basename, true);
      // Avoid loops if the second pass results in the same partial matches
      if (!newPartialMatches || partialMatches.length === newPartialMatches.length && partialMatches.every((m, i) => m.route.id === newPartialMatches[i].route.id)) {
        return {
          type: "success",
          matches: null
        };
      }
      partialMatches = newPartialMatches;
    }
  }
  function _internalSetRoutes(newRoutes) {
    manifest = {};
    inFlightDataRoutes = convertRoutesToDataRoutes(newRoutes, mapRouteProperties, undefined, manifest);
  }
  function patchRoutes(routeId, children) {
    let isNonHMR = inFlightDataRoutes == null;
    let routesToUse = inFlightDataRoutes || dataRoutes;
    patchRoutesImpl(routeId, children, routesToUse, manifest, mapRouteProperties);
    // If we are not in the middle of an HMR revalidation and we changed the
    // routes, provide a new identity and trigger a reflow via `updateState`
    // to re-run memoized `router.routes` dependencies.
    // HMR will already update the identity and reflow when it lands
    // `inFlightDataRoutes` in `completeNavigation`
    if (isNonHMR) {
      dataRoutes = [...dataRoutes];
      updateState({});
    }
  }
  router = {
    get basename() {
      return basename;
    },
    get future() {
      return future;
    },
    get state() {
      return state;
    },
    get routes() {
      return dataRoutes;
    },
    get window() {
      return routerWindow;
    },
    initialize,
    subscribe,
    enableScrollRestoration,
    navigate,
    fetch,
    revalidate,
    // Passthrough to history-aware createHref used by useHref so we get proper
    // hash-aware URLs in DOM paths
    createHref: to => init.history.createHref(to),
    encodeLocation: to => init.history.encodeLocation(to),
    getFetcher,
    deleteFetcher: deleteFetcherAndUpdateState,
    dispose,
    getBlocker,
    deleteBlocker,
    patchRoutes,
    _internalFetchControllers: fetchControllers,
    _internalActiveDeferreds: activeDeferreds,
    // TODO: Remove setRoutes, it's temporary to avoid dealing with
    // updating the tree while validating the update algorithm.
    _internalSetRoutes
  };
  return router;
}
//#endregion
////////////////////////////////////////////////////////////////////////////////
//#region createStaticHandler
////////////////////////////////////////////////////////////////////////////////
const UNSAFE_DEFERRED_SYMBOL = Symbol("deferred");
function createStaticHandler(routes, opts) {
  invariant(routes.length > 0, "You must provide a non-empty routes array to createStaticHandler");
  let manifest = {};
  let basename = (opts ? opts.basename : null) || "/";
  let mapRouteProperties;
  if (opts != null && opts.mapRouteProperties) {
    mapRouteProperties = opts.mapRouteProperties;
  } else if (opts != null && opts.detectErrorBoundary) {
    // If they are still using the deprecated version, wrap it with the new API
    let detectErrorBoundary = opts.detectErrorBoundary;
    mapRouteProperties = route => ({
      hasErrorBoundary: detectErrorBoundary(route)
    });
  } else {
    mapRouteProperties = defaultMapRouteProperties;
  }
  // Config driven behavior flags
  let future = _extends({
    v7_relativeSplatPath: false,
    v7_throwAbortReason: false
  }, opts ? opts.future : null);
  let dataRoutes = convertRoutesToDataRoutes(routes, mapRouteProperties, undefined, manifest);
  /**
   * The query() method is intended for document requests, in which we want to
   * call an optional action and potentially multiple loaders for all nested
   * routes.  It returns a StaticHandlerContext object, which is very similar
   * to the router state (location, loaderData, actionData, errors, etc.) and
   * also adds SSR-specific information such as the statusCode and headers
   * from action/loaders Responses.
   *
   * It _should_ never throw and should report all errors through the
   * returned context.errors object, properly associating errors to their error
   * boundary.  Additionally, it tracks _deepestRenderedBoundaryId which can be
   * used to emulate React error boundaries during SSr by performing a second
   * pass only down to the boundaryId.
   *
   * The one exception where we do not return a StaticHandlerContext is when a
   * redirect response is returned or thrown from any action/loader.  We
   * propagate that out and return the raw Response so the HTTP server can
   * return it directly.
   *
   * - `opts.requestContext` is an optional server context that will be passed
   *   to actions/loaders in the `context` parameter
   * - `opts.skipLoaderErrorBubbling` is an optional parameter that will prevent
   *   the bubbling of errors which allows single-fetch-type implementations
   *   where the client will handle the bubbling and we may need to return data
   *   for the handling route
   */
  async function query(request, _temp3) {
    let {
      requestContext,
      skipLoaderErrorBubbling,
      dataStrategy
    } = _temp3 === void 0 ? {} : _temp3;
    let url = new URL(request.url);
    let method = request.method;
    let location = createLocation("", createPath(url), null, "default");
    let matches = matchRoutes(dataRoutes, location, basename);
    // SSR supports HEAD requests while SPA doesn't
    if (!isValidMethod(method) && method !== "HEAD") {
      let error = getInternalRouterError(405, {
        method
      });
      let {
        matches: methodNotAllowedMatches,
        route
      } = getShortCircuitMatches(dataRoutes);
      return {
        basename,
        location,
        matches: methodNotAllowedMatches,
        loaderData: {},
        actionData: null,
        errors: {
          [route.id]: error
        },
        statusCode: error.status,
        loaderHeaders: {},
        actionHeaders: {},
        activeDeferreds: null
      };
    } else if (!matches) {
      let error = getInternalRouterError(404, {
        pathname: location.pathname
      });
      let {
        matches: notFoundMatches,
        route
      } = getShortCircuitMatches(dataRoutes);
      return {
        basename,
        location,
        matches: notFoundMatches,
        loaderData: {},
        actionData: null,
        errors: {
          [route.id]: error
        },
        statusCode: error.status,
        loaderHeaders: {},
        actionHeaders: {},
        activeDeferreds: null
      };
    }
    let result = await queryImpl(request, location, matches, requestContext, dataStrategy || null, skipLoaderErrorBubbling === true, null);
    if (isResponse(result)) {
      return result;
    }
    // When returning StaticHandlerContext, we patch back in the location here
    // since we need it for React Context.  But this helps keep our submit and
    // loadRouteData operating on a Request instead of a Location
    return _extends({
      location,
      basename
    }, result);
  }
  /**
   * The queryRoute() method is intended for targeted route requests, either
   * for fetch ?_data requests or resource route requests.  In this case, we
   * are only ever calling a single action or loader, and we are returning the
   * returned value directly.  In most cases, this will be a Response returned
   * from the action/loader, but it may be a primitive or other value as well -
   * and in such cases the calling context should handle that accordingly.
   *
   * We do respect the throw/return differentiation, so if an action/loader
   * throws, then this method will throw the value.  This is important so we
   * can do proper boundary identification in Remix where a thrown Response
   * must go to the Catch Boundary but a returned Response is happy-path.
   *
   * One thing to note is that any Router-initiated Errors that make sense
   * to associate with a status code will be thrown as an ErrorResponse
   * instance which include the raw Error, such that the calling context can
   * serialize the error as they see fit while including the proper response
   * code.  Examples here are 404 and 405 errors that occur prior to reaching
   * any user-defined loaders.
   *
   * - `opts.routeId` allows you to specify the specific route handler to call.
   *   If not provided the handler will determine the proper route by matching
   *   against `request.url`
   * - `opts.requestContext` is an optional server context that will be passed
   *    to actions/loaders in the `context` parameter
   */
  async function queryRoute(request, _temp4) {
    let {
      routeId,
      requestContext,
      dataStrategy
    } = _temp4 === void 0 ? {} : _temp4;
    let url = new URL(request.url);
    let method = request.method;
    let location = createLocation("", createPath(url), null, "default");
    let matches = matchRoutes(dataRoutes, location, basename);
    // SSR supports HEAD requests while SPA doesn't
    if (!isValidMethod(method) && method !== "HEAD" && method !== "OPTIONS") {
      throw getInternalRouterError(405, {
        method
      });
    } else if (!matches) {
      throw getInternalRouterError(404, {
        pathname: location.pathname
      });
    }
    let match = routeId ? matches.find(m => m.route.id === routeId) : getTargetMatch(matches, location);
    if (routeId && !match) {
      throw getInternalRouterError(403, {
        pathname: location.pathname,
        routeId
      });
    } else if (!match) {
      // This should never hit I don't think?
      throw getInternalRouterError(404, {
        pathname: location.pathname
      });
    }
    let result = await queryImpl(request, location, matches, requestContext, dataStrategy || null, false, match);
    if (isResponse(result)) {
      return result;
    }
    let error = result.errors ? Object.values(result.errors)[0] : undefined;
    if (error !== undefined) {
      // If we got back result.errors, that means the loader/action threw
      // _something_ that wasn't a Response, but it's not guaranteed/required
      // to be an `instanceof Error` either, so we have to use throw here to
      // preserve the "error" state outside of queryImpl.
      throw error;
    }
    // Pick off the right state value to return
    if (result.actionData) {
      return Object.values(result.actionData)[0];
    }
    if (result.loaderData) {
      var _result$activeDeferre;
      let data = Object.values(result.loaderData)[0];
      if ((_result$activeDeferre = result.activeDeferreds) != null && _result$activeDeferre[match.route.id]) {
        data[UNSAFE_DEFERRED_SYMBOL] = result.activeDeferreds[match.route.id];
      }
      return data;
    }
    return undefined;
  }
  async function queryImpl(request, location, matches, requestContext, dataStrategy, skipLoaderErrorBubbling, routeMatch) {
    invariant(request.signal, "query()/queryRoute() requests must contain an AbortController signal");
    try {
      if (isMutationMethod(request.method.toLowerCase())) {
        let result = await submit(request, matches, routeMatch || getTargetMatch(matches, location), requestContext, dataStrategy, skipLoaderErrorBubbling, routeMatch != null);
        return result;
      }
      let result = await loadRouteData(request, matches, requestContext, dataStrategy, skipLoaderErrorBubbling, routeMatch);
      return isResponse(result) ? result : _extends({}, result, {
        actionData: null,
        actionHeaders: {}
      });
    } catch (e) {
      // If the user threw/returned a Response in callLoaderOrAction for a
      // `queryRoute` call, we throw the `DataStrategyResult` to bail out early
      // and then return or throw the raw Response here accordingly
      if (isDataStrategyResult(e) && isResponse(e.result)) {
        if (e.type === ResultType.error) {
          throw e.result;
        }
        return e.result;
      }
      // Redirects are always returned since they don't propagate to catch
      // boundaries
      if (isRedirectResponse(e)) {
        return e;
      }
      throw e;
    }
  }
  async function submit(request, matches, actionMatch, requestContext, dataStrategy, skipLoaderErrorBubbling, isRouteRequest) {
    let result;
    if (!actionMatch.route.action && !actionMatch.route.lazy) {
      let error = getInternalRouterError(405, {
        method: request.method,
        pathname: new URL(request.url).pathname,
        routeId: actionMatch.route.id
      });
      if (isRouteRequest) {
        throw error;
      }
      result = {
        type: ResultType.error,
        error
      };
    } else {
      let results = await callDataStrategy("action", request, [actionMatch], matches, isRouteRequest, requestContext, dataStrategy);
      result = results[actionMatch.route.id];
      if (request.signal.aborted) {
        throwStaticHandlerAbortedError(request, isRouteRequest, future);
      }
    }
    if (isRedirectResult(result)) {
      // Uhhhh - this should never happen, we should always throw these from
      // callLoaderOrAction, but the type narrowing here keeps TS happy and we
      // can get back on the "throw all redirect responses" train here should
      // this ever happen :/
      throw new Response(null, {
        status: result.response.status,
        headers: {
          Location: result.response.headers.get("Location")
        }
      });
    }
    if (isDeferredResult(result)) {
      let error = getInternalRouterError(400, {
        type: "defer-action"
      });
      if (isRouteRequest) {
        throw error;
      }
      result = {
        type: ResultType.error,
        error
      };
    }
    if (isRouteRequest) {
      // Note: This should only be non-Response values if we get here, since
      // isRouteRequest should throw any Response received in callLoaderOrAction
      if (isErrorResult(result)) {
        throw result.error;
      }
      return {
        matches: [actionMatch],
        loaderData: {},
        actionData: {
          [actionMatch.route.id]: result.data
        },
        errors: null,
        // Note: statusCode + headers are unused here since queryRoute will
        // return the raw Response or value
        statusCode: 200,
        loaderHeaders: {},
        actionHeaders: {},
        activeDeferreds: null
      };
    }
    // Create a GET request for the loaders
    let loaderRequest = new Request(request.url, {
      headers: request.headers,
      redirect: request.redirect,
      signal: request.signal
    });
    if (isErrorResult(result)) {
      // Store off the pending error - we use it to determine which loaders
      // to call and will commit it when we complete the navigation
      let boundaryMatch = skipLoaderErrorBubbling ? actionMatch : findNearestBoundary(matches, actionMatch.route.id);
      let context = await loadRouteData(loaderRequest, matches, requestContext, dataStrategy, skipLoaderErrorBubbling, null, [boundaryMatch.route.id, result]);
      // action status codes take precedence over loader status codes
      return _extends({}, context, {
        statusCode: isRouteErrorResponse(result.error) ? result.error.status : result.statusCode != null ? result.statusCode : 500,
        actionData: null,
        actionHeaders: _extends({}, result.headers ? {
          [actionMatch.route.id]: result.headers
        } : {})
      });
    }
    let context = await loadRouteData(loaderRequest, matches, requestContext, dataStrategy, skipLoaderErrorBubbling, null);
    return _extends({}, context, {
      actionData: {
        [actionMatch.route.id]: result.data
      }
    }, result.statusCode ? {
      statusCode: result.statusCode
    } : {}, {
      actionHeaders: result.headers ? {
        [actionMatch.route.id]: result.headers
      } : {}
    });
  }
  async function loadRouteData(request, matches, requestContext, dataStrategy, skipLoaderErrorBubbling, routeMatch, pendingActionResult) {
    let isRouteRequest = routeMatch != null;
    // Short circuit if we have no loaders to run (queryRoute())
    if (isRouteRequest && !(routeMatch != null && routeMatch.route.loader) && !(routeMatch != null && routeMatch.route.lazy)) {
      throw getInternalRouterError(400, {
        method: request.method,
        pathname: new URL(request.url).pathname,
        routeId: routeMatch == null ? void 0 : routeMatch.route.id
      });
    }
    let requestMatches = routeMatch ? [routeMatch] : pendingActionResult && isErrorResult(pendingActionResult[1]) ? getLoaderMatchesUntilBoundary(matches, pendingActionResult[0]) : matches;
    let matchesToLoad = requestMatches.filter(m => m.route.loader || m.route.lazy);
    // Short circuit if we have no loaders to run (query())
    if (matchesToLoad.length === 0) {
      return {
        matches,
        // Add a null for all matched routes for proper revalidation on the client
        loaderData: matches.reduce((acc, m) => Object.assign(acc, {
          [m.route.id]: null
        }), {}),
        errors: pendingActionResult && isErrorResult(pendingActionResult[1]) ? {
          [pendingActionResult[0]]: pendingActionResult[1].error
        } : null,
        statusCode: 200,
        loaderHeaders: {},
        activeDeferreds: null
      };
    }
    let results = await callDataStrategy("loader", request, matchesToLoad, matches, isRouteRequest, requestContext, dataStrategy);
    if (request.signal.aborted) {
      throwStaticHandlerAbortedError(request, isRouteRequest, future);
    }
    // Process and commit output from loaders
    let activeDeferreds = new Map();
    let context = processRouteLoaderData(matches, results, pendingActionResult, activeDeferreds, skipLoaderErrorBubbling);
    // Add a null for any non-loader matches for proper revalidation on the client
    let executedLoaders = new Set(matchesToLoad.map(match => match.route.id));
    matches.forEach(match => {
      if (!executedLoaders.has(match.route.id)) {
        context.loaderData[match.route.id] = null;
      }
    });
    return _extends({}, context, {
      matches,
      activeDeferreds: activeDeferreds.size > 0 ? Object.fromEntries(activeDeferreds.entries()) : null
    });
  }
  // Utility wrapper for calling dataStrategy server-side without having to
  // pass around the manifest, mapRouteProperties, etc.
  async function callDataStrategy(type, request, matchesToLoad, matches, isRouteRequest, requestContext, dataStrategy) {
    let results = await callDataStrategyImpl(dataStrategy || defaultDataStrategy, type, null, request, matchesToLoad, matches, null, manifest, mapRouteProperties, requestContext);
    let dataResults = {};
    await Promise.all(matches.map(async match => {
      if (!(match.route.id in results)) {
        return;
      }
      let result = results[match.route.id];
      if (isRedirectDataStrategyResultResult(result)) {
        let response = result.result;
        // Throw redirects and let the server handle them with an HTTP redirect
        throw normalizeRelativeRoutingRedirectResponse(response, request, match.route.id, matches, basename, future.v7_relativeSplatPath);
      }
      if (isResponse(result.result) && isRouteRequest) {
        // For SSR single-route requests, we want to hand Responses back
        // directly without unwrapping
        throw result;
      }
      dataResults[match.route.id] = await convertDataStrategyResultToDataResult(result);
    }));
    return dataResults;
  }
  return {
    dataRoutes,
    query,
    queryRoute
  };
}
//#endregion
////////////////////////////////////////////////////////////////////////////////
//#region Helpers
////////////////////////////////////////////////////////////////////////////////
/**
 * Given an existing StaticHandlerContext and an error thrown at render time,
 * provide an updated StaticHandlerContext suitable for a second SSR render
 */
function getStaticContextFromError(routes, context, error) {
  let newContext = _extends({}, context, {
    statusCode: isRouteErrorResponse(error) ? error.status : 500,
    errors: {
      [context._deepestRenderedBoundaryId || routes[0].id]: error
    }
  });
  return newContext;
}
function throwStaticHandlerAbortedError(request, isRouteRequest, future) {
  if (future.v7_throwAbortReason && request.signal.reason !== undefined) {
    throw request.signal.reason;
  }
  let method = isRouteRequest ? "queryRoute" : "query";
  throw new Error(method + "() call aborted: " + request.method + " " + request.url);
}
function isSubmissionNavigation(opts) {
  return opts != null && ("formData" in opts && opts.formData != null || "body" in opts && opts.body !== undefined);
}
function normalizeTo(location, matches, basename, prependBasename, to, v7_relativeSplatPath, fromRouteId, relative) {
  let contextualMatches;
  let activeRouteMatch;
  if (fromRouteId) {
    // Grab matches up to the calling route so our route-relative logic is
    // relative to the correct source route
    contextualMatches = [];
    for (let match of matches) {
      contextualMatches.push(match);
      if (match.route.id === fromRouteId) {
        activeRouteMatch = match;
        break;
      }
    }
  } else {
    contextualMatches = matches;
    activeRouteMatch = matches[matches.length - 1];
  }
  // Resolve the relative path
  let path = resolveTo(to ? to : ".", getResolveToMatches(contextualMatches, v7_relativeSplatPath), stripBasename(location.pathname, basename) || location.pathname, relative === "path");
  // When `to` is not specified we inherit search/hash from the current
  // location, unlike when to="." and we just inherit the path.
  // See https://github.com/remix-run/remix/issues/927
  if (to == null) {
    path.search = location.search;
    path.hash = location.hash;
  }
  // Account for `?index` params when routing to the current location
  if ((to == null || to === "" || to === ".") && activeRouteMatch) {
    let nakedIndex = hasNakedIndexQuery(path.search);
    if (activeRouteMatch.route.index && !nakedIndex) {
      // Add one when we're targeting an index route
      path.search = path.search ? path.search.replace(/^\?/, "?index&") : "?index";
    } else if (!activeRouteMatch.route.index && nakedIndex) {
      // Remove existing ones when we're not
      let params = new URLSearchParams(path.search);
      let indexValues = params.getAll("index");
      params.delete("index");
      indexValues.filter(v => v).forEach(v => params.append("index", v));
      let qs = params.toString();
      path.search = qs ? "?" + qs : "";
    }
  }
  // If we're operating within a basename, prepend it to the pathname.  If
  // this is a root navigation, then just use the raw basename which allows
  // the basename to have full control over the presence of a trailing slash
  // on root actions
  if (prependBasename && basename !== "/") {
    path.pathname = path.pathname === "/" ? basename : joinPaths([basename, path.pathname]);
  }
  return createPath(path);
}
// Normalize navigation options by converting formMethod=GET formData objects to
// URLSearchParams so they behave identically to links with query params
function normalizeNavigateOptions(normalizeFormMethod, isFetcher, path, opts) {
  // Return location verbatim on non-submission navigations
  if (!opts || !isSubmissionNavigation(opts)) {
    return {
      path
    };
  }
  if (opts.formMethod && !isValidMethod(opts.formMethod)) {
    return {
      path,
      error: getInternalRouterError(405, {
        method: opts.formMethod
      })
    };
  }
  let getInvalidBodyError = () => ({
    path,
    error: getInternalRouterError(400, {
      type: "invalid-body"
    })
  });
  // Create a Submission on non-GET navigations
  let rawFormMethod = opts.formMethod || "get";
  let formMethod = normalizeFormMethod ? rawFormMethod.toUpperCase() : rawFormMethod.toLowerCase();
  let formAction = stripHashFromPath(path);
  if (opts.body !== undefined) {
    if (opts.formEncType === "text/plain") {
      // text only support POST/PUT/PATCH/DELETE submissions
      if (!isMutationMethod(formMethod)) {
        return getInvalidBodyError();
      }
      let text = typeof opts.body === "string" ? opts.body : opts.body instanceof FormData || opts.body instanceof URLSearchParams ?
      // https://html.spec.whatwg.org/multipage/form-control-infrastructure.html#plain-text-form-data
      Array.from(opts.body.entries()).reduce((acc, _ref3) => {
        let [name, value] = _ref3;
        return "" + acc + name + "=" + value + "\n";
      }, "") : String(opts.body);
      return {
        path,
        submission: {
          formMethod,
          formAction,
          formEncType: opts.formEncType,
          formData: undefined,
          json: undefined,
          text
        }
      };
    } else if (opts.formEncType === "application/json") {
      // json only supports POST/PUT/PATCH/DELETE submissions
      if (!isMutationMethod(formMethod)) {
        return getInvalidBodyError();
      }
      try {
        let json = typeof opts.body === "string" ? JSON.parse(opts.body) : opts.body;
        return {
          path,
          submission: {
            formMethod,
            formAction,
            formEncType: opts.formEncType,
            formData: undefined,
            json,
            text: undefined
          }
        };
      } catch (e) {
        return getInvalidBodyError();
      }
    }
  }
  invariant(typeof FormData === "function", "FormData is not available in this environment");
  let searchParams;
  let formData;
  if (opts.formData) {
    searchParams = convertFormDataToSearchParams(opts.formData);
    formData = opts.formData;
  } else if (opts.body instanceof FormData) {
    searchParams = convertFormDataToSearchParams(opts.body);
    formData = opts.body;
  } else if (opts.body instanceof URLSearchParams) {
    searchParams = opts.body;
    formData = convertSearchParamsToFormData(searchParams);
  } else if (opts.body == null) {
    searchParams = new URLSearchParams();
    formData = new FormData();
  } else {
    try {
      searchParams = new URLSearchParams(opts.body);
      formData = convertSearchParamsToFormData(searchParams);
    } catch (e) {
      return getInvalidBodyError();
    }
  }
  let submission = {
    formMethod,
    formAction,
    formEncType: opts && opts.formEncType || "application/x-www-form-urlencoded",
    formData,
    json: undefined,
    text: undefined
  };
  if (isMutationMethod(submission.formMethod)) {
    return {
      path,
      submission
    };
  }
  // Flatten submission onto URLSearchParams for GET submissions
  let parsedPath = parsePath(path);
  // On GET navigation submissions we can drop the ?index param from the
  // resulting location since all loaders will run.  But fetcher GET submissions
  // only run a single loader so we need to preserve any incoming ?index params
  if (isFetcher && parsedPath.search && hasNakedIndexQuery(parsedPath.search)) {
    searchParams.append("index", "");
  }
  parsedPath.search = "?" + searchParams;
  return {
    path: createPath(parsedPath),
    submission
  };
}
// Filter out all routes at/below any caught error as they aren't going to
// render so we don't need to load them
function getLoaderMatchesUntilBoundary(matches, boundaryId, includeBoundary) {
  if (includeBoundary === void 0) {
    includeBoundary = false;
  }
  let index = matches.findIndex(m => m.route.id === boundaryId);
  if (index >= 0) {
    return matches.slice(0, includeBoundary ? index + 1 : index);
  }
  return matches;
}
function getMatchesToLoad(history, state, matches, submission, location, initialHydration, skipActionErrorRevalidation, isRevalidationRequired, cancelledDeferredRoutes, cancelledFetcherLoads, deletedFetchers, fetchLoadMatches, fetchRedirectIds, routesToUse, basename, pendingActionResult) {
  let actionResult = pendingActionResult ? isErrorResult(pendingActionResult[1]) ? pendingActionResult[1].error : pendingActionResult[1].data : undefined;
  let currentUrl = history.createURL(state.location);
  let nextUrl = history.createURL(location);
  // Pick navigation matches that are net-new or qualify for revalidation
  let boundaryMatches = matches;
  if (initialHydration && state.errors) {
    // On initial hydration, only consider matches up to _and including_ the boundary.
    // This is inclusive to handle cases where a server loader ran successfully,
    // a child server loader bubbled up to this route, but this route has
    // `clientLoader.hydrate` so we want to still run the `clientLoader` so that
    // we have a complete version of `loaderData`
    boundaryMatches = getLoaderMatchesUntilBoundary(matches, Object.keys(state.errors)[0], true);
  } else if (pendingActionResult && isErrorResult(pendingActionResult[1])) {
    // If an action threw an error, we call loaders up to, but not including the
    // boundary
    boundaryMatches = getLoaderMatchesUntilBoundary(matches, pendingActionResult[0]);
  }
  // Don't revalidate loaders by default after action 4xx/5xx responses
  // when the flag is enabled.  They can still opt-into revalidation via
  // `shouldRevalidate` via `actionResult`
  let actionStatus = pendingActionResult ? pendingActionResult[1].statusCode : undefined;
  let shouldSkipRevalidation = skipActionErrorRevalidation && actionStatus && actionStatus >= 400;
  let navigationMatches = boundaryMatches.filter((match, index) => {
    let {
      route
    } = match;
    if (route.lazy) {
      // We haven't loaded this route yet so we don't know if it's got a loader!
      return true;
    }
    if (route.loader == null) {
      return false;
    }
    if (initialHydration) {
      return shouldLoadRouteOnHydration(route, state.loaderData, state.errors);
    }
    // Always call the loader on new route instances and pending defer cancellations
    if (isNewLoader(state.loaderData, state.matches[index], match) || cancelledDeferredRoutes.some(id => id === match.route.id)) {
      return true;
    }
    // This is the default implementation for when we revalidate.  If the route
    // provides it's own implementation, then we give them full control but
    // provide this value so they can leverage it if needed after they check
    // their own specific use cases
    let currentRouteMatch = state.matches[index];
    let nextRouteMatch = match;
    return shouldRevalidateLoader(match, _extends({
      currentUrl,
      currentParams: currentRouteMatch.params,
      nextUrl,
      nextParams: nextRouteMatch.params
    }, submission, {
      actionResult,
      actionStatus,
      defaultShouldRevalidate: shouldSkipRevalidation ? false :
      // Forced revalidation due to submission, useRevalidator, or X-Remix-Revalidate
      isRevalidationRequired || currentUrl.pathname + currentUrl.search === nextUrl.pathname + nextUrl.search ||
      // Search params affect all loaders
      currentUrl.search !== nextUrl.search || isNewRouteInstance(currentRouteMatch, nextRouteMatch)
    }));
  });
  // Pick fetcher.loads that need to be revalidated
  let revalidatingFetchers = [];
  fetchLoadMatches.forEach((f, key) => {
    // Don't revalidate:
    //  - on initial hydration (shouldn't be any fetchers then anyway)
    //  - if fetcher won't be present in the subsequent render
    //    - no longer matches the URL (v7_fetcherPersist=false)
    //    - was unmounted but persisted due to v7_fetcherPersist=true
    if (initialHydration || !matches.some(m => m.route.id === f.routeId) || deletedFetchers.has(key)) {
      return;
    }
    let fetcherMatches = matchRoutes(routesToUse, f.path, basename);
    // If the fetcher path no longer matches, push it in with null matches so
    // we can trigger a 404 in callLoadersAndMaybeResolveData.  Note this is
    // currently only a use-case for Remix HMR where the route tree can change
    // at runtime and remove a route previously loaded via a fetcher
    if (!fetcherMatches) {
      revalidatingFetchers.push({
        key,
        routeId: f.routeId,
        path: f.path,
        matches: null,
        match: null,
        controller: null
      });
      return;
    }
    // Revalidating fetchers are decoupled from the route matches since they
    // load from a static href.  They revalidate based on explicit revalidation
    // (submission, useRevalidator, or X-Remix-Revalidate)
    let fetcher = state.fetchers.get(key);
    let fetcherMatch = getTargetMatch(fetcherMatches, f.path);
    let shouldRevalidate = false;
    if (fetchRedirectIds.has(key)) {
      // Never trigger a revalidation of an actively redirecting fetcher
      shouldRevalidate = false;
    } else if (cancelledFetcherLoads.has(key)) {
      // Always mark for revalidation if the fetcher was cancelled
      cancelledFetcherLoads.delete(key);
      shouldRevalidate = true;
    } else if (fetcher && fetcher.state !== "idle" && fetcher.data === undefined) {
      // If the fetcher hasn't ever completed loading yet, then this isn't a
      // revalidation, it would just be a brand new load if an explicit
      // revalidation is required
      shouldRevalidate = isRevalidationRequired;
    } else {
      // Otherwise fall back on any user-defined shouldRevalidate, defaulting
      // to explicit revalidations only
      shouldRevalidate = shouldRevalidateLoader(fetcherMatch, _extends({
        currentUrl,
        currentParams: state.matches[state.matches.length - 1].params,
        nextUrl,
        nextParams: matches[matches.length - 1].params
      }, submission, {
        actionResult,
        actionStatus,
        defaultShouldRevalidate: shouldSkipRevalidation ? false : isRevalidationRequired
      }));
    }
    if (shouldRevalidate) {
      revalidatingFetchers.push({
        key,
        routeId: f.routeId,
        path: f.path,
        matches: fetcherMatches,
        match: fetcherMatch,
        controller: new AbortController()
      });
    }
  });
  return [navigationMatches, revalidatingFetchers];
}
function shouldLoadRouteOnHydration(route, loaderData, errors) {
  // We dunno if we have a loader - gotta find out!
  if (route.lazy) {
    return true;
  }
  // No loader, nothing to initialize
  if (!route.loader) {
    return false;
  }
  let hasData = loaderData != null && loaderData[route.id] !== undefined;
  let hasError = errors != null && errors[route.id] !== undefined;
  // Don't run if we error'd during SSR
  if (!hasData && hasError) {
    return false;
  }
  // Explicitly opting-in to running on hydration
  if (typeof route.loader === "function" && route.loader.hydrate === true) {
    return true;
  }
  // Otherwise, run if we're not yet initialized with anything
  return !hasData && !hasError;
}
function isNewLoader(currentLoaderData, currentMatch, match) {
  let isNew =
  // [a] -> [a, b]
  !currentMatch ||
  // [a, b] -> [a, c]
  match.route.id !== currentMatch.route.id;
  // Handle the case that we don't have data for a re-used route, potentially
  // from a prior error or from a cancelled pending deferred
  let isMissingData = currentLoaderData[match.route.id] === undefined;
  // Always load if this is a net-new route or we don't yet have data
  return isNew || isMissingData;
}
function isNewRouteInstance(currentMatch, match) {
  let currentPath = currentMatch.route.path;
  return (
    // param change for this match, /users/123 -> /users/456
    currentMatch.pathname !== match.pathname ||
    // splat param changed, which is not present in match.path
    // e.g. /files/images/avatar.jpg -> files/finances.xls
    currentPath != null && currentPath.endsWith("*") && currentMatch.params["*"] !== match.params["*"]
  );
}
function shouldRevalidateLoader(loaderMatch, arg) {
  if (loaderMatch.route.shouldRevalidate) {
    let routeChoice = loaderMatch.route.shouldRevalidate(arg);
    if (typeof routeChoice === "boolean") {
      return routeChoice;
    }
  }
  return arg.defaultShouldRevalidate;
}
function patchRoutesImpl(routeId, children, routesToUse, manifest, mapRouteProperties) {
  var _childrenToPatch;
  let childrenToPatch;
  if (routeId) {
    let route = manifest[routeId];
    invariant(route, "No route found to patch children into: routeId = " + routeId);
    if (!route.children) {
      route.children = [];
    }
    childrenToPatch = route.children;
  } else {
    childrenToPatch = routesToUse;
  }
  // Don't patch in routes we already know about so that `patch` is idempotent
  // to simplify user-land code. This is useful because we re-call the
  // `patchRoutesOnNavigation` function for matched routes with params.
  let uniqueChildren = children.filter(newRoute => !childrenToPatch.some(existingRoute => isSameRoute(newRoute, existingRoute)));
  let newRoutes = convertRoutesToDataRoutes(uniqueChildren, mapRouteProperties, [routeId || "_", "patch", String(((_childrenToPatch = childrenToPatch) == null ? void 0 : _childrenToPatch.length) || "0")], manifest);
  childrenToPatch.push(...newRoutes);
}
function isSameRoute(newRoute, existingRoute) {
  // Most optimal check is by id
  if ("id" in newRoute && "id" in existingRoute && newRoute.id === existingRoute.id) {
    return true;
  }
  // Second is by pathing differences
  if (!(newRoute.index === existingRoute.index && newRoute.path === existingRoute.path && newRoute.caseSensitive === existingRoute.caseSensitive)) {
    return false;
  }
  // Pathless layout routes are trickier since we need to check children.
  // If they have no children then they're the same as far as we can tell
  if ((!newRoute.children || newRoute.children.length === 0) && (!existingRoute.children || existingRoute.children.length === 0)) {
    return true;
  }
  // Otherwise, we look to see if every child in the new route is already
  // represented in the existing route's children
  return newRoute.children.every((aChild, i) => {
    var _existingRoute$childr;
    return (_existingRoute$childr = existingRoute.children) == null ? void 0 : _existingRoute$childr.some(bChild => isSameRoute(aChild, bChild));
  });
}
/**
 * Execute route.lazy() methods to lazily load route modules (loader, action,
 * shouldRevalidate) and update the routeManifest in place which shares objects
 * with dataRoutes so those get updated as well.
 */
async function loadLazyRouteModule(route, mapRouteProperties, manifest) {
  if (!route.lazy) {
    return;
  }
  let lazyRoute = await route.lazy();
  // If the lazy route function was executed and removed by another parallel
  // call then we can return - first lazy() to finish wins because the return
  // value of lazy is expected to be static
  if (!route.lazy) {
    return;
  }
  let routeToUpdate = manifest[route.id];
  invariant(routeToUpdate, "No route found in manifest");
  // Update the route in place.  This should be safe because there's no way
  // we could yet be sitting on this route as we can't get there without
  // resolving lazy() first.
  //
  // This is different than the HMR "update" use-case where we may actively be
  // on the route being updated.  The main concern boils down to "does this
  // mutation affect any ongoing navigations or any current state.matches
  // values?".  If not, it should be safe to update in place.
  let routeUpdates = {};
  for (let lazyRouteProperty in lazyRoute) {
    let staticRouteValue = routeToUpdate[lazyRouteProperty];
    let isPropertyStaticallyDefined = staticRouteValue !== undefined &&
    // This property isn't static since it should always be updated based
    // on the route updates
    lazyRouteProperty !== "hasErrorBoundary";
    warning(!isPropertyStaticallyDefined, "Route \"" + routeToUpdate.id + "\" has a static property \"" + lazyRouteProperty + "\" " + "defined but its lazy function is also returning a value for this property. " + ("The lazy route property \"" + lazyRouteProperty + "\" will be ignored."));
    if (!isPropertyStaticallyDefined && !immutableRouteKeys.has(lazyRouteProperty)) {
      routeUpdates[lazyRouteProperty] = lazyRoute[lazyRouteProperty];
    }
  }
  // Mutate the route with the provided updates.  Do this first so we pass
  // the updated version to mapRouteProperties
  Object.assign(routeToUpdate, routeUpdates);
  // Mutate the `hasErrorBoundary` property on the route based on the route
  // updates and remove the `lazy` function so we don't resolve the lazy
  // route again.
  Object.assign(routeToUpdate, _extends({}, mapRouteProperties(routeToUpdate), {
    lazy: undefined
  }));
}
// Default implementation of `dataStrategy` which fetches all loaders in parallel
async function defaultDataStrategy(_ref4) {
  let {
    matches
  } = _ref4;
  let matchesToLoad = matches.filter(m => m.shouldLoad);
  let results = await Promise.all(matchesToLoad.map(m => m.resolve()));
  return results.reduce((acc, result, i) => Object.assign(acc, {
    [matchesToLoad[i].route.id]: result
  }), {});
}
async function callDataStrategyImpl(dataStrategyImpl, type, state, request, matchesToLoad, matches, fetcherKey, manifest, mapRouteProperties, requestContext) {
  let loadRouteDefinitionsPromises = matches.map(m => m.route.lazy ? loadLazyRouteModule(m.route, mapRouteProperties, manifest) : undefined);
  let dsMatches = matches.map((match, i) => {
    let loadRoutePromise = loadRouteDefinitionsPromises[i];
    let shouldLoad = matchesToLoad.some(m => m.route.id === match.route.id);
    // `resolve` encapsulates route.lazy(), executing the loader/action,
    // and mapping return values/thrown errors to a `DataStrategyResult`.  Users
    // can pass a callback to take fine-grained control over the execution
    // of the loader/action
    let resolve = async handlerOverride => {
      if (handlerOverride && request.method === "GET" && (match.route.lazy || match.route.loader)) {
        shouldLoad = true;
      }
      return shouldLoad ? callLoaderOrAction(type, request, match, loadRoutePromise, handlerOverride, requestContext) : Promise.resolve({
        type: ResultType.data,
        result: undefined
      });
    };
    return _extends({}, match, {
      shouldLoad,
      resolve
    });
  });
  // Send all matches here to allow for a middleware-type implementation.
  // handler will be a no-op for unneeded routes and we filter those results
  // back out below.
  let results = await dataStrategyImpl({
    matches: dsMatches,
    request,
    params: matches[0].params,
    fetcherKey,
    context: requestContext
  });
  // Wait for all routes to load here but 'swallow the error since we want
  // it to bubble up from the `await loadRoutePromise` in `callLoaderOrAction` -
  // called from `match.resolve()`
  try {
    await Promise.all(loadRouteDefinitionsPromises);
  } catch (e) {
    // No-op
  }
  return results;
}
// Default logic for calling a loader/action is the user has no specified a dataStrategy
async function callLoaderOrAction(type, request, match, loadRoutePromise, handlerOverride, staticContext) {
  let result;
  let onReject;
  let runHandler = handler => {
    // Setup a promise we can race against so that abort signals short circuit
    let reject;
    // This will never resolve so safe to type it as Promise<DataStrategyResult> to
    // satisfy the function return value
    let abortPromise = new Promise((_, r) => reject = r);
    onReject = () => reject();
    request.signal.addEventListener("abort", onReject);
    let actualHandler = ctx => {
      if (typeof handler !== "function") {
        return Promise.reject(new Error("You cannot call the handler for a route which defines a boolean " + ("\"" + type + "\" [routeId: " + match.route.id + "]")));
      }
      return handler({
        request,
        params: match.params,
        context: staticContext
      }, ...(ctx !== undefined ? [ctx] : []));
    };
    let handlerPromise = (async () => {
      try {
        let val = await (handlerOverride ? handlerOverride(ctx => actualHandler(ctx)) : actualHandler());
        return {
          type: "data",
          result: val
        };
      } catch (e) {
        return {
          type: "error",
          result: e
        };
      }
    })();
    return Promise.race([handlerPromise, abortPromise]);
  };
  try {
    let handler = match.route[type];
    // If we have a route.lazy promise, await that first
    if (loadRoutePromise) {
      if (handler) {
        // Run statically defined handler in parallel with lazy()
        let handlerError;
        let [value] = await Promise.all([
        // If the handler throws, don't let it immediately bubble out,
        // since we need to let the lazy() execution finish so we know if this
        // route has a boundary that can handle the error
        runHandler(handler).catch(e => {
          handlerError = e;
        }), loadRoutePromise]);
        if (handlerError !== undefined) {
          throw handlerError;
        }
        result = value;
      } else {
        // Load lazy route module, then run any returned handler
        await loadRoutePromise;
        handler = match.route[type];
        if (handler) {
          // Handler still runs even if we got interrupted to maintain consistency
          // with un-abortable behavior of handler execution on non-lazy or
          // previously-lazy-loaded routes
          result = await runHandler(handler);
        } else if (type === "action") {
          let url = new URL(request.url);
          let pathname = url.pathname + url.search;
          throw getInternalRouterError(405, {
            method: request.method,
            pathname,
            routeId: match.route.id
          });
        } else {
          // lazy() route has no loader to run.  Short circuit here so we don't
          // hit the invariant below that errors on returning undefined.
          return {
            type: ResultType.data,
            result: undefined
          };
        }
      }
    } else if (!handler) {
      let url = new URL(request.url);
      let pathname = url.pathname + url.search;
      throw getInternalRouterError(404, {
        pathname
      });
    } else {
      result = await runHandler(handler);
    }
    invariant(result.result !== undefined, "You defined " + (type === "action" ? "an action" : "a loader") + " for route " + ("\"" + match.route.id + "\" but didn't return anything from your `" + type + "` ") + "function. Please return a value or `null`.");
  } catch (e) {
    // We should already be catching and converting normal handler executions to
    // DataStrategyResults and returning them, so anything that throws here is an
    // unexpected error we still need to wrap
    return {
      type: ResultType.error,
      result: e
    };
  } finally {
    if (onReject) {
      request.signal.removeEventListener("abort", onReject);
    }
  }
  return result;
}
async function convertDataStrategyResultToDataResult(dataStrategyResult) {
  let {
    result,
    type
  } = dataStrategyResult;
  if (isResponse(result)) {
    let data;
    try {
      let contentType = result.headers.get("Content-Type");
      // Check between word boundaries instead of startsWith() due to the last
      // paragraph of https://httpwg.org/specs/rfc9110.html#field.content-type
      if (contentType && /\bapplication\/json\b/.test(contentType)) {
        if (result.body == null) {
          data = null;
        } else {
          data = await result.json();
        }
      } else {
        data = await result.text();
      }
    } catch (e) {
      return {
        type: ResultType.error,
        error: e
      };
    }
    if (type === ResultType.error) {
      return {
        type: ResultType.error,
        error: new ErrorResponseImpl(result.status, result.statusText, data),
        statusCode: result.status,
        headers: result.headers
      };
    }
    return {
      type: ResultType.data,
      data,
      statusCode: result.status,
      headers: result.headers
    };
  }
  if (type === ResultType.error) {
    if (isDataWithResponseInit(result)) {
      var _result$init3, _result$init4;
      if (result.data instanceof Error) {
        var _result$init, _result$init2;
        return {
          type: ResultType.error,
          error: result.data,
          statusCode: (_result$init = result.init) == null ? void 0 : _result$init.status,
          headers: (_result$init2 = result.init) != null && _result$init2.headers ? new Headers(result.init.headers) : undefined
        };
      }
      // Convert thrown data() to ErrorResponse instances
      return {
        type: ResultType.error,
        error: new ErrorResponseImpl(((_result$init3 = result.init) == null ? void 0 : _result$init3.status) || 500, undefined, result.data),
        statusCode: isRouteErrorResponse(result) ? result.status : undefined,
        headers: (_result$init4 = result.init) != null && _result$init4.headers ? new Headers(result.init.headers) : undefined
      };
    }
    return {
      type: ResultType.error,
      error: result,
      statusCode: isRouteErrorResponse(result) ? result.status : undefined
    };
  }
  if (isDeferredData(result)) {
    var _result$init5, _result$init6;
    return {
      type: ResultType.deferred,
      deferredData: result,
      statusCode: (_result$init5 = result.init) == null ? void 0 : _result$init5.status,
      headers: ((_result$init6 = result.init) == null ? void 0 : _result$init6.headers) && new Headers(result.init.headers)
    };
  }
  if (isDataWithResponseInit(result)) {
    var _result$init7, _result$init8;
    return {
      type: ResultType.data,
      data: result.data,
      statusCode: (_result$init7 = result.init) == null ? void 0 : _result$init7.status,
      headers: (_result$init8 = result.init) != null && _result$init8.headers ? new Headers(result.init.headers) : undefined
    };
  }
  return {
    type: ResultType.data,
    data: result
  };
}
// Support relative routing in internal redirects
function normalizeRelativeRoutingRedirectResponse(response, request, routeId, matches, basename, v7_relativeSplatPath) {
  let location = response.headers.get("Location");
  invariant(location, "Redirects returned/thrown from loaders/actions must have a Location header");
  if (!ABSOLUTE_URL_REGEX.test(location)) {
    let trimmedMatches = matches.slice(0, matches.findIndex(m => m.route.id === routeId) + 1);
    location = normalizeTo(new URL(request.url), trimmedMatches, basename, true, location, v7_relativeSplatPath);
    response.headers.set("Location", location);
  }
  return response;
}
function normalizeRedirectLocation(location, currentUrl, basename) {
  if (ABSOLUTE_URL_REGEX.test(location)) {
    // Strip off the protocol+origin for same-origin + same-basename absolute redirects
    let normalizedLocation = location;
    let url = normalizedLocation.startsWith("//") ? new URL(currentUrl.protocol + normalizedLocation) : new URL(normalizedLocation);
    let isSameBasename = stripBasename(url.pathname, basename) != null;
    if (url.origin === currentUrl.origin && isSameBasename) {
      return url.pathname + url.search + url.hash;
    }
  }
  return location;
}
// Utility method for creating the Request instances for loaders/actions during
// client-side navigations and fetches.  During SSR we will always have a
// Request instance from the static handler (query/queryRoute)
function createClientSideRequest(history, location, signal, submission) {
  let url = history.createURL(stripHashFromPath(location)).toString();
  let init = {
    signal
  };
  if (submission && isMutationMethod(submission.formMethod)) {
    let {
      formMethod,
      formEncType
    } = submission;
    // Didn't think we needed this but it turns out unlike other methods, patch
    // won't be properly normalized to uppercase and results in a 405 error.
    // See: https://fetch.spec.whatwg.org/#concept-method
    init.method = formMethod.toUpperCase();
    if (formEncType === "application/json") {
      init.headers = new Headers({
        "Content-Type": formEncType
      });
      init.body = JSON.stringify(submission.json);
    } else if (formEncType === "text/plain") {
      // Content-Type is inferred (https://fetch.spec.whatwg.org/#dom-request)
      init.body = submission.text;
    } else if (formEncType === "application/x-www-form-urlencoded" && submission.formData) {
      // Content-Type is inferred (https://fetch.spec.whatwg.org/#dom-request)
      init.body = convertFormDataToSearchParams(submission.formData);
    } else {
      // Content-Type is inferred (https://fetch.spec.whatwg.org/#dom-request)
      init.body = submission.formData;
    }
  }
  return new Request(url, init);
}
function convertFormDataToSearchParams(formData) {
  let searchParams = new URLSearchParams();
  for (let [key, value] of formData.entries()) {
    // https://html.spec.whatwg.org/multipage/form-control-infrastructure.html#converting-an-entry-list-to-a-list-of-name-value-pairs
    searchParams.append(key, typeof value === "string" ? value : value.name);
  }
  return searchParams;
}
function convertSearchParamsToFormData(searchParams) {
  let formData = new FormData();
  for (let [key, value] of searchParams.entries()) {
    formData.append(key, value);
  }
  return formData;
}
function processRouteLoaderData(matches, results, pendingActionResult, activeDeferreds, skipLoaderErrorBubbling) {
  // Fill in loaderData/errors from our loaders
  let loaderData = {};
  let errors = null;
  let statusCode;
  let foundError = false;
  let loaderHeaders = {};
  let pendingError = pendingActionResult && isErrorResult(pendingActionResult[1]) ? pendingActionResult[1].error : undefined;
  // Process loader results into state.loaderData/state.errors
  matches.forEach(match => {
    if (!(match.route.id in results)) {
      return;
    }
    let id = match.route.id;
    let result = results[id];
    invariant(!isRedirectResult(result), "Cannot handle redirect results in processLoaderData");
    if (isErrorResult(result)) {
      let error = result.error;
      // If we have a pending action error, we report it at the highest-route
      // that throws a loader error, and then clear it out to indicate that
      // it was consumed
      if (pendingError !== undefined) {
        error = pendingError;
        pendingError = undefined;
      }
      errors = errors || {};
      if (skipLoaderErrorBubbling) {
        errors[id] = error;
      } else {
        // Look upwards from the matched route for the closest ancestor error
        // boundary, defaulting to the root match.  Prefer higher error values
        // if lower errors bubble to the same boundary
        let boundaryMatch = findNearestBoundary(matches, id);
        if (errors[boundaryMatch.route.id] == null) {
          errors[boundaryMatch.route.id] = error;
        }
      }
      // Clear our any prior loaderData for the throwing route
      loaderData[id] = undefined;
      // Once we find our first (highest) error, we set the status code and
      // prevent deeper status codes from overriding
      if (!foundError) {
        foundError = true;
        statusCode = isRouteErrorResponse(result.error) ? result.error.status : 500;
      }
      if (result.headers) {
        loaderHeaders[id] = result.headers;
      }
    } else {
      if (isDeferredResult(result)) {
        activeDeferreds.set(id, result.deferredData);
        loaderData[id] = result.deferredData.data;
        // Error status codes always override success status codes, but if all
        // loaders are successful we take the deepest status code.
        if (result.statusCode != null && result.statusCode !== 200 && !foundError) {
          statusCode = result.statusCode;
        }
        if (result.headers) {
          loaderHeaders[id] = result.headers;
        }
      } else {
        loaderData[id] = result.data;
        // Error status codes always override success status codes, but if all
        // loaders are successful we take the deepest status code.
        if (result.statusCode && result.statusCode !== 200 && !foundError) {
          statusCode = result.statusCode;
        }
        if (result.headers) {
          loaderHeaders[id] = result.headers;
        }
      }
    }
  });
  // If we didn't consume the pending action error (i.e., all loaders
  // resolved), then consume it here.  Also clear out any loaderData for the
  // throwing route
  if (pendingError !== undefined && pendingActionResult) {
    errors = {
      [pendingActionResult[0]]: pendingError
    };
    loaderData[pendingActionResult[0]] = undefined;
  }
  return {
    loaderData,
    errors,
    statusCode: statusCode || 200,
    loaderHeaders
  };
}
function processLoaderData(state, matches, results, pendingActionResult, revalidatingFetchers, fetcherResults, activeDeferreds) {
  let {
    loaderData,
    errors
  } = processRouteLoaderData(matches, results, pendingActionResult, activeDeferreds, false // This method is only called client side so we always want to bubble
  );
  // Process results from our revalidating fetchers
  revalidatingFetchers.forEach(rf => {
    let {
      key,
      match,
      controller
    } = rf;
    let result = fetcherResults[key];
    invariant(result, "Did not find corresponding fetcher result");
    // Process fetcher non-redirect errors
    if (controller && controller.signal.aborted) {
      // Nothing to do for aborted fetchers
      return;
    } else if (isErrorResult(result)) {
      let boundaryMatch = findNearestBoundary(state.matches, match == null ? void 0 : match.route.id);
      if (!(errors && errors[boundaryMatch.route.id])) {
        errors = _extends({}, errors, {
          [boundaryMatch.route.id]: result.error
        });
      }
      state.fetchers.delete(key);
    } else if (isRedirectResult(result)) {
      // Should never get here, redirects should get processed above, but we
      // keep this to type narrow to a success result in the else
      invariant(false, "Unhandled fetcher revalidation redirect");
    } else if (isDeferredResult(result)) {
      // Should never get here, deferred data should be awaited for fetchers
      // in resolveDeferredResults
      invariant(false, "Unhandled fetcher deferred data");
    } else {
      let doneFetcher = getDoneFetcher(result.data);
      state.fetchers.set(key, doneFetcher);
    }
  });
  return {
    loaderData,
    errors
  };
}
function mergeLoaderData(loaderData, newLoaderData, matches, errors) {
  let mergedLoaderData = _extends({}, newLoaderData);
  for (let match of matches) {
    let id = match.route.id;
    if (newLoaderData.hasOwnProperty(id)) {
      if (newLoaderData[id] !== undefined) {
        mergedLoaderData[id] = newLoaderData[id];
      }
    } else if (loaderData[id] !== undefined && match.route.loader) {
      // Preserve existing keys not included in newLoaderData and where a loader
      // wasn't removed by HMR
      mergedLoaderData[id] = loaderData[id];
    }
    if (errors && errors.hasOwnProperty(id)) {
      // Don't keep any loader data below the boundary
      break;
    }
  }
  return mergedLoaderData;
}
function getActionDataForCommit(pendingActionResult) {
  if (!pendingActionResult) {
    return {};
  }
  return isErrorResult(pendingActionResult[1]) ? {
    // Clear out prior actionData on errors
    actionData: {}
  } : {
    actionData: {
      [pendingActionResult[0]]: pendingActionResult[1].data
    }
  };
}
// Find the nearest error boundary, looking upwards from the leaf route (or the
// route specified by routeId) for the closest ancestor error boundary,
// defaulting to the root match
function findNearestBoundary(matches, routeId) {
  let eligibleMatches = routeId ? matches.slice(0, matches.findIndex(m => m.route.id === routeId) + 1) : [...matches];
  return eligibleMatches.reverse().find(m => m.route.hasErrorBoundary === true) || matches[0];
}
function getShortCircuitMatches(routes) {
  // Prefer a root layout route if present, otherwise shim in a route object
  let route = routes.length === 1 ? routes[0] : routes.find(r => r.index || !r.path || r.path === "/") || {
    id: "__shim-error-route__"
  };
  return {
    matches: [{
      params: {},
      pathname: "",
      pathnameBase: "",
      route
    }],
    route
  };
}
function getInternalRouterError(status, _temp5) {
  let {
    pathname,
    routeId,
    method,
    type,
    message
  } = _temp5 === void 0 ? {} : _temp5;
  let statusText = "Unknown Server Error";
  let errorMessage = "Unknown @remix-run/router error";
  if (status === 400) {
    statusText = "Bad Request";
    if (method && pathname && routeId) {
      errorMessage = "You made a " + method + " request to \"" + pathname + "\" but " + ("did not provide a `loader` for route \"" + routeId + "\", ") + "so there is no way to handle the request.";
    } else if (type === "defer-action") {
      errorMessage = "defer() is not supported in actions";
    } else if (type === "invalid-body") {
      errorMessage = "Unable to encode submission body";
    }
  } else if (status === 403) {
    statusText = "Forbidden";
    errorMessage = "Route \"" + routeId + "\" does not match URL \"" + pathname + "\"";
  } else if (status === 404) {
    statusText = "Not Found";
    errorMessage = "No route matches URL \"" + pathname + "\"";
  } else if (status === 405) {
    statusText = "Method Not Allowed";
    if (method && pathname && routeId) {
      errorMessage = "You made a " + method.toUpperCase() + " request to \"" + pathname + "\" but " + ("did not provide an `action` for route \"" + routeId + "\", ") + "so there is no way to handle the request.";
    } else if (method) {
      errorMessage = "Invalid request method \"" + method.toUpperCase() + "\"";
    }
  }
  return new ErrorResponseImpl(status || 500, statusText, new Error(errorMessage), true);
}
// Find any returned redirect errors, starting from the lowest match
function findRedirect(results) {
  let entries = Object.entries(results);
  for (let i = entries.length - 1; i >= 0; i--) {
    let [key, result] = entries[i];
    if (isRedirectResult(result)) {
      return {
        key,
        result
      };
    }
  }
}
function stripHashFromPath(path) {
  let parsedPath = typeof path === "string" ? parsePath(path) : path;
  return createPath(_extends({}, parsedPath, {
    hash: ""
  }));
}
function isHashChangeOnly(a, b) {
  if (a.pathname !== b.pathname || a.search !== b.search) {
    return false;
  }
  if (a.hash === "") {
    // /page -> /page#hash
    return b.hash !== "";
  } else if (a.hash === b.hash) {
    // /page#hash -> /page#hash
    return true;
  } else if (b.hash !== "") {
    // /page#hash -> /page#other
    return true;
  }
  // If the hash is removed the browser will re-perform a request to the server
  // /page#hash -> /page
  return false;
}
function isDataStrategyResult(result) {
  return result != null && typeof result === "object" && "type" in result && "result" in result && (result.type === ResultType.data || result.type === ResultType.error);
}
function isRedirectDataStrategyResultResult(result) {
  return isResponse(result.result) && redirectStatusCodes.has(result.result.status);
}
function isDeferredResult(result) {
  return result.type === ResultType.deferred;
}
function isErrorResult(result) {
  return result.type === ResultType.error;
}
function isRedirectResult(result) {
  return (result && result.type) === ResultType.redirect;
}
function isDataWithResponseInit(value) {
  return typeof value === "object" && value != null && "type" in value && "data" in value && "init" in value && value.type === "DataWithResponseInit";
}
function isDeferredData(value) {
  let deferred = value;
  return deferred && typeof deferred === "object" && typeof deferred.data === "object" && typeof deferred.subscribe === "function" && typeof deferred.cancel === "function" && typeof deferred.resolveData === "function";
}
function isResponse(value) {
  return value != null && typeof value.status === "number" && typeof value.statusText === "string" && typeof value.headers === "object" && typeof value.body !== "undefined";
}
function isRedirectResponse(result) {
  if (!isResponse(result)) {
    return false;
  }
  let status = result.status;
  let location = result.headers.get("Location");
  return status >= 300 && status <= 399 && location != null;
}
function isValidMethod(method) {
  return validRequestMethods.has(method.toLowerCase());
}
function isMutationMethod(method) {
  return validMutationMethods.has(method.toLowerCase());
}
async function resolveNavigationDeferredResults(matches, results, signal, currentMatches, currentLoaderData) {
  let entries = Object.entries(results);
  for (let index = 0; index < entries.length; index++) {
    let [routeId, result] = entries[index];
    let match = matches.find(m => (m == null ? void 0 : m.route.id) === routeId);
    // If we don't have a match, then we can have a deferred result to do
    // anything with.  This is for revalidating fetchers where the route was
    // removed during HMR
    if (!match) {
      continue;
    }
    let currentMatch = currentMatches.find(m => m.route.id === match.route.id);
    let isRevalidatingLoader = currentMatch != null && !isNewRouteInstance(currentMatch, match) && (currentLoaderData && currentLoaderData[match.route.id]) !== undefined;
    if (isDeferredResult(result) && isRevalidatingLoader) {
      // Note: we do not have to touch activeDeferreds here since we race them
      // against the signal in resolveDeferredData and they'll get aborted
      // there if needed
      await resolveDeferredData(result, signal, false).then(result => {
        if (result) {
          results[routeId] = result;
        }
      });
    }
  }
}
async function resolveFetcherDeferredResults(matches, results, revalidatingFetchers) {
  for (let index = 0; index < revalidatingFetchers.length; index++) {
    let {
      key,
      routeId,
      controller
    } = revalidatingFetchers[index];
    let result = results[key];
    let match = matches.find(m => (m == null ? void 0 : m.route.id) === routeId);
    // If we don't have a match, then we can have a deferred result to do
    // anything with.  This is for revalidating fetchers where the route was
    // removed during HMR
    if (!match) {
      continue;
    }
    if (isDeferredResult(result)) {
      // Note: we do not have to touch activeDeferreds here since we race them
      // against the signal in resolveDeferredData and they'll get aborted
      // there if needed
      invariant(controller, "Expected an AbortController for revalidating fetcher deferred result");
      await resolveDeferredData(result, controller.signal, true).then(result => {
        if (result) {
          results[key] = result;
        }
      });
    }
  }
}
async function resolveDeferredData(result, signal, unwrap) {
  if (unwrap === void 0) {
    unwrap = false;
  }
  let aborted = await result.deferredData.resolveData(signal);
  if (aborted) {
    return;
  }
  if (unwrap) {
    try {
      return {
        type: ResultType.data,
        data: result.deferredData.unwrappedData
      };
    } catch (e) {
      // Handle any TrackedPromise._error values encountered while unwrapping
      return {
        type: ResultType.error,
        error: e
      };
    }
  }
  return {
    type: ResultType.data,
    data: result.deferredData.data
  };
}
function hasNakedIndexQuery(search) {
  return new URLSearchParams(search).getAll("index").some(v => v === "");
}
function getTargetMatch(matches, location) {
  let search = typeof location === "string" ? parsePath(location).search : location.search;
  if (matches[matches.length - 1].route.index && hasNakedIndexQuery(search || "")) {
    // Return the leaf index route when index is present
    return matches[matches.length - 1];
  }
  // Otherwise grab the deepest "path contributing" match (ignoring index and
  // pathless layout routes)
  let pathMatches = getPathContributingMatches(matches);
  return pathMatches[pathMatches.length - 1];
}
function getSubmissionFromNavigation(navigation) {
  let {
    formMethod,
    formAction,
    formEncType,
    text,
    formData,
    json
  } = navigation;
  if (!formMethod || !formAction || !formEncType) {
    return;
  }
  if (text != null) {
    return {
      formMethod,
      formAction,
      formEncType,
      formData: undefined,
      json: undefined,
      text
    };
  } else if (formData != null) {
    return {
      formMethod,
      formAction,
      formEncType,
      formData,
      json: undefined,
      text: undefined
    };
  } else if (json !== undefined) {
    return {
      formMethod,
      formAction,
      formEncType,
      formData: undefined,
      json,
      text: undefined
    };
  }
}
function getLoadingNavigation(location, submission) {
  if (submission) {
    let navigation = {
      state: "loading",
      location,
      formMethod: submission.formMethod,
      formAction: submission.formAction,
      formEncType: submission.formEncType,
      formData: submission.formData,
      json: submission.json,
      text: submission.text
    };
    return navigation;
  } else {
    let navigation = {
      state: "loading",
      location,
      formMethod: undefined,
      formAction: undefined,
      formEncType: undefined,
      formData: undefined,
      json: undefined,
      text: undefined
    };
    return navigation;
  }
}
function getSubmittingNavigation(location, submission) {
  let navigation = {
    state: "submitting",
    location,
    formMethod: submission.formMethod,
    formAction: submission.formAction,
    formEncType: submission.formEncType,
    formData: submission.formData,
    json: submission.json,
    text: submission.text
  };
  return navigation;
}
function getLoadingFetcher(submission, data) {
  if (submission) {
    let fetcher = {
      state: "loading",
      formMethod: submission.formMethod,
      formAction: submission.formAction,
      formEncType: submission.formEncType,
      formData: submission.formData,
      json: submission.json,
      text: submission.text,
      data
    };
    return fetcher;
  } else {
    let fetcher = {
      state: "loading",
      formMethod: undefined,
      formAction: undefined,
      formEncType: undefined,
      formData: undefined,
      json: undefined,
      text: undefined,
      data
    };
    return fetcher;
  }
}
function getSubmittingFetcher(submission, existingFetcher) {
  let fetcher = {
    state: "submitting",
    formMethod: submission.formMethod,
    formAction: submission.formAction,
    formEncType: submission.formEncType,
    formData: submission.formData,
    json: submission.json,
    text: submission.text,
    data: existingFetcher ? existingFetcher.data : undefined
  };
  return fetcher;
}
function getDoneFetcher(data) {
  let fetcher = {
    state: "idle",
    formMethod: undefined,
    formAction: undefined,
    formEncType: undefined,
    formData: undefined,
    json: undefined,
    text: undefined,
    data
  };
  return fetcher;
}
function restoreAppliedTransitions(_window, transitions) {
  try {
    let sessionPositions = _window.sessionStorage.getItem(TRANSITIONS_STORAGE_KEY);
    if (sessionPositions) {
      let json = JSON.parse(sessionPositions);
      for (let [k, v] of Object.entries(json || {})) {
        if (v && Array.isArray(v)) {
          transitions.set(k, new Set(v || []));
        }
      }
    }
  } catch (e) {
    // no-op, use default empty object
  }
}
function persistAppliedTransitions(_window, transitions) {
  if (transitions.size > 0) {
    let json = {};
    for (let [k, v] of transitions) {
      json[k] = [...v];
    }
    try {
      _window.sessionStorage.setItem(TRANSITIONS_STORAGE_KEY, JSON.stringify(json));
    } catch (error) {
      warning(false, "Failed to save applied view transitions in sessionStorage (" + error + ").");
    }
  }
}
//#endregion


//# sourceMappingURL=router.js.map


/***/ }),

/***/ "./node_modules/axios/index.js":
/*!*************************************!*\
  !*** ./node_modules/axios/index.js ***!
  \*************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Axios: () => (/* binding */ Axios),
/* harmony export */   AxiosError: () => (/* binding */ AxiosError),
/* harmony export */   AxiosHeaders: () => (/* binding */ AxiosHeaders),
/* harmony export */   Cancel: () => (/* binding */ Cancel),
/* harmony export */   CancelToken: () => (/* binding */ CancelToken),
/* harmony export */   CanceledError: () => (/* binding */ CanceledError),
/* harmony export */   HttpStatusCode: () => (/* binding */ HttpStatusCode),
/* harmony export */   VERSION: () => (/* binding */ VERSION),
/* harmony export */   all: () => (/* binding */ all),
/* harmony export */   "default": () => (/* reexport safe */ _lib_axios_js__WEBPACK_IMPORTED_MODULE_0__["default"]),
/* harmony export */   formToJSON: () => (/* binding */ formToJSON),
/* harmony export */   getAdapter: () => (/* binding */ getAdapter),
/* harmony export */   isAxiosError: () => (/* binding */ isAxiosError),
/* harmony export */   isCancel: () => (/* binding */ isCancel),
/* harmony export */   mergeConfig: () => (/* binding */ mergeConfig),
/* harmony export */   spread: () => (/* binding */ spread),
/* harmony export */   toFormData: () => (/* binding */ toFormData)
/* harmony export */ });
/* harmony import */ var _lib_axios_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./lib/axios.js */ "./node_modules/axios/lib/axios.js");


// This module is intended to unwrap Axios default export as named.
// Keep top-level export same with static properties
// so that it can keep same with es module or cjs
const {
  Axios,
  AxiosError,
  CanceledError,
  isCancel,
  CancelToken,
  VERSION,
  all,
  Cancel,
  isAxiosError,
  spread,
  toFormData,
  AxiosHeaders,
  HttpStatusCode,
  formToJSON,
  getAdapter,
  mergeConfig
} = _lib_axios_js__WEBPACK_IMPORTED_MODULE_0__["default"];




/***/ }),

/***/ "./node_modules/axios/lib/adapters/adapters.js":
/*!*****************************************************!*\
  !*** ./node_modules/axios/lib/adapters/adapters.js ***!
  \*****************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../utils.js */ "./node_modules/axios/lib/utils.js");
/* harmony import */ var _http_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./http.js */ "./node_modules/axios/lib/helpers/null.js");
/* harmony import */ var _xhr_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./xhr.js */ "./node_modules/axios/lib/adapters/xhr.js");
/* harmony import */ var _fetch_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./fetch.js */ "./node_modules/axios/lib/adapters/fetch.js");
/* harmony import */ var _core_AxiosError_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../core/AxiosError.js */ "./node_modules/axios/lib/core/AxiosError.js");






/**
 * Known adapters mapping.
 * Provides environment-specific adapters for Axios:
 * - `http` for Node.js
 * - `xhr` for browsers
 * - `fetch` for fetch API-based requests
 * 
 * @type {Object<string, Function|Object>}
 */
const knownAdapters = {
  http: _http_js__WEBPACK_IMPORTED_MODULE_1__["default"],
  xhr: _xhr_js__WEBPACK_IMPORTED_MODULE_2__["default"],
  fetch: {
    get: _fetch_js__WEBPACK_IMPORTED_MODULE_3__.getFetch,
  }
};

// Assign adapter names for easier debugging and identification
_utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].forEach(knownAdapters, (fn, value) => {
  if (fn) {
    try {
      Object.defineProperty(fn, 'name', { value });
    } catch (e) {
      // eslint-disable-next-line no-empty
    }
    Object.defineProperty(fn, 'adapterName', { value });
  }
});

/**
 * Render a rejection reason string for unknown or unsupported adapters
 * 
 * @param {string} reason
 * @returns {string}
 */
const renderReason = (reason) => `- ${reason}`;

/**
 * Check if the adapter is resolved (function, null, or false)
 * 
 * @param {Function|null|false} adapter
 * @returns {boolean}
 */
const isResolvedHandle = (adapter) => _utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].isFunction(adapter) || adapter === null || adapter === false;

/**
 * Get the first suitable adapter from the provided list.
 * Tries each adapter in order until a supported one is found.
 * Throws an AxiosError if no adapter is suitable.
 * 
 * @param {Array<string|Function>|string|Function} adapters - Adapter(s) by name or function.
 * @param {Object} config - Axios request configuration
 * @throws {AxiosError} If no suitable adapter is available
 * @returns {Function} The resolved adapter function
 */
function getAdapter(adapters, config) {
  adapters = _utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].isArray(adapters) ? adapters : [adapters];

  const { length } = adapters;
  let nameOrAdapter;
  let adapter;

  const rejectedReasons = {};

  for (let i = 0; i < length; i++) {
    nameOrAdapter = adapters[i];
    let id;

    adapter = nameOrAdapter;

    if (!isResolvedHandle(nameOrAdapter)) {
      adapter = knownAdapters[(id = String(nameOrAdapter)).toLowerCase()];

      if (adapter === undefined) {
        throw new _core_AxiosError_js__WEBPACK_IMPORTED_MODULE_4__["default"](`Unknown adapter '${id}'`);
      }
    }

    if (adapter && (_utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].isFunction(adapter) || (adapter = adapter.get(config)))) {
      break;
    }

    rejectedReasons[id || '#' + i] = adapter;
  }

  if (!adapter) {
    const reasons = Object.entries(rejectedReasons)
      .map(([id, state]) => `adapter ${id} ` +
        (state === false ? 'is not supported by the environment' : 'is not available in the build')
      );

    let s = length ?
      (reasons.length > 1 ? 'since :\n' + reasons.map(renderReason).join('\n') : ' ' + renderReason(reasons[0])) :
      'as no adapter specified';

    throw new _core_AxiosError_js__WEBPACK_IMPORTED_MODULE_4__["default"](
      `There is no suitable adapter to dispatch the request ` + s,
      'ERR_NOT_SUPPORT'
    );
  }

  return adapter;
}

/**
 * Exports Axios adapters and utility to resolve an adapter
 */
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({
  /**
   * Resolve an adapter from a list of adapter names or functions.
   * @type {Function}
   */
  getAdapter,

  /**
   * Exposes all known adapters
   * @type {Object<string, Function|Object>}
   */
  adapters: knownAdapters
});


/***/ }),

/***/ "./node_modules/axios/lib/adapters/fetch.js":
/*!**************************************************!*\
  !*** ./node_modules/axios/lib/adapters/fetch.js ***!
  \**************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__),
/* harmony export */   getFetch: () => (/* binding */ getFetch)
/* harmony export */ });
/* harmony import */ var _platform_index_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../platform/index.js */ "./node_modules/axios/lib/platform/index.js");
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../utils.js */ "./node_modules/axios/lib/utils.js");
/* harmony import */ var _core_AxiosError_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../core/AxiosError.js */ "./node_modules/axios/lib/core/AxiosError.js");
/* harmony import */ var _helpers_composeSignals_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../helpers/composeSignals.js */ "./node_modules/axios/lib/helpers/composeSignals.js");
/* harmony import */ var _helpers_trackStream_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../helpers/trackStream.js */ "./node_modules/axios/lib/helpers/trackStream.js");
/* harmony import */ var _core_AxiosHeaders_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../core/AxiosHeaders.js */ "./node_modules/axios/lib/core/AxiosHeaders.js");
/* harmony import */ var _helpers_progressEventReducer_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../helpers/progressEventReducer.js */ "./node_modules/axios/lib/helpers/progressEventReducer.js");
/* harmony import */ var _helpers_resolveConfig_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../helpers/resolveConfig.js */ "./node_modules/axios/lib/helpers/resolveConfig.js");
/* harmony import */ var _core_settle_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../core/settle.js */ "./node_modules/axios/lib/core/settle.js");










const DEFAULT_CHUNK_SIZE = 64 * 1024;

const {isFunction} = _utils_js__WEBPACK_IMPORTED_MODULE_1__["default"];

const globalFetchAPI = (({Request, Response}) => ({
  Request, Response
}))(_utils_js__WEBPACK_IMPORTED_MODULE_1__["default"].global);

const {
  ReadableStream, TextEncoder
} = _utils_js__WEBPACK_IMPORTED_MODULE_1__["default"].global;


const test = (fn, ...args) => {
  try {
    return !!fn(...args);
  } catch (e) {
    return false
  }
}

const factory = (env) => {
  env = _utils_js__WEBPACK_IMPORTED_MODULE_1__["default"].merge.call({
    skipUndefined: true
  }, globalFetchAPI, env);

  const {fetch: envFetch, Request, Response} = env;
  const isFetchSupported = envFetch ? isFunction(envFetch) : typeof fetch === 'function';
  const isRequestSupported = isFunction(Request);
  const isResponseSupported = isFunction(Response);

  if (!isFetchSupported) {
    return false;
  }

  const isReadableStreamSupported = isFetchSupported && isFunction(ReadableStream);

  const encodeText = isFetchSupported && (typeof TextEncoder === 'function' ?
      ((encoder) => (str) => encoder.encode(str))(new TextEncoder()) :
      async (str) => new Uint8Array(await new Request(str).arrayBuffer())
  );

  const supportsRequestStream = isRequestSupported && isReadableStreamSupported && test(() => {
    let duplexAccessed = false;

    const hasContentType = new Request(_platform_index_js__WEBPACK_IMPORTED_MODULE_0__["default"].origin, {
      body: new ReadableStream(),
      method: 'POST',
      get duplex() {
        duplexAccessed = true;
        return 'half';
      },
    }).headers.has('Content-Type');

    return duplexAccessed && !hasContentType;
  });

  const supportsResponseStream = isResponseSupported && isReadableStreamSupported &&
    test(() => _utils_js__WEBPACK_IMPORTED_MODULE_1__["default"].isReadableStream(new Response('').body));

  const resolvers = {
    stream: supportsResponseStream && ((res) => res.body)
  };

  isFetchSupported && ((() => {
    ['text', 'arrayBuffer', 'blob', 'formData', 'stream'].forEach(type => {
      !resolvers[type] && (resolvers[type] = (res, config) => {
        let method = res && res[type];

        if (method) {
          return method.call(res);
        }

        throw new _core_AxiosError_js__WEBPACK_IMPORTED_MODULE_2__["default"](`Response type '${type}' is not supported`, _core_AxiosError_js__WEBPACK_IMPORTED_MODULE_2__["default"].ERR_NOT_SUPPORT, config);
      })
    });
  })());

  const getBodyLength = async (body) => {
    if (body == null) {
      return 0;
    }

    if (_utils_js__WEBPACK_IMPORTED_MODULE_1__["default"].isBlob(body)) {
      return body.size;
    }

    if (_utils_js__WEBPACK_IMPORTED_MODULE_1__["default"].isSpecCompliantForm(body)) {
      const _request = new Request(_platform_index_js__WEBPACK_IMPORTED_MODULE_0__["default"].origin, {
        method: 'POST',
        body,
      });
      return (await _request.arrayBuffer()).byteLength;
    }

    if (_utils_js__WEBPACK_IMPORTED_MODULE_1__["default"].isArrayBufferView(body) || _utils_js__WEBPACK_IMPORTED_MODULE_1__["default"].isArrayBuffer(body)) {
      return body.byteLength;
    }

    if (_utils_js__WEBPACK_IMPORTED_MODULE_1__["default"].isURLSearchParams(body)) {
      body = body + '';
    }

    if (_utils_js__WEBPACK_IMPORTED_MODULE_1__["default"].isString(body)) {
      return (await encodeText(body)).byteLength;
    }
  }

  const resolveBodyLength = async (headers, body) => {
    const length = _utils_js__WEBPACK_IMPORTED_MODULE_1__["default"].toFiniteNumber(headers.getContentLength());

    return length == null ? getBodyLength(body) : length;
  }

  return async (config) => {
    let {
      url,
      method,
      data,
      signal,
      cancelToken,
      timeout,
      onDownloadProgress,
      onUploadProgress,
      responseType,
      headers,
      withCredentials = 'same-origin',
      fetchOptions
    } = (0,_helpers_resolveConfig_js__WEBPACK_IMPORTED_MODULE_7__["default"])(config);

    let _fetch = envFetch || fetch;

    responseType = responseType ? (responseType + '').toLowerCase() : 'text';

    let composedSignal = (0,_helpers_composeSignals_js__WEBPACK_IMPORTED_MODULE_3__["default"])([signal, cancelToken && cancelToken.toAbortSignal()], timeout);

    let request = null;

    const unsubscribe = composedSignal && composedSignal.unsubscribe && (() => {
      composedSignal.unsubscribe();
    });

    let requestContentLength;

    try {
      if (
        onUploadProgress && supportsRequestStream && method !== 'get' && method !== 'head' &&
        (requestContentLength = await resolveBodyLength(headers, data)) !== 0
      ) {
        let _request = new Request(url, {
          method: 'POST',
          body: data,
          duplex: "half"
        });

        let contentTypeHeader;

        if (_utils_js__WEBPACK_IMPORTED_MODULE_1__["default"].isFormData(data) && (contentTypeHeader = _request.headers.get('content-type'))) {
          headers.setContentType(contentTypeHeader)
        }

        if (_request.body) {
          const [onProgress, flush] = (0,_helpers_progressEventReducer_js__WEBPACK_IMPORTED_MODULE_6__.progressEventDecorator)(
            requestContentLength,
            (0,_helpers_progressEventReducer_js__WEBPACK_IMPORTED_MODULE_6__.progressEventReducer)((0,_helpers_progressEventReducer_js__WEBPACK_IMPORTED_MODULE_6__.asyncDecorator)(onUploadProgress))
          );

          data = (0,_helpers_trackStream_js__WEBPACK_IMPORTED_MODULE_4__.trackStream)(_request.body, DEFAULT_CHUNK_SIZE, onProgress, flush);
        }
      }

      if (!_utils_js__WEBPACK_IMPORTED_MODULE_1__["default"].isString(withCredentials)) {
        withCredentials = withCredentials ? 'include' : 'omit';
      }

      // Cloudflare Workers throws when credentials are defined
      // see https://github.com/cloudflare/workerd/issues/902
      const isCredentialsSupported = isRequestSupported && "credentials" in Request.prototype;

      const resolvedOptions = {
        ...fetchOptions,
        signal: composedSignal,
        method: method.toUpperCase(),
        headers: headers.normalize().toJSON(),
        body: data,
        duplex: "half",
        credentials: isCredentialsSupported ? withCredentials : undefined
      };

      request = isRequestSupported && new Request(url, resolvedOptions);

      let response = await (isRequestSupported ? _fetch(request, fetchOptions) : _fetch(url, resolvedOptions));

      const isStreamResponse = supportsResponseStream && (responseType === 'stream' || responseType === 'response');

      if (supportsResponseStream && (onDownloadProgress || (isStreamResponse && unsubscribe))) {
        const options = {};

        ['status', 'statusText', 'headers'].forEach(prop => {
          options[prop] = response[prop];
        });

        const responseContentLength = _utils_js__WEBPACK_IMPORTED_MODULE_1__["default"].toFiniteNumber(response.headers.get('content-length'));

        const [onProgress, flush] = onDownloadProgress && (0,_helpers_progressEventReducer_js__WEBPACK_IMPORTED_MODULE_6__.progressEventDecorator)(
          responseContentLength,
          (0,_helpers_progressEventReducer_js__WEBPACK_IMPORTED_MODULE_6__.progressEventReducer)((0,_helpers_progressEventReducer_js__WEBPACK_IMPORTED_MODULE_6__.asyncDecorator)(onDownloadProgress), true)
        ) || [];

        response = new Response(
          (0,_helpers_trackStream_js__WEBPACK_IMPORTED_MODULE_4__.trackStream)(response.body, DEFAULT_CHUNK_SIZE, onProgress, () => {
            flush && flush();
            unsubscribe && unsubscribe();
          }),
          options
        );
      }

      responseType = responseType || 'text';

      let responseData = await resolvers[_utils_js__WEBPACK_IMPORTED_MODULE_1__["default"].findKey(resolvers, responseType) || 'text'](response, config);

      !isStreamResponse && unsubscribe && unsubscribe();

      return await new Promise((resolve, reject) => {
        (0,_core_settle_js__WEBPACK_IMPORTED_MODULE_8__["default"])(resolve, reject, {
          data: responseData,
          headers: _core_AxiosHeaders_js__WEBPACK_IMPORTED_MODULE_5__["default"].from(response.headers),
          status: response.status,
          statusText: response.statusText,
          config,
          request
        })
      })
    } catch (err) {
      unsubscribe && unsubscribe();

      if (err && err.name === 'TypeError' && /Load failed|fetch/i.test(err.message)) {
        throw Object.assign(
          new _core_AxiosError_js__WEBPACK_IMPORTED_MODULE_2__["default"]('Network Error', _core_AxiosError_js__WEBPACK_IMPORTED_MODULE_2__["default"].ERR_NETWORK, config, request),
          {
            cause: err.cause || err
          }
        )
      }

      throw _core_AxiosError_js__WEBPACK_IMPORTED_MODULE_2__["default"].from(err, err && err.code, config, request);
    }
  }
}

const seedCache = new Map();

const getFetch = (config) => {
  let env = (config && config.env) || {};
  const {fetch, Request, Response} = env;
  const seeds = [
    Request, Response, fetch
  ];

  let len = seeds.length, i = len,
    seed, target, map = seedCache;

  while (i--) {
    seed = seeds[i];
    target = map.get(seed);

    target === undefined && map.set(seed, target = (i ? new Map() : factory(env)))

    map = target;
  }

  return target;
};

const adapter = getFetch();

/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (adapter);


/***/ }),

/***/ "./node_modules/axios/lib/adapters/xhr.js":
/*!************************************************!*\
  !*** ./node_modules/axios/lib/adapters/xhr.js ***!
  \************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./../utils.js */ "./node_modules/axios/lib/utils.js");
/* harmony import */ var _core_settle_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./../core/settle.js */ "./node_modules/axios/lib/core/settle.js");
/* harmony import */ var _defaults_transitional_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../defaults/transitional.js */ "./node_modules/axios/lib/defaults/transitional.js");
/* harmony import */ var _core_AxiosError_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../core/AxiosError.js */ "./node_modules/axios/lib/core/AxiosError.js");
/* harmony import */ var _cancel_CanceledError_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../cancel/CanceledError.js */ "./node_modules/axios/lib/cancel/CanceledError.js");
/* harmony import */ var _helpers_parseProtocol_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../helpers/parseProtocol.js */ "./node_modules/axios/lib/helpers/parseProtocol.js");
/* harmony import */ var _platform_index_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../platform/index.js */ "./node_modules/axios/lib/platform/index.js");
/* harmony import */ var _core_AxiosHeaders_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../core/AxiosHeaders.js */ "./node_modules/axios/lib/core/AxiosHeaders.js");
/* harmony import */ var _helpers_progressEventReducer_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../helpers/progressEventReducer.js */ "./node_modules/axios/lib/helpers/progressEventReducer.js");
/* harmony import */ var _helpers_resolveConfig_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../helpers/resolveConfig.js */ "./node_modules/axios/lib/helpers/resolveConfig.js");











const isXHRAdapterSupported = typeof XMLHttpRequest !== 'undefined';

/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (isXHRAdapterSupported && function (config) {
  return new Promise(function dispatchXhrRequest(resolve, reject) {
    const _config = (0,_helpers_resolveConfig_js__WEBPACK_IMPORTED_MODULE_9__["default"])(config);
    let requestData = _config.data;
    const requestHeaders = _core_AxiosHeaders_js__WEBPACK_IMPORTED_MODULE_7__["default"].from(_config.headers).normalize();
    let {responseType, onUploadProgress, onDownloadProgress} = _config;
    let onCanceled;
    let uploadThrottled, downloadThrottled;
    let flushUpload, flushDownload;

    function done() {
      flushUpload && flushUpload(); // flush events
      flushDownload && flushDownload(); // flush events

      _config.cancelToken && _config.cancelToken.unsubscribe(onCanceled);

      _config.signal && _config.signal.removeEventListener('abort', onCanceled);
    }

    let request = new XMLHttpRequest();

    request.open(_config.method.toUpperCase(), _config.url, true);

    // Set the request timeout in MS
    request.timeout = _config.timeout;

    function onloadend() {
      if (!request) {
        return;
      }
      // Prepare the response
      const responseHeaders = _core_AxiosHeaders_js__WEBPACK_IMPORTED_MODULE_7__["default"].from(
        'getAllResponseHeaders' in request && request.getAllResponseHeaders()
      );
      const responseData = !responseType || responseType === 'text' || responseType === 'json' ?
        request.responseText : request.response;
      const response = {
        data: responseData,
        status: request.status,
        statusText: request.statusText,
        headers: responseHeaders,
        config,
        request
      };

      (0,_core_settle_js__WEBPACK_IMPORTED_MODULE_1__["default"])(function _resolve(value) {
        resolve(value);
        done();
      }, function _reject(err) {
        reject(err);
        done();
      }, response);

      // Clean up request
      request = null;
    }

    if ('onloadend' in request) {
      // Use onloadend if available
      request.onloadend = onloadend;
    } else {
      // Listen for ready state to emulate onloadend
      request.onreadystatechange = function handleLoad() {
        if (!request || request.readyState !== 4) {
          return;
        }

        // The request errored out and we didn't get a response, this will be
        // handled by onerror instead
        // With one exception: request that using file: protocol, most browsers
        // will return status as 0 even though it's a successful request
        if (request.status === 0 && !(request.responseURL && request.responseURL.indexOf('file:') === 0)) {
          return;
        }
        // readystate handler is calling before onerror or ontimeout handlers,
        // so we should call onloadend on the next 'tick'
        setTimeout(onloadend);
      };
    }

    // Handle browser request cancellation (as opposed to a manual cancellation)
    request.onabort = function handleAbort() {
      if (!request) {
        return;
      }

      reject(new _core_AxiosError_js__WEBPACK_IMPORTED_MODULE_3__["default"]('Request aborted', _core_AxiosError_js__WEBPACK_IMPORTED_MODULE_3__["default"].ECONNABORTED, config, request));

      // Clean up request
      request = null;
    };

    // Handle low level network errors
  request.onerror = function handleError(event) {
       // Browsers deliver a ProgressEvent in XHR onerror
       // (message may be empty; when present, surface it)
       // See https://developer.mozilla.org/docs/Web/API/XMLHttpRequest/error_event
       const msg = event && event.message ? event.message : 'Network Error';
       const err = new _core_AxiosError_js__WEBPACK_IMPORTED_MODULE_3__["default"](msg, _core_AxiosError_js__WEBPACK_IMPORTED_MODULE_3__["default"].ERR_NETWORK, config, request);
       // attach the underlying event for consumers who want details
       err.event = event || null;
       reject(err);
       request = null;
    };
    
    // Handle timeout
    request.ontimeout = function handleTimeout() {
      let timeoutErrorMessage = _config.timeout ? 'timeout of ' + _config.timeout + 'ms exceeded' : 'timeout exceeded';
      const transitional = _config.transitional || _defaults_transitional_js__WEBPACK_IMPORTED_MODULE_2__["default"];
      if (_config.timeoutErrorMessage) {
        timeoutErrorMessage = _config.timeoutErrorMessage;
      }
      reject(new _core_AxiosError_js__WEBPACK_IMPORTED_MODULE_3__["default"](
        timeoutErrorMessage,
        transitional.clarifyTimeoutError ? _core_AxiosError_js__WEBPACK_IMPORTED_MODULE_3__["default"].ETIMEDOUT : _core_AxiosError_js__WEBPACK_IMPORTED_MODULE_3__["default"].ECONNABORTED,
        config,
        request));

      // Clean up request
      request = null;
    };

    // Remove Content-Type if data is undefined
    requestData === undefined && requestHeaders.setContentType(null);

    // Add headers to the request
    if ('setRequestHeader' in request) {
      _utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].forEach(requestHeaders.toJSON(), function setRequestHeader(val, key) {
        request.setRequestHeader(key, val);
      });
    }

    // Add withCredentials to request if needed
    if (!_utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].isUndefined(_config.withCredentials)) {
      request.withCredentials = !!_config.withCredentials;
    }

    // Add responseType to request if needed
    if (responseType && responseType !== 'json') {
      request.responseType = _config.responseType;
    }

    // Handle progress if needed
    if (onDownloadProgress) {
      ([downloadThrottled, flushDownload] = (0,_helpers_progressEventReducer_js__WEBPACK_IMPORTED_MODULE_8__.progressEventReducer)(onDownloadProgress, true));
      request.addEventListener('progress', downloadThrottled);
    }

    // Not all browsers support upload events
    if (onUploadProgress && request.upload) {
      ([uploadThrottled, flushUpload] = (0,_helpers_progressEventReducer_js__WEBPACK_IMPORTED_MODULE_8__.progressEventReducer)(onUploadProgress));

      request.upload.addEventListener('progress', uploadThrottled);

      request.upload.addEventListener('loadend', flushUpload);
    }

    if (_config.cancelToken || _config.signal) {
      // Handle cancellation
      // eslint-disable-next-line func-names
      onCanceled = cancel => {
        if (!request) {
          return;
        }
        reject(!cancel || cancel.type ? new _cancel_CanceledError_js__WEBPACK_IMPORTED_MODULE_4__["default"](null, config, request) : cancel);
        request.abort();
        request = null;
      };

      _config.cancelToken && _config.cancelToken.subscribe(onCanceled);
      if (_config.signal) {
        _config.signal.aborted ? onCanceled() : _config.signal.addEventListener('abort', onCanceled);
      }
    }

    const protocol = (0,_helpers_parseProtocol_js__WEBPACK_IMPORTED_MODULE_5__["default"])(_config.url);

    if (protocol && _platform_index_js__WEBPACK_IMPORTED_MODULE_6__["default"].protocols.indexOf(protocol) === -1) {
      reject(new _core_AxiosError_js__WEBPACK_IMPORTED_MODULE_3__["default"]('Unsupported protocol ' + protocol + ':', _core_AxiosError_js__WEBPACK_IMPORTED_MODULE_3__["default"].ERR_BAD_REQUEST, config));
      return;
    }


    // Send the request
    request.send(requestData || null);
  });
});


/***/ }),

/***/ "./node_modules/axios/lib/axios.js":
/*!*****************************************!*\
  !*** ./node_modules/axios/lib/axios.js ***!
  \*****************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./utils.js */ "./node_modules/axios/lib/utils.js");
/* harmony import */ var _helpers_bind_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./helpers/bind.js */ "./node_modules/axios/lib/helpers/bind.js");
/* harmony import */ var _core_Axios_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./core/Axios.js */ "./node_modules/axios/lib/core/Axios.js");
/* harmony import */ var _core_mergeConfig_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./core/mergeConfig.js */ "./node_modules/axios/lib/core/mergeConfig.js");
/* harmony import */ var _defaults_index_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./defaults/index.js */ "./node_modules/axios/lib/defaults/index.js");
/* harmony import */ var _helpers_formDataToJSON_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./helpers/formDataToJSON.js */ "./node_modules/axios/lib/helpers/formDataToJSON.js");
/* harmony import */ var _cancel_CanceledError_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./cancel/CanceledError.js */ "./node_modules/axios/lib/cancel/CanceledError.js");
/* harmony import */ var _cancel_CancelToken_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./cancel/CancelToken.js */ "./node_modules/axios/lib/cancel/CancelToken.js");
/* harmony import */ var _cancel_isCancel_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./cancel/isCancel.js */ "./node_modules/axios/lib/cancel/isCancel.js");
/* harmony import */ var _env_data_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./env/data.js */ "./node_modules/axios/lib/env/data.js");
/* harmony import */ var _helpers_toFormData_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./helpers/toFormData.js */ "./node_modules/axios/lib/helpers/toFormData.js");
/* harmony import */ var _core_AxiosError_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./core/AxiosError.js */ "./node_modules/axios/lib/core/AxiosError.js");
/* harmony import */ var _helpers_spread_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./helpers/spread.js */ "./node_modules/axios/lib/helpers/spread.js");
/* harmony import */ var _helpers_isAxiosError_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ./helpers/isAxiosError.js */ "./node_modules/axios/lib/helpers/isAxiosError.js");
/* harmony import */ var _core_AxiosHeaders_js__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ./core/AxiosHeaders.js */ "./node_modules/axios/lib/core/AxiosHeaders.js");
/* harmony import */ var _adapters_adapters_js__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ./adapters/adapters.js */ "./node_modules/axios/lib/adapters/adapters.js");
/* harmony import */ var _helpers_HttpStatusCode_js__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ./helpers/HttpStatusCode.js */ "./node_modules/axios/lib/helpers/HttpStatusCode.js");




















/**
 * Create an instance of Axios
 *
 * @param {Object} defaultConfig The default config for the instance
 *
 * @returns {Axios} A new instance of Axios
 */
function createInstance(defaultConfig) {
  const context = new _core_Axios_js__WEBPACK_IMPORTED_MODULE_2__["default"](defaultConfig);
  const instance = (0,_helpers_bind_js__WEBPACK_IMPORTED_MODULE_1__["default"])(_core_Axios_js__WEBPACK_IMPORTED_MODULE_2__["default"].prototype.request, context);

  // Copy axios.prototype to instance
  _utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].extend(instance, _core_Axios_js__WEBPACK_IMPORTED_MODULE_2__["default"].prototype, context, {allOwnKeys: true});

  // Copy context to instance
  _utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].extend(instance, context, null, {allOwnKeys: true});

  // Factory for creating new instances
  instance.create = function create(instanceConfig) {
    return createInstance((0,_core_mergeConfig_js__WEBPACK_IMPORTED_MODULE_3__["default"])(defaultConfig, instanceConfig));
  };

  return instance;
}

// Create the default instance to be exported
const axios = createInstance(_defaults_index_js__WEBPACK_IMPORTED_MODULE_4__["default"]);

// Expose Axios class to allow class inheritance
axios.Axios = _core_Axios_js__WEBPACK_IMPORTED_MODULE_2__["default"];

// Expose Cancel & CancelToken
axios.CanceledError = _cancel_CanceledError_js__WEBPACK_IMPORTED_MODULE_6__["default"];
axios.CancelToken = _cancel_CancelToken_js__WEBPACK_IMPORTED_MODULE_7__["default"];
axios.isCancel = _cancel_isCancel_js__WEBPACK_IMPORTED_MODULE_8__["default"];
axios.VERSION = _env_data_js__WEBPACK_IMPORTED_MODULE_9__.VERSION;
axios.toFormData = _helpers_toFormData_js__WEBPACK_IMPORTED_MODULE_10__["default"];

// Expose AxiosError class
axios.AxiosError = _core_AxiosError_js__WEBPACK_IMPORTED_MODULE_11__["default"];

// alias for CanceledError for backward compatibility
axios.Cancel = axios.CanceledError;

// Expose all/spread
axios.all = function all(promises) {
  return Promise.all(promises);
};

axios.spread = _helpers_spread_js__WEBPACK_IMPORTED_MODULE_12__["default"];

// Expose isAxiosError
axios.isAxiosError = _helpers_isAxiosError_js__WEBPACK_IMPORTED_MODULE_13__["default"];

// Expose mergeConfig
axios.mergeConfig = _core_mergeConfig_js__WEBPACK_IMPORTED_MODULE_3__["default"];

axios.AxiosHeaders = _core_AxiosHeaders_js__WEBPACK_IMPORTED_MODULE_14__["default"];

axios.formToJSON = thing => (0,_helpers_formDataToJSON_js__WEBPACK_IMPORTED_MODULE_5__["default"])(_utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].isHTMLForm(thing) ? new FormData(thing) : thing);

axios.getAdapter = _adapters_adapters_js__WEBPACK_IMPORTED_MODULE_15__["default"].getAdapter;

axios.HttpStatusCode = _helpers_HttpStatusCode_js__WEBPACK_IMPORTED_MODULE_16__["default"];

axios.default = axios;

// this module should only have a default export
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (axios);


/***/ }),

/***/ "./node_modules/axios/lib/cancel/CancelToken.js":
/*!******************************************************!*\
  !*** ./node_modules/axios/lib/cancel/CancelToken.js ***!
  \******************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _CanceledError_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./CanceledError.js */ "./node_modules/axios/lib/cancel/CanceledError.js");




/**
 * A `CancelToken` is an object that can be used to request cancellation of an operation.
 *
 * @param {Function} executor The executor function.
 *
 * @returns {CancelToken}
 */
class CancelToken {
  constructor(executor) {
    if (typeof executor !== 'function') {
      throw new TypeError('executor must be a function.');
    }

    let resolvePromise;

    this.promise = new Promise(function promiseExecutor(resolve) {
      resolvePromise = resolve;
    });

    const token = this;

    // eslint-disable-next-line func-names
    this.promise.then(cancel => {
      if (!token._listeners) return;

      let i = token._listeners.length;

      while (i-- > 0) {
        token._listeners[i](cancel);
      }
      token._listeners = null;
    });

    // eslint-disable-next-line func-names
    this.promise.then = onfulfilled => {
      let _resolve;
      // eslint-disable-next-line func-names
      const promise = new Promise(resolve => {
        token.subscribe(resolve);
        _resolve = resolve;
      }).then(onfulfilled);

      promise.cancel = function reject() {
        token.unsubscribe(_resolve);
      };

      return promise;
    };

    executor(function cancel(message, config, request) {
      if (token.reason) {
        // Cancellation has already been requested
        return;
      }

      token.reason = new _CanceledError_js__WEBPACK_IMPORTED_MODULE_0__["default"](message, config, request);
      resolvePromise(token.reason);
    });
  }

  /**
   * Throws a `CanceledError` if cancellation has been requested.
   */
  throwIfRequested() {
    if (this.reason) {
      throw this.reason;
    }
  }

  /**
   * Subscribe to the cancel signal
   */

  subscribe(listener) {
    if (this.reason) {
      listener(this.reason);
      return;
    }

    if (this._listeners) {
      this._listeners.push(listener);
    } else {
      this._listeners = [listener];
    }
  }

  /**
   * Unsubscribe from the cancel signal
   */

  unsubscribe(listener) {
    if (!this._listeners) {
      return;
    }
    const index = this._listeners.indexOf(listener);
    if (index !== -1) {
      this._listeners.splice(index, 1);
    }
  }

  toAbortSignal() {
    const controller = new AbortController();

    const abort = (err) => {
      controller.abort(err);
    };

    this.subscribe(abort);

    controller.signal.unsubscribe = () => this.unsubscribe(abort);

    return controller.signal;
  }

  /**
   * Returns an object that contains a new `CancelToken` and a function that, when called,
   * cancels the `CancelToken`.
   */
  static source() {
    let cancel;
    const token = new CancelToken(function executor(c) {
      cancel = c;
    });
    return {
      token,
      cancel
    };
  }
}

/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (CancelToken);


/***/ }),

/***/ "./node_modules/axios/lib/cancel/CanceledError.js":
/*!********************************************************!*\
  !*** ./node_modules/axios/lib/cancel/CanceledError.js ***!
  \********************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _core_AxiosError_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../core/AxiosError.js */ "./node_modules/axios/lib/core/AxiosError.js");
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../utils.js */ "./node_modules/axios/lib/utils.js");





/**
 * A `CanceledError` is an object that is thrown when an operation is canceled.
 *
 * @param {string=} message The message.
 * @param {Object=} config The config.
 * @param {Object=} request The request.
 *
 * @returns {CanceledError} The created error.
 */
function CanceledError(message, config, request) {
  // eslint-disable-next-line no-eq-null,eqeqeq
  _core_AxiosError_js__WEBPACK_IMPORTED_MODULE_0__["default"].call(this, message == null ? 'canceled' : message, _core_AxiosError_js__WEBPACK_IMPORTED_MODULE_0__["default"].ERR_CANCELED, config, request);
  this.name = 'CanceledError';
}

_utils_js__WEBPACK_IMPORTED_MODULE_1__["default"].inherits(CanceledError, _core_AxiosError_js__WEBPACK_IMPORTED_MODULE_0__["default"], {
  __CANCEL__: true
});

/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (CanceledError);


/***/ }),

/***/ "./node_modules/axios/lib/cancel/isCancel.js":
/*!***************************************************!*\
  !*** ./node_modules/axios/lib/cancel/isCancel.js ***!
  \***************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ isCancel)
/* harmony export */ });


function isCancel(value) {
  return !!(value && value.__CANCEL__);
}


/***/ }),

/***/ "./node_modules/axios/lib/core/Axios.js":
/*!**********************************************!*\
  !*** ./node_modules/axios/lib/core/Axios.js ***!
  \**********************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./../utils.js */ "./node_modules/axios/lib/utils.js");
/* harmony import */ var _helpers_buildURL_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../helpers/buildURL.js */ "./node_modules/axios/lib/helpers/buildURL.js");
/* harmony import */ var _InterceptorManager_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./InterceptorManager.js */ "./node_modules/axios/lib/core/InterceptorManager.js");
/* harmony import */ var _dispatchRequest_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./dispatchRequest.js */ "./node_modules/axios/lib/core/dispatchRequest.js");
/* harmony import */ var _mergeConfig_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./mergeConfig.js */ "./node_modules/axios/lib/core/mergeConfig.js");
/* harmony import */ var _buildFullPath_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./buildFullPath.js */ "./node_modules/axios/lib/core/buildFullPath.js");
/* harmony import */ var _helpers_validator_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../helpers/validator.js */ "./node_modules/axios/lib/helpers/validator.js");
/* harmony import */ var _AxiosHeaders_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./AxiosHeaders.js */ "./node_modules/axios/lib/core/AxiosHeaders.js");











const validators = _helpers_validator_js__WEBPACK_IMPORTED_MODULE_6__["default"].validators;

/**
 * Create a new instance of Axios
 *
 * @param {Object} instanceConfig The default config for the instance
 *
 * @return {Axios} A new instance of Axios
 */
class Axios {
  constructor(instanceConfig) {
    this.defaults = instanceConfig || {};
    this.interceptors = {
      request: new _InterceptorManager_js__WEBPACK_IMPORTED_MODULE_2__["default"](),
      response: new _InterceptorManager_js__WEBPACK_IMPORTED_MODULE_2__["default"]()
    };
  }

  /**
   * Dispatch a request
   *
   * @param {String|Object} configOrUrl The config specific for this request (merged with this.defaults)
   * @param {?Object} config
   *
   * @returns {Promise} The Promise to be fulfilled
   */
  async request(configOrUrl, config) {
    try {
      return await this._request(configOrUrl, config);
    } catch (err) {
      if (err instanceof Error) {
        let dummy = {};

        Error.captureStackTrace ? Error.captureStackTrace(dummy) : (dummy = new Error());

        // slice off the Error: ... line
        const stack = dummy.stack ? dummy.stack.replace(/^.+\n/, '') : '';
        try {
          if (!err.stack) {
            err.stack = stack;
            // match without the 2 top stack lines
          } else if (stack && !String(err.stack).endsWith(stack.replace(/^.+\n.+\n/, ''))) {
            err.stack += '\n' + stack
          }
        } catch (e) {
          // ignore the case where "stack" is an un-writable property
        }
      }

      throw err;
    }
  }

  _request(configOrUrl, config) {
    /*eslint no-param-reassign:0*/
    // Allow for axios('example/url'[, config]) a la fetch API
    if (typeof configOrUrl === 'string') {
      config = config || {};
      config.url = configOrUrl;
    } else {
      config = configOrUrl || {};
    }

    config = (0,_mergeConfig_js__WEBPACK_IMPORTED_MODULE_4__["default"])(this.defaults, config);

    const {transitional, paramsSerializer, headers} = config;

    if (transitional !== undefined) {
      _helpers_validator_js__WEBPACK_IMPORTED_MODULE_6__["default"].assertOptions(transitional, {
        silentJSONParsing: validators.transitional(validators.boolean),
        forcedJSONParsing: validators.transitional(validators.boolean),
        clarifyTimeoutError: validators.transitional(validators.boolean)
      }, false);
    }

    if (paramsSerializer != null) {
      if (_utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].isFunction(paramsSerializer)) {
        config.paramsSerializer = {
          serialize: paramsSerializer
        }
      } else {
        _helpers_validator_js__WEBPACK_IMPORTED_MODULE_6__["default"].assertOptions(paramsSerializer, {
          encode: validators.function,
          serialize: validators.function
        }, true);
      }
    }

    // Set config.allowAbsoluteUrls
    if (config.allowAbsoluteUrls !== undefined) {
      // do nothing
    } else if (this.defaults.allowAbsoluteUrls !== undefined) {
      config.allowAbsoluteUrls = this.defaults.allowAbsoluteUrls;
    } else {
      config.allowAbsoluteUrls = true;
    }

    _helpers_validator_js__WEBPACK_IMPORTED_MODULE_6__["default"].assertOptions(config, {
      baseUrl: validators.spelling('baseURL'),
      withXsrfToken: validators.spelling('withXSRFToken')
    }, true);

    // Set config.method
    config.method = (config.method || this.defaults.method || 'get').toLowerCase();

    // Flatten headers
    let contextHeaders = headers && _utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].merge(
      headers.common,
      headers[config.method]
    );

    headers && _utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].forEach(
      ['delete', 'get', 'head', 'post', 'put', 'patch', 'common'],
      (method) => {
        delete headers[method];
      }
    );

    config.headers = _AxiosHeaders_js__WEBPACK_IMPORTED_MODULE_7__["default"].concat(contextHeaders, headers);

    // filter out skipped interceptors
    const requestInterceptorChain = [];
    let synchronousRequestInterceptors = true;
    this.interceptors.request.forEach(function unshiftRequestInterceptors(interceptor) {
      if (typeof interceptor.runWhen === 'function' && interceptor.runWhen(config) === false) {
        return;
      }

      synchronousRequestInterceptors = synchronousRequestInterceptors && interceptor.synchronous;

      requestInterceptorChain.unshift(interceptor.fulfilled, interceptor.rejected);
    });

    const responseInterceptorChain = [];
    this.interceptors.response.forEach(function pushResponseInterceptors(interceptor) {
      responseInterceptorChain.push(interceptor.fulfilled, interceptor.rejected);
    });

    let promise;
    let i = 0;
    let len;

    if (!synchronousRequestInterceptors) {
      const chain = [_dispatchRequest_js__WEBPACK_IMPORTED_MODULE_3__["default"].bind(this), undefined];
      chain.unshift(...requestInterceptorChain);
      chain.push(...responseInterceptorChain);
      len = chain.length;

      promise = Promise.resolve(config);

      while (i < len) {
        promise = promise.then(chain[i++], chain[i++]);
      }

      return promise;
    }

    len = requestInterceptorChain.length;

    let newConfig = config;

    while (i < len) {
      const onFulfilled = requestInterceptorChain[i++];
      const onRejected = requestInterceptorChain[i++];
      try {
        newConfig = onFulfilled(newConfig);
      } catch (error) {
        onRejected.call(this, error);
        break;
      }
    }

    try {
      promise = _dispatchRequest_js__WEBPACK_IMPORTED_MODULE_3__["default"].call(this, newConfig);
    } catch (error) {
      return Promise.reject(error);
    }

    i = 0;
    len = responseInterceptorChain.length;

    while (i < len) {
      promise = promise.then(responseInterceptorChain[i++], responseInterceptorChain[i++]);
    }

    return promise;
  }

  getUri(config) {
    config = (0,_mergeConfig_js__WEBPACK_IMPORTED_MODULE_4__["default"])(this.defaults, config);
    const fullPath = (0,_buildFullPath_js__WEBPACK_IMPORTED_MODULE_5__["default"])(config.baseURL, config.url, config.allowAbsoluteUrls);
    return (0,_helpers_buildURL_js__WEBPACK_IMPORTED_MODULE_1__["default"])(fullPath, config.params, config.paramsSerializer);
  }
}

// Provide aliases for supported request methods
_utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].forEach(['delete', 'get', 'head', 'options'], function forEachMethodNoData(method) {
  /*eslint func-names:0*/
  Axios.prototype[method] = function(url, config) {
    return this.request((0,_mergeConfig_js__WEBPACK_IMPORTED_MODULE_4__["default"])(config || {}, {
      method,
      url,
      data: (config || {}).data
    }));
  };
});

_utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].forEach(['post', 'put', 'patch'], function forEachMethodWithData(method) {
  /*eslint func-names:0*/

  function generateHTTPMethod(isForm) {
    return function httpMethod(url, data, config) {
      return this.request((0,_mergeConfig_js__WEBPACK_IMPORTED_MODULE_4__["default"])(config || {}, {
        method,
        headers: isForm ? {
          'Content-Type': 'multipart/form-data'
        } : {},
        url,
        data
      }));
    };
  }

  Axios.prototype[method] = generateHTTPMethod();

  Axios.prototype[method + 'Form'] = generateHTTPMethod(true);
});

/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Axios);


/***/ }),

/***/ "./node_modules/axios/lib/core/AxiosError.js":
/*!***************************************************!*\
  !*** ./node_modules/axios/lib/core/AxiosError.js ***!
  \***************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../utils.js */ "./node_modules/axios/lib/utils.js");




/**
 * Create an Error with the specified message, config, error code, request and response.
 *
 * @param {string} message The error message.
 * @param {string} [code] The error code (for example, 'ECONNABORTED').
 * @param {Object} [config] The config.
 * @param {Object} [request] The request.
 * @param {Object} [response] The response.
 *
 * @returns {Error} The created error.
 */
function AxiosError(message, code, config, request, response) {
  Error.call(this);

  if (Error.captureStackTrace) {
    Error.captureStackTrace(this, this.constructor);
  } else {
    this.stack = (new Error()).stack;
  }

  this.message = message;
  this.name = 'AxiosError';
  code && (this.code = code);
  config && (this.config = config);
  request && (this.request = request);
  if (response) {
    this.response = response;
    this.status = response.status ? response.status : null;
  }
}

_utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].inherits(AxiosError, Error, {
  toJSON: function toJSON() {
    return {
      // Standard
      message: this.message,
      name: this.name,
      // Microsoft
      description: this.description,
      number: this.number,
      // Mozilla
      fileName: this.fileName,
      lineNumber: this.lineNumber,
      columnNumber: this.columnNumber,
      stack: this.stack,
      // Axios
      config: _utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].toJSONObject(this.config),
      code: this.code,
      status: this.status
    };
  }
});

const prototype = AxiosError.prototype;
const descriptors = {};

[
  'ERR_BAD_OPTION_VALUE',
  'ERR_BAD_OPTION',
  'ECONNABORTED',
  'ETIMEDOUT',
  'ERR_NETWORK',
  'ERR_FR_TOO_MANY_REDIRECTS',
  'ERR_DEPRECATED',
  'ERR_BAD_RESPONSE',
  'ERR_BAD_REQUEST',
  'ERR_CANCELED',
  'ERR_NOT_SUPPORT',
  'ERR_INVALID_URL'
// eslint-disable-next-line func-names
].forEach(code => {
  descriptors[code] = {value: code};
});

Object.defineProperties(AxiosError, descriptors);
Object.defineProperty(prototype, 'isAxiosError', {value: true});

// eslint-disable-next-line func-names
AxiosError.from = (error, code, config, request, response, customProps) => {
  const axiosError = Object.create(prototype);

  _utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].toFlatObject(error, axiosError, function filter(obj) {
    return obj !== Error.prototype;
  }, prop => {
    return prop !== 'isAxiosError';
  });

  const msg = error && error.message ? error.message : 'Error';

  // Prefer explicit code; otherwise copy the low-level error's code (e.g. ECONNREFUSED)
  const errCode = code == null && error ? error.code : code;
  AxiosError.call(axiosError, msg, errCode, config, request, response);

  // Chain the original error on the standard field; non-enumerable to avoid JSON noise
  if (error && axiosError.cause == null) {
    Object.defineProperty(axiosError, 'cause', { value: error, configurable: true });
  }

  axiosError.name = (error && error.name) || 'Error';

  customProps && Object.assign(axiosError, customProps);

  return axiosError;
};

/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (AxiosError);


/***/ }),

/***/ "./node_modules/axios/lib/core/AxiosHeaders.js":
/*!*****************************************************!*\
  !*** ./node_modules/axios/lib/core/AxiosHeaders.js ***!
  \*****************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../utils.js */ "./node_modules/axios/lib/utils.js");
/* harmony import */ var _helpers_parseHeaders_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../helpers/parseHeaders.js */ "./node_modules/axios/lib/helpers/parseHeaders.js");





const $internals = Symbol('internals');

function normalizeHeader(header) {
  return header && String(header).trim().toLowerCase();
}

function normalizeValue(value) {
  if (value === false || value == null) {
    return value;
  }

  return _utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].isArray(value) ? value.map(normalizeValue) : String(value);
}

function parseTokens(str) {
  const tokens = Object.create(null);
  const tokensRE = /([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;
  let match;

  while ((match = tokensRE.exec(str))) {
    tokens[match[1]] = match[2];
  }

  return tokens;
}

const isValidHeaderName = (str) => /^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(str.trim());

function matchHeaderValue(context, value, header, filter, isHeaderNameFilter) {
  if (_utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].isFunction(filter)) {
    return filter.call(this, value, header);
  }

  if (isHeaderNameFilter) {
    value = header;
  }

  if (!_utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].isString(value)) return;

  if (_utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].isString(filter)) {
    return value.indexOf(filter) !== -1;
  }

  if (_utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].isRegExp(filter)) {
    return filter.test(value);
  }
}

function formatHeader(header) {
  return header.trim()
    .toLowerCase().replace(/([a-z\d])(\w*)/g, (w, char, str) => {
      return char.toUpperCase() + str;
    });
}

function buildAccessors(obj, header) {
  const accessorName = _utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].toCamelCase(' ' + header);

  ['get', 'set', 'has'].forEach(methodName => {
    Object.defineProperty(obj, methodName + accessorName, {
      value: function(arg1, arg2, arg3) {
        return this[methodName].call(this, header, arg1, arg2, arg3);
      },
      configurable: true
    });
  });
}

class AxiosHeaders {
  constructor(headers) {
    headers && this.set(headers);
  }

  set(header, valueOrRewrite, rewrite) {
    const self = this;

    function setHeader(_value, _header, _rewrite) {
      const lHeader = normalizeHeader(_header);

      if (!lHeader) {
        throw new Error('header name must be a non-empty string');
      }

      const key = _utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].findKey(self, lHeader);

      if(!key || self[key] === undefined || _rewrite === true || (_rewrite === undefined && self[key] !== false)) {
        self[key || _header] = normalizeValue(_value);
      }
    }

    const setHeaders = (headers, _rewrite) =>
      _utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].forEach(headers, (_value, _header) => setHeader(_value, _header, _rewrite));

    if (_utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].isPlainObject(header) || header instanceof this.constructor) {
      setHeaders(header, valueOrRewrite)
    } else if(_utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].isString(header) && (header = header.trim()) && !isValidHeaderName(header)) {
      setHeaders((0,_helpers_parseHeaders_js__WEBPACK_IMPORTED_MODULE_1__["default"])(header), valueOrRewrite);
    } else if (_utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].isObject(header) && _utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].isIterable(header)) {
      let obj = {}, dest, key;
      for (const entry of header) {
        if (!_utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].isArray(entry)) {
          throw TypeError('Object iterator must return a key-value pair');
        }

        obj[key = entry[0]] = (dest = obj[key]) ?
          (_utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].isArray(dest) ? [...dest, entry[1]] : [dest, entry[1]]) : entry[1];
      }

      setHeaders(obj, valueOrRewrite)
    } else {
      header != null && setHeader(valueOrRewrite, header, rewrite);
    }

    return this;
  }

  get(header, parser) {
    header = normalizeHeader(header);

    if (header) {
      const key = _utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].findKey(this, header);

      if (key) {
        const value = this[key];

        if (!parser) {
          return value;
        }

        if (parser === true) {
          return parseTokens(value);
        }

        if (_utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].isFunction(parser)) {
          return parser.call(this, value, key);
        }

        if (_utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].isRegExp(parser)) {
          return parser.exec(value);
        }

        throw new TypeError('parser must be boolean|regexp|function');
      }
    }
  }

  has(header, matcher) {
    header = normalizeHeader(header);

    if (header) {
      const key = _utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].findKey(this, header);

      return !!(key && this[key] !== undefined && (!matcher || matchHeaderValue(this, this[key], key, matcher)));
    }

    return false;
  }

  delete(header, matcher) {
    const self = this;
    let deleted = false;

    function deleteHeader(_header) {
      _header = normalizeHeader(_header);

      if (_header) {
        const key = _utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].findKey(self, _header);

        if (key && (!matcher || matchHeaderValue(self, self[key], key, matcher))) {
          delete self[key];

          deleted = true;
        }
      }
    }

    if (_utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].isArray(header)) {
      header.forEach(deleteHeader);
    } else {
      deleteHeader(header);
    }

    return deleted;
  }

  clear(matcher) {
    const keys = Object.keys(this);
    let i = keys.length;
    let deleted = false;

    while (i--) {
      const key = keys[i];
      if(!matcher || matchHeaderValue(this, this[key], key, matcher, true)) {
        delete this[key];
        deleted = true;
      }
    }

    return deleted;
  }

  normalize(format) {
    const self = this;
    const headers = {};

    _utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].forEach(this, (value, header) => {
      const key = _utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].findKey(headers, header);

      if (key) {
        self[key] = normalizeValue(value);
        delete self[header];
        return;
      }

      const normalized = format ? formatHeader(header) : String(header).trim();

      if (normalized !== header) {
        delete self[header];
      }

      self[normalized] = normalizeValue(value);

      headers[normalized] = true;
    });

    return this;
  }

  concat(...targets) {
    return this.constructor.concat(this, ...targets);
  }

  toJSON(asStrings) {
    const obj = Object.create(null);

    _utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].forEach(this, (value, header) => {
      value != null && value !== false && (obj[header] = asStrings && _utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].isArray(value) ? value.join(', ') : value);
    });

    return obj;
  }

  [Symbol.iterator]() {
    return Object.entries(this.toJSON())[Symbol.iterator]();
  }

  toString() {
    return Object.entries(this.toJSON()).map(([header, value]) => header + ': ' + value).join('\n');
  }

  getSetCookie() {
    return this.get("set-cookie") || [];
  }

  get [Symbol.toStringTag]() {
    return 'AxiosHeaders';
  }

  static from(thing) {
    return thing instanceof this ? thing : new this(thing);
  }

  static concat(first, ...targets) {
    const computed = new this(first);

    targets.forEach((target) => computed.set(target));

    return computed;
  }

  static accessor(header) {
    const internals = this[$internals] = (this[$internals] = {
      accessors: {}
    });

    const accessors = internals.accessors;
    const prototype = this.prototype;

    function defineAccessor(_header) {
      const lHeader = normalizeHeader(_header);

      if (!accessors[lHeader]) {
        buildAccessors(prototype, _header);
        accessors[lHeader] = true;
      }
    }

    _utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].isArray(header) ? header.forEach(defineAccessor) : defineAccessor(header);

    return this;
  }
}

AxiosHeaders.accessor(['Content-Type', 'Content-Length', 'Accept', 'Accept-Encoding', 'User-Agent', 'Authorization']);

// reserved names hotfix
_utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].reduceDescriptors(AxiosHeaders.prototype, ({value}, key) => {
  let mapped = key[0].toUpperCase() + key.slice(1); // map `set` => `Set`
  return {
    get: () => value,
    set(headerValue) {
      this[mapped] = headerValue;
    }
  }
});

_utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].freezeMethods(AxiosHeaders);

/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (AxiosHeaders);


/***/ }),

/***/ "./node_modules/axios/lib/core/InterceptorManager.js":
/*!***********************************************************!*\
  !*** ./node_modules/axios/lib/core/InterceptorManager.js ***!
  \***********************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./../utils.js */ "./node_modules/axios/lib/utils.js");




class InterceptorManager {
  constructor() {
    this.handlers = [];
  }

  /**
   * Add a new interceptor to the stack
   *
   * @param {Function} fulfilled The function to handle `then` for a `Promise`
   * @param {Function} rejected The function to handle `reject` for a `Promise`
   *
   * @return {Number} An ID used to remove interceptor later
   */
  use(fulfilled, rejected, options) {
    this.handlers.push({
      fulfilled,
      rejected,
      synchronous: options ? options.synchronous : false,
      runWhen: options ? options.runWhen : null
    });
    return this.handlers.length - 1;
  }

  /**
   * Remove an interceptor from the stack
   *
   * @param {Number} id The ID that was returned by `use`
   *
   * @returns {void}
   */
  eject(id) {
    if (this.handlers[id]) {
      this.handlers[id] = null;
    }
  }

  /**
   * Clear all interceptors from the stack
   *
   * @returns {void}
   */
  clear() {
    if (this.handlers) {
      this.handlers = [];
    }
  }

  /**
   * Iterate over all the registered interceptors
   *
   * This method is particularly useful for skipping over any
   * interceptors that may have become `null` calling `eject`.
   *
   * @param {Function} fn The function to call for each interceptor
   *
   * @returns {void}
   */
  forEach(fn) {
    _utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].forEach(this.handlers, function forEachHandler(h) {
      if (h !== null) {
        fn(h);
      }
    });
  }
}

/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (InterceptorManager);


/***/ }),

/***/ "./node_modules/axios/lib/core/buildFullPath.js":
/*!******************************************************!*\
  !*** ./node_modules/axios/lib/core/buildFullPath.js ***!
  \******************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ buildFullPath)
/* harmony export */ });
/* harmony import */ var _helpers_isAbsoluteURL_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../helpers/isAbsoluteURL.js */ "./node_modules/axios/lib/helpers/isAbsoluteURL.js");
/* harmony import */ var _helpers_combineURLs_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../helpers/combineURLs.js */ "./node_modules/axios/lib/helpers/combineURLs.js");





/**
 * Creates a new URL by combining the baseURL with the requestedURL,
 * only when the requestedURL is not already an absolute URL.
 * If the requestURL is absolute, this function returns the requestedURL untouched.
 *
 * @param {string} baseURL The base URL
 * @param {string} requestedURL Absolute or relative URL to combine
 *
 * @returns {string} The combined full path
 */
function buildFullPath(baseURL, requestedURL, allowAbsoluteUrls) {
  let isRelativeUrl = !(0,_helpers_isAbsoluteURL_js__WEBPACK_IMPORTED_MODULE_0__["default"])(requestedURL);
  if (baseURL && (isRelativeUrl || allowAbsoluteUrls == false)) {
    return (0,_helpers_combineURLs_js__WEBPACK_IMPORTED_MODULE_1__["default"])(baseURL, requestedURL);
  }
  return requestedURL;
}


/***/ }),

/***/ "./node_modules/axios/lib/core/dispatchRequest.js":
/*!********************************************************!*\
  !*** ./node_modules/axios/lib/core/dispatchRequest.js ***!
  \********************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ dispatchRequest)
/* harmony export */ });
/* harmony import */ var _transformData_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./transformData.js */ "./node_modules/axios/lib/core/transformData.js");
/* harmony import */ var _cancel_isCancel_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../cancel/isCancel.js */ "./node_modules/axios/lib/cancel/isCancel.js");
/* harmony import */ var _defaults_index_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../defaults/index.js */ "./node_modules/axios/lib/defaults/index.js");
/* harmony import */ var _cancel_CanceledError_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../cancel/CanceledError.js */ "./node_modules/axios/lib/cancel/CanceledError.js");
/* harmony import */ var _core_AxiosHeaders_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../core/AxiosHeaders.js */ "./node_modules/axios/lib/core/AxiosHeaders.js");
/* harmony import */ var _adapters_adapters_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../adapters/adapters.js */ "./node_modules/axios/lib/adapters/adapters.js");









/**
 * Throws a `CanceledError` if cancellation has been requested.
 *
 * @param {Object} config The config that is to be used for the request
 *
 * @returns {void}
 */
function throwIfCancellationRequested(config) {
  if (config.cancelToken) {
    config.cancelToken.throwIfRequested();
  }

  if (config.signal && config.signal.aborted) {
    throw new _cancel_CanceledError_js__WEBPACK_IMPORTED_MODULE_3__["default"](null, config);
  }
}

/**
 * Dispatch a request to the server using the configured adapter.
 *
 * @param {object} config The config that is to be used for the request
 *
 * @returns {Promise} The Promise to be fulfilled
 */
function dispatchRequest(config) {
  throwIfCancellationRequested(config);

  config.headers = _core_AxiosHeaders_js__WEBPACK_IMPORTED_MODULE_4__["default"].from(config.headers);

  // Transform request data
  config.data = _transformData_js__WEBPACK_IMPORTED_MODULE_0__["default"].call(
    config,
    config.transformRequest
  );

  if (['post', 'put', 'patch'].indexOf(config.method) !== -1) {
    config.headers.setContentType('application/x-www-form-urlencoded', false);
  }

  const adapter = _adapters_adapters_js__WEBPACK_IMPORTED_MODULE_5__["default"].getAdapter(config.adapter || _defaults_index_js__WEBPACK_IMPORTED_MODULE_2__["default"].adapter, config);

  return adapter(config).then(function onAdapterResolution(response) {
    throwIfCancellationRequested(config);

    // Transform response data
    response.data = _transformData_js__WEBPACK_IMPORTED_MODULE_0__["default"].call(
      config,
      config.transformResponse,
      response
    );

    response.headers = _core_AxiosHeaders_js__WEBPACK_IMPORTED_MODULE_4__["default"].from(response.headers);

    return response;
  }, function onAdapterRejection(reason) {
    if (!(0,_cancel_isCancel_js__WEBPACK_IMPORTED_MODULE_1__["default"])(reason)) {
      throwIfCancellationRequested(config);

      // Transform response data
      if (reason && reason.response) {
        reason.response.data = _transformData_js__WEBPACK_IMPORTED_MODULE_0__["default"].call(
          config,
          config.transformResponse,
          reason.response
        );
        reason.response.headers = _core_AxiosHeaders_js__WEBPACK_IMPORTED_MODULE_4__["default"].from(reason.response.headers);
      }
    }

    return Promise.reject(reason);
  });
}


/***/ }),

/***/ "./node_modules/axios/lib/core/mergeConfig.js":
/*!****************************************************!*\
  !*** ./node_modules/axios/lib/core/mergeConfig.js ***!
  \****************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ mergeConfig)
/* harmony export */ });
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../utils.js */ "./node_modules/axios/lib/utils.js");
/* harmony import */ var _AxiosHeaders_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./AxiosHeaders.js */ "./node_modules/axios/lib/core/AxiosHeaders.js");





const headersToObject = (thing) => thing instanceof _AxiosHeaders_js__WEBPACK_IMPORTED_MODULE_1__["default"] ? { ...thing } : thing;

/**
 * Config-specific merge-function which creates a new config-object
 * by merging two configuration objects together.
 *
 * @param {Object} config1
 * @param {Object} config2
 *
 * @returns {Object} New object resulting from merging config2 to config1
 */
function mergeConfig(config1, config2) {
  // eslint-disable-next-line no-param-reassign
  config2 = config2 || {};
  const config = {};

  function getMergedValue(target, source, prop, caseless) {
    if (_utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].isPlainObject(target) && _utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].isPlainObject(source)) {
      return _utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].merge.call({caseless}, target, source);
    } else if (_utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].isPlainObject(source)) {
      return _utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].merge({}, source);
    } else if (_utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].isArray(source)) {
      return source.slice();
    }
    return source;
  }

  // eslint-disable-next-line consistent-return
  function mergeDeepProperties(a, b, prop, caseless) {
    if (!_utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].isUndefined(b)) {
      return getMergedValue(a, b, prop, caseless);
    } else if (!_utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].isUndefined(a)) {
      return getMergedValue(undefined, a, prop, caseless);
    }
  }

  // eslint-disable-next-line consistent-return
  function valueFromConfig2(a, b) {
    if (!_utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].isUndefined(b)) {
      return getMergedValue(undefined, b);
    }
  }

  // eslint-disable-next-line consistent-return
  function defaultToConfig2(a, b) {
    if (!_utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].isUndefined(b)) {
      return getMergedValue(undefined, b);
    } else if (!_utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].isUndefined(a)) {
      return getMergedValue(undefined, a);
    }
  }

  // eslint-disable-next-line consistent-return
  function mergeDirectKeys(a, b, prop) {
    if (prop in config2) {
      return getMergedValue(a, b);
    } else if (prop in config1) {
      return getMergedValue(undefined, a);
    }
  }

  const mergeMap = {
    url: valueFromConfig2,
    method: valueFromConfig2,
    data: valueFromConfig2,
    baseURL: defaultToConfig2,
    transformRequest: defaultToConfig2,
    transformResponse: defaultToConfig2,
    paramsSerializer: defaultToConfig2,
    timeout: defaultToConfig2,
    timeoutMessage: defaultToConfig2,
    withCredentials: defaultToConfig2,
    withXSRFToken: defaultToConfig2,
    adapter: defaultToConfig2,
    responseType: defaultToConfig2,
    xsrfCookieName: defaultToConfig2,
    xsrfHeaderName: defaultToConfig2,
    onUploadProgress: defaultToConfig2,
    onDownloadProgress: defaultToConfig2,
    decompress: defaultToConfig2,
    maxContentLength: defaultToConfig2,
    maxBodyLength: defaultToConfig2,
    beforeRedirect: defaultToConfig2,
    transport: defaultToConfig2,
    httpAgent: defaultToConfig2,
    httpsAgent: defaultToConfig2,
    cancelToken: defaultToConfig2,
    socketPath: defaultToConfig2,
    responseEncoding: defaultToConfig2,
    validateStatus: mergeDirectKeys,
    headers: (a, b, prop) => mergeDeepProperties(headersToObject(a), headersToObject(b), prop, true)
  };

  _utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].forEach(Object.keys({...config1, ...config2}), function computeConfigValue(prop) {
    const merge = mergeMap[prop] || mergeDeepProperties;
    const configValue = merge(config1[prop], config2[prop], prop);
    (_utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].isUndefined(configValue) && merge !== mergeDirectKeys) || (config[prop] = configValue);
  });

  return config;
}


/***/ }),

/***/ "./node_modules/axios/lib/core/settle.js":
/*!***********************************************!*\
  !*** ./node_modules/axios/lib/core/settle.js ***!
  \***********************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ settle)
/* harmony export */ });
/* harmony import */ var _AxiosError_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./AxiosError.js */ "./node_modules/axios/lib/core/AxiosError.js");




/**
 * Resolve or reject a Promise based on response status.
 *
 * @param {Function} resolve A function that resolves the promise.
 * @param {Function} reject A function that rejects the promise.
 * @param {object} response The response.
 *
 * @returns {object} The response.
 */
function settle(resolve, reject, response) {
  const validateStatus = response.config.validateStatus;
  if (!response.status || !validateStatus || validateStatus(response.status)) {
    resolve(response);
  } else {
    reject(new _AxiosError_js__WEBPACK_IMPORTED_MODULE_0__["default"](
      'Request failed with status code ' + response.status,
      [_AxiosError_js__WEBPACK_IMPORTED_MODULE_0__["default"].ERR_BAD_REQUEST, _AxiosError_js__WEBPACK_IMPORTED_MODULE_0__["default"].ERR_BAD_RESPONSE][Math.floor(response.status / 100) - 4],
      response.config,
      response.request,
      response
    ));
  }
}


/***/ }),

/***/ "./node_modules/axios/lib/core/transformData.js":
/*!******************************************************!*\
  !*** ./node_modules/axios/lib/core/transformData.js ***!
  \******************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ transformData)
/* harmony export */ });
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./../utils.js */ "./node_modules/axios/lib/utils.js");
/* harmony import */ var _defaults_index_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../defaults/index.js */ "./node_modules/axios/lib/defaults/index.js");
/* harmony import */ var _core_AxiosHeaders_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../core/AxiosHeaders.js */ "./node_modules/axios/lib/core/AxiosHeaders.js");






/**
 * Transform the data for a request or a response
 *
 * @param {Array|Function} fns A single function or Array of functions
 * @param {?Object} response The response object
 *
 * @returns {*} The resulting transformed data
 */
function transformData(fns, response) {
  const config = this || _defaults_index_js__WEBPACK_IMPORTED_MODULE_1__["default"];
  const context = response || config;
  const headers = _core_AxiosHeaders_js__WEBPACK_IMPORTED_MODULE_2__["default"].from(context.headers);
  let data = context.data;

  _utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].forEach(fns, function transform(fn) {
    data = fn.call(config, data, headers.normalize(), response ? response.status : undefined);
  });

  headers.normalize();

  return data;
}


/***/ }),

/***/ "./node_modules/axios/lib/defaults/index.js":
/*!**************************************************!*\
  !*** ./node_modules/axios/lib/defaults/index.js ***!
  \**************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../utils.js */ "./node_modules/axios/lib/utils.js");
/* harmony import */ var _core_AxiosError_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../core/AxiosError.js */ "./node_modules/axios/lib/core/AxiosError.js");
/* harmony import */ var _transitional_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./transitional.js */ "./node_modules/axios/lib/defaults/transitional.js");
/* harmony import */ var _helpers_toFormData_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../helpers/toFormData.js */ "./node_modules/axios/lib/helpers/toFormData.js");
/* harmony import */ var _helpers_toURLEncodedForm_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../helpers/toURLEncodedForm.js */ "./node_modules/axios/lib/helpers/toURLEncodedForm.js");
/* harmony import */ var _platform_index_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../platform/index.js */ "./node_modules/axios/lib/platform/index.js");
/* harmony import */ var _helpers_formDataToJSON_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../helpers/formDataToJSON.js */ "./node_modules/axios/lib/helpers/formDataToJSON.js");










/**
 * It takes a string, tries to parse it, and if it fails, it returns the stringified version
 * of the input
 *
 * @param {any} rawValue - The value to be stringified.
 * @param {Function} parser - A function that parses a string into a JavaScript object.
 * @param {Function} encoder - A function that takes a value and returns a string.
 *
 * @returns {string} A stringified version of the rawValue.
 */
function stringifySafely(rawValue, parser, encoder) {
  if (_utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].isString(rawValue)) {
    try {
      (parser || JSON.parse)(rawValue);
      return _utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].trim(rawValue);
    } catch (e) {
      if (e.name !== 'SyntaxError') {
        throw e;
      }
    }
  }

  return (encoder || JSON.stringify)(rawValue);
}

const defaults = {

  transitional: _transitional_js__WEBPACK_IMPORTED_MODULE_2__["default"],

  adapter: ['xhr', 'http', 'fetch'],

  transformRequest: [function transformRequest(data, headers) {
    const contentType = headers.getContentType() || '';
    const hasJSONContentType = contentType.indexOf('application/json') > -1;
    const isObjectPayload = _utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].isObject(data);

    if (isObjectPayload && _utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].isHTMLForm(data)) {
      data = new FormData(data);
    }

    const isFormData = _utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].isFormData(data);

    if (isFormData) {
      return hasJSONContentType ? JSON.stringify((0,_helpers_formDataToJSON_js__WEBPACK_IMPORTED_MODULE_6__["default"])(data)) : data;
    }

    if (_utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].isArrayBuffer(data) ||
      _utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].isBuffer(data) ||
      _utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].isStream(data) ||
      _utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].isFile(data) ||
      _utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].isBlob(data) ||
      _utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].isReadableStream(data)
    ) {
      return data;
    }
    if (_utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].isArrayBufferView(data)) {
      return data.buffer;
    }
    if (_utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].isURLSearchParams(data)) {
      headers.setContentType('application/x-www-form-urlencoded;charset=utf-8', false);
      return data.toString();
    }

    let isFileList;

    if (isObjectPayload) {
      if (contentType.indexOf('application/x-www-form-urlencoded') > -1) {
        return (0,_helpers_toURLEncodedForm_js__WEBPACK_IMPORTED_MODULE_4__["default"])(data, this.formSerializer).toString();
      }

      if ((isFileList = _utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].isFileList(data)) || contentType.indexOf('multipart/form-data') > -1) {
        const _FormData = this.env && this.env.FormData;

        return (0,_helpers_toFormData_js__WEBPACK_IMPORTED_MODULE_3__["default"])(
          isFileList ? {'files[]': data} : data,
          _FormData && new _FormData(),
          this.formSerializer
        );
      }
    }

    if (isObjectPayload || hasJSONContentType ) {
      headers.setContentType('application/json', false);
      return stringifySafely(data);
    }

    return data;
  }],

  transformResponse: [function transformResponse(data) {
    const transitional = this.transitional || defaults.transitional;
    const forcedJSONParsing = transitional && transitional.forcedJSONParsing;
    const JSONRequested = this.responseType === 'json';

    if (_utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].isResponse(data) || _utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].isReadableStream(data)) {
      return data;
    }

    if (data && _utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].isString(data) && ((forcedJSONParsing && !this.responseType) || JSONRequested)) {
      const silentJSONParsing = transitional && transitional.silentJSONParsing;
      const strictJSONParsing = !silentJSONParsing && JSONRequested;

      try {
        return JSON.parse(data, this.parseReviver);
      } catch (e) {
        if (strictJSONParsing) {
          if (e.name === 'SyntaxError') {
            throw _core_AxiosError_js__WEBPACK_IMPORTED_MODULE_1__["default"].from(e, _core_AxiosError_js__WEBPACK_IMPORTED_MODULE_1__["default"].ERR_BAD_RESPONSE, this, null, this.response);
          }
          throw e;
        }
      }
    }

    return data;
  }],

  /**
   * A timeout in milliseconds to abort a request. If set to 0 (default) a
   * timeout is not created.
   */
  timeout: 0,

  xsrfCookieName: 'XSRF-TOKEN',
  xsrfHeaderName: 'X-XSRF-TOKEN',

  maxContentLength: -1,
  maxBodyLength: -1,

  env: {
    FormData: _platform_index_js__WEBPACK_IMPORTED_MODULE_5__["default"].classes.FormData,
    Blob: _platform_index_js__WEBPACK_IMPORTED_MODULE_5__["default"].classes.Blob
  },

  validateStatus: function validateStatus(status) {
    return status >= 200 && status < 300;
  },

  headers: {
    common: {
      'Accept': 'application/json, text/plain, */*',
      'Content-Type': undefined
    }
  }
};

_utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].forEach(['delete', 'get', 'head', 'post', 'put', 'patch'], (method) => {
  defaults.headers[method] = {};
});

/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (defaults);


/***/ }),

/***/ "./node_modules/axios/lib/defaults/transitional.js":
/*!*********************************************************!*\
  !*** ./node_modules/axios/lib/defaults/transitional.js ***!
  \*********************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });


/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({
  silentJSONParsing: true,
  forcedJSONParsing: true,
  clarifyTimeoutError: false
});


/***/ }),

/***/ "./node_modules/axios/lib/env/data.js":
/*!********************************************!*\
  !*** ./node_modules/axios/lib/env/data.js ***!
  \********************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   VERSION: () => (/* binding */ VERSION)
/* harmony export */ });
const VERSION = "1.13.2";

/***/ }),

/***/ "./node_modules/axios/lib/helpers/AxiosURLSearchParams.js":
/*!****************************************************************!*\
  !*** ./node_modules/axios/lib/helpers/AxiosURLSearchParams.js ***!
  \****************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _toFormData_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./toFormData.js */ "./node_modules/axios/lib/helpers/toFormData.js");




/**
 * It encodes a string by replacing all characters that are not in the unreserved set with
 * their percent-encoded equivalents
 *
 * @param {string} str - The string to encode.
 *
 * @returns {string} The encoded string.
 */
function encode(str) {
  const charMap = {
    '!': '%21',
    "'": '%27',
    '(': '%28',
    ')': '%29',
    '~': '%7E',
    '%20': '+',
    '%00': '\x00'
  };
  return encodeURIComponent(str).replace(/[!'()~]|%20|%00/g, function replacer(match) {
    return charMap[match];
  });
}

/**
 * It takes a params object and converts it to a FormData object
 *
 * @param {Object<string, any>} params - The parameters to be converted to a FormData object.
 * @param {Object<string, any>} options - The options object passed to the Axios constructor.
 *
 * @returns {void}
 */
function AxiosURLSearchParams(params, options) {
  this._pairs = [];

  params && (0,_toFormData_js__WEBPACK_IMPORTED_MODULE_0__["default"])(params, this, options);
}

const prototype = AxiosURLSearchParams.prototype;

prototype.append = function append(name, value) {
  this._pairs.push([name, value]);
};

prototype.toString = function toString(encoder) {
  const _encode = encoder ? function(value) {
    return encoder.call(this, value, encode);
  } : encode;

  return this._pairs.map(function each(pair) {
    return _encode(pair[0]) + '=' + _encode(pair[1]);
  }, '').join('&');
};

/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (AxiosURLSearchParams);


/***/ }),

/***/ "./node_modules/axios/lib/helpers/HttpStatusCode.js":
/*!**********************************************************!*\
  !*** ./node_modules/axios/lib/helpers/HttpStatusCode.js ***!
  \**********************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
const HttpStatusCode = {
  Continue: 100,
  SwitchingProtocols: 101,
  Processing: 102,
  EarlyHints: 103,
  Ok: 200,
  Created: 201,
  Accepted: 202,
  NonAuthoritativeInformation: 203,
  NoContent: 204,
  ResetContent: 205,
  PartialContent: 206,
  MultiStatus: 207,
  AlreadyReported: 208,
  ImUsed: 226,
  MultipleChoices: 300,
  MovedPermanently: 301,
  Found: 302,
  SeeOther: 303,
  NotModified: 304,
  UseProxy: 305,
  Unused: 306,
  TemporaryRedirect: 307,
  PermanentRedirect: 308,
  BadRequest: 400,
  Unauthorized: 401,
  PaymentRequired: 402,
  Forbidden: 403,
  NotFound: 404,
  MethodNotAllowed: 405,
  NotAcceptable: 406,
  ProxyAuthenticationRequired: 407,
  RequestTimeout: 408,
  Conflict: 409,
  Gone: 410,
  LengthRequired: 411,
  PreconditionFailed: 412,
  PayloadTooLarge: 413,
  UriTooLong: 414,
  UnsupportedMediaType: 415,
  RangeNotSatisfiable: 416,
  ExpectationFailed: 417,
  ImATeapot: 418,
  MisdirectedRequest: 421,
  UnprocessableEntity: 422,
  Locked: 423,
  FailedDependency: 424,
  TooEarly: 425,
  UpgradeRequired: 426,
  PreconditionRequired: 428,
  TooManyRequests: 429,
  RequestHeaderFieldsTooLarge: 431,
  UnavailableForLegalReasons: 451,
  InternalServerError: 500,
  NotImplemented: 501,
  BadGateway: 502,
  ServiceUnavailable: 503,
  GatewayTimeout: 504,
  HttpVersionNotSupported: 505,
  VariantAlsoNegotiates: 506,
  InsufficientStorage: 507,
  LoopDetected: 508,
  NotExtended: 510,
  NetworkAuthenticationRequired: 511,
  WebServerIsDown: 521,
  ConnectionTimedOut: 522,
  OriginIsUnreachable: 523,
  TimeoutOccurred: 524,
  SslHandshakeFailed: 525,
  InvalidSslCertificate: 526,
};

Object.entries(HttpStatusCode).forEach(([key, value]) => {
  HttpStatusCode[value] = key;
});

/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (HttpStatusCode);


/***/ }),

/***/ "./node_modules/axios/lib/helpers/bind.js":
/*!************************************************!*\
  !*** ./node_modules/axios/lib/helpers/bind.js ***!
  \************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ bind)
/* harmony export */ });


/**
 * Create a bound version of a function with a specified `this` context
 *
 * @param {Function} fn - The function to bind
 * @param {*} thisArg - The value to be passed as the `this` parameter
 * @returns {Function} A new function that will call the original function with the specified `this` context
 */
function bind(fn, thisArg) {
  return function wrap() {
    return fn.apply(thisArg, arguments);
  };
}


/***/ }),

/***/ "./node_modules/axios/lib/helpers/buildURL.js":
/*!****************************************************!*\
  !*** ./node_modules/axios/lib/helpers/buildURL.js ***!
  \****************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ buildURL)
/* harmony export */ });
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../utils.js */ "./node_modules/axios/lib/utils.js");
/* harmony import */ var _helpers_AxiosURLSearchParams_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../helpers/AxiosURLSearchParams.js */ "./node_modules/axios/lib/helpers/AxiosURLSearchParams.js");





/**
 * It replaces all instances of the characters `:`, `$`, `,`, `+`, `[`, and `]` with their
 * URI encoded counterparts
 *
 * @param {string} val The value to be encoded.
 *
 * @returns {string} The encoded value.
 */
function encode(val) {
  return encodeURIComponent(val).
    replace(/%3A/gi, ':').
    replace(/%24/g, '$').
    replace(/%2C/gi, ',').
    replace(/%20/g, '+');
}

/**
 * Build a URL by appending params to the end
 *
 * @param {string} url The base of the url (e.g., http://www.google.com)
 * @param {object} [params] The params to be appended
 * @param {?(object|Function)} options
 *
 * @returns {string} The formatted url
 */
function buildURL(url, params, options) {
  /*eslint no-param-reassign:0*/
  if (!params) {
    return url;
  }
  
  const _encode = options && options.encode || encode;

  if (_utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].isFunction(options)) {
    options = {
      serialize: options
    };
  } 

  const serializeFn = options && options.serialize;

  let serializedParams;

  if (serializeFn) {
    serializedParams = serializeFn(params, options);
  } else {
    serializedParams = _utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].isURLSearchParams(params) ?
      params.toString() :
      new _helpers_AxiosURLSearchParams_js__WEBPACK_IMPORTED_MODULE_1__["default"](params, options).toString(_encode);
  }

  if (serializedParams) {
    const hashmarkIndex = url.indexOf("#");

    if (hashmarkIndex !== -1) {
      url = url.slice(0, hashmarkIndex);
    }
    url += (url.indexOf('?') === -1 ? '?' : '&') + serializedParams;
  }

  return url;
}


/***/ }),

/***/ "./node_modules/axios/lib/helpers/combineURLs.js":
/*!*******************************************************!*\
  !*** ./node_modules/axios/lib/helpers/combineURLs.js ***!
  \*******************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ combineURLs)
/* harmony export */ });


/**
 * Creates a new URL by combining the specified URLs
 *
 * @param {string} baseURL The base URL
 * @param {string} relativeURL The relative URL
 *
 * @returns {string} The combined URL
 */
function combineURLs(baseURL, relativeURL) {
  return relativeURL
    ? baseURL.replace(/\/?\/$/, '') + '/' + relativeURL.replace(/^\/+/, '')
    : baseURL;
}


/***/ }),

/***/ "./node_modules/axios/lib/helpers/composeSignals.js":
/*!**********************************************************!*\
  !*** ./node_modules/axios/lib/helpers/composeSignals.js ***!
  \**********************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _cancel_CanceledError_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../cancel/CanceledError.js */ "./node_modules/axios/lib/cancel/CanceledError.js");
/* harmony import */ var _core_AxiosError_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../core/AxiosError.js */ "./node_modules/axios/lib/core/AxiosError.js");
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../utils.js */ "./node_modules/axios/lib/utils.js");




const composeSignals = (signals, timeout) => {
  const {length} = (signals = signals ? signals.filter(Boolean) : []);

  if (timeout || length) {
    let controller = new AbortController();

    let aborted;

    const onabort = function (reason) {
      if (!aborted) {
        aborted = true;
        unsubscribe();
        const err = reason instanceof Error ? reason : this.reason;
        controller.abort(err instanceof _core_AxiosError_js__WEBPACK_IMPORTED_MODULE_1__["default"] ? err : new _cancel_CanceledError_js__WEBPACK_IMPORTED_MODULE_0__["default"](err instanceof Error ? err.message : err));
      }
    }

    let timer = timeout && setTimeout(() => {
      timer = null;
      onabort(new _core_AxiosError_js__WEBPACK_IMPORTED_MODULE_1__["default"](`timeout ${timeout} of ms exceeded`, _core_AxiosError_js__WEBPACK_IMPORTED_MODULE_1__["default"].ETIMEDOUT))
    }, timeout)

    const unsubscribe = () => {
      if (signals) {
        timer && clearTimeout(timer);
        timer = null;
        signals.forEach(signal => {
          signal.unsubscribe ? signal.unsubscribe(onabort) : signal.removeEventListener('abort', onabort);
        });
        signals = null;
      }
    }

    signals.forEach((signal) => signal.addEventListener('abort', onabort));

    const {signal} = controller;

    signal.unsubscribe = () => _utils_js__WEBPACK_IMPORTED_MODULE_2__["default"].asap(unsubscribe);

    return signal;
  }
}

/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (composeSignals);


/***/ }),

/***/ "./node_modules/axios/lib/helpers/cookies.js":
/*!***************************************************!*\
  !*** ./node_modules/axios/lib/helpers/cookies.js ***!
  \***************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./../utils.js */ "./node_modules/axios/lib/utils.js");
/* harmony import */ var _platform_index_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../platform/index.js */ "./node_modules/axios/lib/platform/index.js");



/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_platform_index_js__WEBPACK_IMPORTED_MODULE_1__["default"].hasStandardBrowserEnv ?

  // Standard browser envs support document.cookie
  {
    write(name, value, expires, path, domain, secure, sameSite) {
      if (typeof document === 'undefined') return;

      const cookie = [`${name}=${encodeURIComponent(value)}`];

      if (_utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].isNumber(expires)) {
        cookie.push(`expires=${new Date(expires).toUTCString()}`);
      }
      if (_utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].isString(path)) {
        cookie.push(`path=${path}`);
      }
      if (_utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].isString(domain)) {
        cookie.push(`domain=${domain}`);
      }
      if (secure === true) {
        cookie.push('secure');
      }
      if (_utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].isString(sameSite)) {
        cookie.push(`SameSite=${sameSite}`);
      }

      document.cookie = cookie.join('; ');
    },

    read(name) {
      if (typeof document === 'undefined') return null;
      const match = document.cookie.match(new RegExp('(?:^|; )' + name + '=([^;]*)'));
      return match ? decodeURIComponent(match[1]) : null;
    },

    remove(name) {
      this.write(name, '', Date.now() - 86400000, '/');
    }
  }

  :

  // Non-standard browser env (web workers, react-native) lack needed support.
  {
    write() {},
    read() {
      return null;
    },
    remove() {}
  });



/***/ }),

/***/ "./node_modules/axios/lib/helpers/formDataToJSON.js":
/*!**********************************************************!*\
  !*** ./node_modules/axios/lib/helpers/formDataToJSON.js ***!
  \**********************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../utils.js */ "./node_modules/axios/lib/utils.js");




/**
 * It takes a string like `foo[x][y][z]` and returns an array like `['foo', 'x', 'y', 'z']
 *
 * @param {string} name - The name of the property to get.
 *
 * @returns An array of strings.
 */
function parsePropPath(name) {
  // foo[x][y][z]
  // foo.x.y.z
  // foo-x-y-z
  // foo x y z
  return _utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].matchAll(/\w+|\[(\w*)]/g, name).map(match => {
    return match[0] === '[]' ? '' : match[1] || match[0];
  });
}

/**
 * Convert an array to an object.
 *
 * @param {Array<any>} arr - The array to convert to an object.
 *
 * @returns An object with the same keys and values as the array.
 */
function arrayToObject(arr) {
  const obj = {};
  const keys = Object.keys(arr);
  let i;
  const len = keys.length;
  let key;
  for (i = 0; i < len; i++) {
    key = keys[i];
    obj[key] = arr[key];
  }
  return obj;
}

/**
 * It takes a FormData object and returns a JavaScript object
 *
 * @param {string} formData The FormData object to convert to JSON.
 *
 * @returns {Object<string, any> | null} The converted object.
 */
function formDataToJSON(formData) {
  function buildPath(path, value, target, index) {
    let name = path[index++];

    if (name === '__proto__') return true;

    const isNumericKey = Number.isFinite(+name);
    const isLast = index >= path.length;
    name = !name && _utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].isArray(target) ? target.length : name;

    if (isLast) {
      if (_utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].hasOwnProp(target, name)) {
        target[name] = [target[name], value];
      } else {
        target[name] = value;
      }

      return !isNumericKey;
    }

    if (!target[name] || !_utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].isObject(target[name])) {
      target[name] = [];
    }

    const result = buildPath(path, value, target[name], index);

    if (result && _utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].isArray(target[name])) {
      target[name] = arrayToObject(target[name]);
    }

    return !isNumericKey;
  }

  if (_utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].isFormData(formData) && _utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].isFunction(formData.entries)) {
    const obj = {};

    _utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].forEachEntry(formData, (name, value) => {
      buildPath(parsePropPath(name), value, obj, 0);
    });

    return obj;
  }

  return null;
}

/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (formDataToJSON);


/***/ }),

/***/ "./node_modules/axios/lib/helpers/isAbsoluteURL.js":
/*!*********************************************************!*\
  !*** ./node_modules/axios/lib/helpers/isAbsoluteURL.js ***!
  \*********************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ isAbsoluteURL)
/* harmony export */ });


/**
 * Determines whether the specified URL is absolute
 *
 * @param {string} url The URL to test
 *
 * @returns {boolean} True if the specified URL is absolute, otherwise false
 */
function isAbsoluteURL(url) {
  // A URL is considered absolute if it begins with "<scheme>://" or "//" (protocol-relative URL).
  // RFC 3986 defines scheme name as a sequence of characters beginning with a letter and followed
  // by any combination of letters, digits, plus, period, or hyphen.
  return /^([a-z][a-z\d+\-.]*:)?\/\//i.test(url);
}


/***/ }),

/***/ "./node_modules/axios/lib/helpers/isAxiosError.js":
/*!********************************************************!*\
  !*** ./node_modules/axios/lib/helpers/isAxiosError.js ***!
  \********************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ isAxiosError)
/* harmony export */ });
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./../utils.js */ "./node_modules/axios/lib/utils.js");




/**
 * Determines whether the payload is an error thrown by Axios
 *
 * @param {*} payload The value to test
 *
 * @returns {boolean} True if the payload is an error thrown by Axios, otherwise false
 */
function isAxiosError(payload) {
  return _utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].isObject(payload) && (payload.isAxiosError === true);
}


/***/ }),

/***/ "./node_modules/axios/lib/helpers/isURLSameOrigin.js":
/*!***********************************************************!*\
  !*** ./node_modules/axios/lib/helpers/isURLSameOrigin.js ***!
  \***********************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _platform_index_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../platform/index.js */ "./node_modules/axios/lib/platform/index.js");


/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_platform_index_js__WEBPACK_IMPORTED_MODULE_0__["default"].hasStandardBrowserEnv ? ((origin, isMSIE) => (url) => {
  url = new URL(url, _platform_index_js__WEBPACK_IMPORTED_MODULE_0__["default"].origin);

  return (
    origin.protocol === url.protocol &&
    origin.host === url.host &&
    (isMSIE || origin.port === url.port)
  );
})(
  new URL(_platform_index_js__WEBPACK_IMPORTED_MODULE_0__["default"].origin),
  _platform_index_js__WEBPACK_IMPORTED_MODULE_0__["default"].navigator && /(msie|trident)/i.test(_platform_index_js__WEBPACK_IMPORTED_MODULE_0__["default"].navigator.userAgent)
) : () => true);


/***/ }),

/***/ "./node_modules/axios/lib/helpers/null.js":
/*!************************************************!*\
  !*** ./node_modules/axios/lib/helpers/null.js ***!
  \************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
// eslint-disable-next-line strict
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (null);


/***/ }),

/***/ "./node_modules/axios/lib/helpers/parseHeaders.js":
/*!********************************************************!*\
  !*** ./node_modules/axios/lib/helpers/parseHeaders.js ***!
  \********************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./../utils.js */ "./node_modules/axios/lib/utils.js");




// RawAxiosHeaders whose duplicates are ignored by node
// c.f. https://nodejs.org/api/http.html#http_message_headers
const ignoreDuplicateOf = _utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].toObjectSet([
  'age', 'authorization', 'content-length', 'content-type', 'etag',
  'expires', 'from', 'host', 'if-modified-since', 'if-unmodified-since',
  'last-modified', 'location', 'max-forwards', 'proxy-authorization',
  'referer', 'retry-after', 'user-agent'
]);

/**
 * Parse headers into an object
 *
 * ```
 * Date: Wed, 27 Aug 2014 08:58:49 GMT
 * Content-Type: application/json
 * Connection: keep-alive
 * Transfer-Encoding: chunked
 * ```
 *
 * @param {String} rawHeaders Headers needing to be parsed
 *
 * @returns {Object} Headers parsed into an object
 */
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (rawHeaders => {
  const parsed = {};
  let key;
  let val;
  let i;

  rawHeaders && rawHeaders.split('\n').forEach(function parser(line) {
    i = line.indexOf(':');
    key = line.substring(0, i).trim().toLowerCase();
    val = line.substring(i + 1).trim();

    if (!key || (parsed[key] && ignoreDuplicateOf[key])) {
      return;
    }

    if (key === 'set-cookie') {
      if (parsed[key]) {
        parsed[key].push(val);
      } else {
        parsed[key] = [val];
      }
    } else {
      parsed[key] = parsed[key] ? parsed[key] + ', ' + val : val;
    }
  });

  return parsed;
});


/***/ }),

/***/ "./node_modules/axios/lib/helpers/parseProtocol.js":
/*!*********************************************************!*\
  !*** ./node_modules/axios/lib/helpers/parseProtocol.js ***!
  \*********************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ parseProtocol)
/* harmony export */ });


function parseProtocol(url) {
  const match = /^([-+\w]{1,25})(:?\/\/|:)/.exec(url);
  return match && match[1] || '';
}


/***/ }),

/***/ "./node_modules/axios/lib/helpers/progressEventReducer.js":
/*!****************************************************************!*\
  !*** ./node_modules/axios/lib/helpers/progressEventReducer.js ***!
  \****************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   asyncDecorator: () => (/* binding */ asyncDecorator),
/* harmony export */   progressEventDecorator: () => (/* binding */ progressEventDecorator),
/* harmony export */   progressEventReducer: () => (/* binding */ progressEventReducer)
/* harmony export */ });
/* harmony import */ var _speedometer_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./speedometer.js */ "./node_modules/axios/lib/helpers/speedometer.js");
/* harmony import */ var _throttle_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./throttle.js */ "./node_modules/axios/lib/helpers/throttle.js");
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../utils.js */ "./node_modules/axios/lib/utils.js");




const progressEventReducer = (listener, isDownloadStream, freq = 3) => {
  let bytesNotified = 0;
  const _speedometer = (0,_speedometer_js__WEBPACK_IMPORTED_MODULE_0__["default"])(50, 250);

  return (0,_throttle_js__WEBPACK_IMPORTED_MODULE_1__["default"])(e => {
    const loaded = e.loaded;
    const total = e.lengthComputable ? e.total : undefined;
    const progressBytes = loaded - bytesNotified;
    const rate = _speedometer(progressBytes);
    const inRange = loaded <= total;

    bytesNotified = loaded;

    const data = {
      loaded,
      total,
      progress: total ? (loaded / total) : undefined,
      bytes: progressBytes,
      rate: rate ? rate : undefined,
      estimated: rate && total && inRange ? (total - loaded) / rate : undefined,
      event: e,
      lengthComputable: total != null,
      [isDownloadStream ? 'download' : 'upload']: true
    };

    listener(data);
  }, freq);
}

const progressEventDecorator = (total, throttled) => {
  const lengthComputable = total != null;

  return [(loaded) => throttled[0]({
    lengthComputable,
    total,
    loaded
  }), throttled[1]];
}

const asyncDecorator = (fn) => (...args) => _utils_js__WEBPACK_IMPORTED_MODULE_2__["default"].asap(() => fn(...args));


/***/ }),

/***/ "./node_modules/axios/lib/helpers/resolveConfig.js":
/*!*********************************************************!*\
  !*** ./node_modules/axios/lib/helpers/resolveConfig.js ***!
  \*********************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _platform_index_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../platform/index.js */ "./node_modules/axios/lib/platform/index.js");
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../utils.js */ "./node_modules/axios/lib/utils.js");
/* harmony import */ var _isURLSameOrigin_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./isURLSameOrigin.js */ "./node_modules/axios/lib/helpers/isURLSameOrigin.js");
/* harmony import */ var _cookies_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./cookies.js */ "./node_modules/axios/lib/helpers/cookies.js");
/* harmony import */ var _core_buildFullPath_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../core/buildFullPath.js */ "./node_modules/axios/lib/core/buildFullPath.js");
/* harmony import */ var _core_mergeConfig_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../core/mergeConfig.js */ "./node_modules/axios/lib/core/mergeConfig.js");
/* harmony import */ var _core_AxiosHeaders_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../core/AxiosHeaders.js */ "./node_modules/axios/lib/core/AxiosHeaders.js");
/* harmony import */ var _buildURL_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./buildURL.js */ "./node_modules/axios/lib/helpers/buildURL.js");









/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((config) => {
  const newConfig = (0,_core_mergeConfig_js__WEBPACK_IMPORTED_MODULE_5__["default"])({}, config);

  let { data, withXSRFToken, xsrfHeaderName, xsrfCookieName, headers, auth } = newConfig;

  newConfig.headers = headers = _core_AxiosHeaders_js__WEBPACK_IMPORTED_MODULE_6__["default"].from(headers);

  newConfig.url = (0,_buildURL_js__WEBPACK_IMPORTED_MODULE_7__["default"])((0,_core_buildFullPath_js__WEBPACK_IMPORTED_MODULE_4__["default"])(newConfig.baseURL, newConfig.url, newConfig.allowAbsoluteUrls), config.params, config.paramsSerializer);

  // HTTP basic authentication
  if (auth) {
    headers.set('Authorization', 'Basic ' +
      btoa((auth.username || '') + ':' + (auth.password ? unescape(encodeURIComponent(auth.password)) : ''))
    );
  }

  if (_utils_js__WEBPACK_IMPORTED_MODULE_1__["default"].isFormData(data)) {
    if (_platform_index_js__WEBPACK_IMPORTED_MODULE_0__["default"].hasStandardBrowserEnv || _platform_index_js__WEBPACK_IMPORTED_MODULE_0__["default"].hasStandardBrowserWebWorkerEnv) {
      headers.setContentType(undefined); // browser handles it
    } else if (_utils_js__WEBPACK_IMPORTED_MODULE_1__["default"].isFunction(data.getHeaders)) {
      // Node.js FormData (like form-data package)
      const formHeaders = data.getHeaders();
      // Only set safe headers to avoid overwriting security headers
      const allowedHeaders = ['content-type', 'content-length'];
      Object.entries(formHeaders).forEach(([key, val]) => {
        if (allowedHeaders.includes(key.toLowerCase())) {
          headers.set(key, val);
        }
      });
    }
  }  

  // Add xsrf header
  // This is only done if running in a standard browser environment.
  // Specifically not if we're in a web worker, or react-native.

  if (_platform_index_js__WEBPACK_IMPORTED_MODULE_0__["default"].hasStandardBrowserEnv) {
    withXSRFToken && _utils_js__WEBPACK_IMPORTED_MODULE_1__["default"].isFunction(withXSRFToken) && (withXSRFToken = withXSRFToken(newConfig));

    if (withXSRFToken || (withXSRFToken !== false && (0,_isURLSameOrigin_js__WEBPACK_IMPORTED_MODULE_2__["default"])(newConfig.url))) {
      // Add xsrf header
      const xsrfValue = xsrfHeaderName && xsrfCookieName && _cookies_js__WEBPACK_IMPORTED_MODULE_3__["default"].read(xsrfCookieName);

      if (xsrfValue) {
        headers.set(xsrfHeaderName, xsrfValue);
      }
    }
  }

  return newConfig;
});



/***/ }),

/***/ "./node_modules/axios/lib/helpers/speedometer.js":
/*!*******************************************************!*\
  !*** ./node_modules/axios/lib/helpers/speedometer.js ***!
  \*******************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });


/**
 * Calculate data maxRate
 * @param {Number} [samplesCount= 10]
 * @param {Number} [min= 1000]
 * @returns {Function}
 */
function speedometer(samplesCount, min) {
  samplesCount = samplesCount || 10;
  const bytes = new Array(samplesCount);
  const timestamps = new Array(samplesCount);
  let head = 0;
  let tail = 0;
  let firstSampleTS;

  min = min !== undefined ? min : 1000;

  return function push(chunkLength) {
    const now = Date.now();

    const startedAt = timestamps[tail];

    if (!firstSampleTS) {
      firstSampleTS = now;
    }

    bytes[head] = chunkLength;
    timestamps[head] = now;

    let i = tail;
    let bytesCount = 0;

    while (i !== head) {
      bytesCount += bytes[i++];
      i = i % samplesCount;
    }

    head = (head + 1) % samplesCount;

    if (head === tail) {
      tail = (tail + 1) % samplesCount;
    }

    if (now - firstSampleTS < min) {
      return;
    }

    const passed = startedAt && now - startedAt;

    return passed ? Math.round(bytesCount * 1000 / passed) : undefined;
  };
}

/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (speedometer);


/***/ }),

/***/ "./node_modules/axios/lib/helpers/spread.js":
/*!**************************************************!*\
  !*** ./node_modules/axios/lib/helpers/spread.js ***!
  \**************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ spread)
/* harmony export */ });


/**
 * Syntactic sugar for invoking a function and expanding an array for arguments.
 *
 * Common use case would be to use `Function.prototype.apply`.
 *
 *  ```js
 *  function f(x, y, z) {}
 *  var args = [1, 2, 3];
 *  f.apply(null, args);
 *  ```
 *
 * With `spread` this example can be re-written.
 *
 *  ```js
 *  spread(function(x, y, z) {})([1, 2, 3]);
 *  ```
 *
 * @param {Function} callback
 *
 * @returns {Function}
 */
function spread(callback) {
  return function wrap(arr) {
    return callback.apply(null, arr);
  };
}


/***/ }),

/***/ "./node_modules/axios/lib/helpers/throttle.js":
/*!****************************************************!*\
  !*** ./node_modules/axios/lib/helpers/throttle.js ***!
  \****************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/**
 * Throttle decorator
 * @param {Function} fn
 * @param {Number} freq
 * @return {Function}
 */
function throttle(fn, freq) {
  let timestamp = 0;
  let threshold = 1000 / freq;
  let lastArgs;
  let timer;

  const invoke = (args, now = Date.now()) => {
    timestamp = now;
    lastArgs = null;
    if (timer) {
      clearTimeout(timer);
      timer = null;
    }
    fn(...args);
  }

  const throttled = (...args) => {
    const now = Date.now();
    const passed = now - timestamp;
    if ( passed >= threshold) {
      invoke(args, now);
    } else {
      lastArgs = args;
      if (!timer) {
        timer = setTimeout(() => {
          timer = null;
          invoke(lastArgs)
        }, threshold - passed);
      }
    }
  }

  const flush = () => lastArgs && invoke(lastArgs);

  return [throttled, flush];
}

/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (throttle);


/***/ }),

/***/ "./node_modules/axios/lib/helpers/toFormData.js":
/*!******************************************************!*\
  !*** ./node_modules/axios/lib/helpers/toFormData.js ***!
  \******************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../utils.js */ "./node_modules/axios/lib/utils.js");
/* harmony import */ var _core_AxiosError_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../core/AxiosError.js */ "./node_modules/axios/lib/core/AxiosError.js");
/* harmony import */ var _platform_node_classes_FormData_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../platform/node/classes/FormData.js */ "./node_modules/axios/lib/helpers/null.js");




// temporary hotfix to avoid circular references until AxiosURLSearchParams is refactored


/**
 * Determines if the given thing is a array or js object.
 *
 * @param {string} thing - The object or array to be visited.
 *
 * @returns {boolean}
 */
function isVisitable(thing) {
  return _utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].isPlainObject(thing) || _utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].isArray(thing);
}

/**
 * It removes the brackets from the end of a string
 *
 * @param {string} key - The key of the parameter.
 *
 * @returns {string} the key without the brackets.
 */
function removeBrackets(key) {
  return _utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].endsWith(key, '[]') ? key.slice(0, -2) : key;
}

/**
 * It takes a path, a key, and a boolean, and returns a string
 *
 * @param {string} path - The path to the current key.
 * @param {string} key - The key of the current object being iterated over.
 * @param {string} dots - If true, the key will be rendered with dots instead of brackets.
 *
 * @returns {string} The path to the current key.
 */
function renderKey(path, key, dots) {
  if (!path) return key;
  return path.concat(key).map(function each(token, i) {
    // eslint-disable-next-line no-param-reassign
    token = removeBrackets(token);
    return !dots && i ? '[' + token + ']' : token;
  }).join(dots ? '.' : '');
}

/**
 * If the array is an array and none of its elements are visitable, then it's a flat array.
 *
 * @param {Array<any>} arr - The array to check
 *
 * @returns {boolean}
 */
function isFlatArray(arr) {
  return _utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].isArray(arr) && !arr.some(isVisitable);
}

const predicates = _utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].toFlatObject(_utils_js__WEBPACK_IMPORTED_MODULE_0__["default"], {}, null, function filter(prop) {
  return /^is[A-Z]/.test(prop);
});

/**
 * Convert a data object to FormData
 *
 * @param {Object} obj
 * @param {?Object} [formData]
 * @param {?Object} [options]
 * @param {Function} [options.visitor]
 * @param {Boolean} [options.metaTokens = true]
 * @param {Boolean} [options.dots = false]
 * @param {?Boolean} [options.indexes = false]
 *
 * @returns {Object}
 **/

/**
 * It converts an object into a FormData object
 *
 * @param {Object<any, any>} obj - The object to convert to form data.
 * @param {string} formData - The FormData object to append to.
 * @param {Object<string, any>} options
 *
 * @returns
 */
function toFormData(obj, formData, options) {
  if (!_utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].isObject(obj)) {
    throw new TypeError('target must be an object');
  }

  // eslint-disable-next-line no-param-reassign
  formData = formData || new (_platform_node_classes_FormData_js__WEBPACK_IMPORTED_MODULE_2__["default"] || FormData)();

  // eslint-disable-next-line no-param-reassign
  options = _utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].toFlatObject(options, {
    metaTokens: true,
    dots: false,
    indexes: false
  }, false, function defined(option, source) {
    // eslint-disable-next-line no-eq-null,eqeqeq
    return !_utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].isUndefined(source[option]);
  });

  const metaTokens = options.metaTokens;
  // eslint-disable-next-line no-use-before-define
  const visitor = options.visitor || defaultVisitor;
  const dots = options.dots;
  const indexes = options.indexes;
  const _Blob = options.Blob || typeof Blob !== 'undefined' && Blob;
  const useBlob = _Blob && _utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].isSpecCompliantForm(formData);

  if (!_utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].isFunction(visitor)) {
    throw new TypeError('visitor must be a function');
  }

  function convertValue(value) {
    if (value === null) return '';

    if (_utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].isDate(value)) {
      return value.toISOString();
    }

    if (_utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].isBoolean(value)) {
      return value.toString();
    }

    if (!useBlob && _utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].isBlob(value)) {
      throw new _core_AxiosError_js__WEBPACK_IMPORTED_MODULE_1__["default"]('Blob is not supported. Use a Buffer instead.');
    }

    if (_utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].isArrayBuffer(value) || _utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].isTypedArray(value)) {
      return useBlob && typeof Blob === 'function' ? new Blob([value]) : Buffer.from(value);
    }

    return value;
  }

  /**
   * Default visitor.
   *
   * @param {*} value
   * @param {String|Number} key
   * @param {Array<String|Number>} path
   * @this {FormData}
   *
   * @returns {boolean} return true to visit the each prop of the value recursively
   */
  function defaultVisitor(value, key, path) {
    let arr = value;

    if (value && !path && typeof value === 'object') {
      if (_utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].endsWith(key, '{}')) {
        // eslint-disable-next-line no-param-reassign
        key = metaTokens ? key : key.slice(0, -2);
        // eslint-disable-next-line no-param-reassign
        value = JSON.stringify(value);
      } else if (
        (_utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].isArray(value) && isFlatArray(value)) ||
        ((_utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].isFileList(value) || _utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].endsWith(key, '[]')) && (arr = _utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].toArray(value))
        )) {
        // eslint-disable-next-line no-param-reassign
        key = removeBrackets(key);

        arr.forEach(function each(el, index) {
          !(_utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].isUndefined(el) || el === null) && formData.append(
            // eslint-disable-next-line no-nested-ternary
            indexes === true ? renderKey([key], index, dots) : (indexes === null ? key : key + '[]'),
            convertValue(el)
          );
        });
        return false;
      }
    }

    if (isVisitable(value)) {
      return true;
    }

    formData.append(renderKey(path, key, dots), convertValue(value));

    return false;
  }

  const stack = [];

  const exposedHelpers = Object.assign(predicates, {
    defaultVisitor,
    convertValue,
    isVisitable
  });

  function build(value, path) {
    if (_utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].isUndefined(value)) return;

    if (stack.indexOf(value) !== -1) {
      throw Error('Circular reference detected in ' + path.join('.'));
    }

    stack.push(value);

    _utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].forEach(value, function each(el, key) {
      const result = !(_utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].isUndefined(el) || el === null) && visitor.call(
        formData, el, _utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].isString(key) ? key.trim() : key, path, exposedHelpers
      );

      if (result === true) {
        build(el, path ? path.concat(key) : [key]);
      }
    });

    stack.pop();
  }

  if (!_utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].isObject(obj)) {
    throw new TypeError('data must be an object');
  }

  build(obj);

  return formData;
}

/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (toFormData);


/***/ }),

/***/ "./node_modules/axios/lib/helpers/toURLEncodedForm.js":
/*!************************************************************!*\
  !*** ./node_modules/axios/lib/helpers/toURLEncodedForm.js ***!
  \************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ toURLEncodedForm)
/* harmony export */ });
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../utils.js */ "./node_modules/axios/lib/utils.js");
/* harmony import */ var _toFormData_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./toFormData.js */ "./node_modules/axios/lib/helpers/toFormData.js");
/* harmony import */ var _platform_index_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../platform/index.js */ "./node_modules/axios/lib/platform/index.js");






function toURLEncodedForm(data, options) {
  return (0,_toFormData_js__WEBPACK_IMPORTED_MODULE_1__["default"])(data, new _platform_index_js__WEBPACK_IMPORTED_MODULE_2__["default"].classes.URLSearchParams(), {
    visitor: function(value, key, path, helpers) {
      if (_platform_index_js__WEBPACK_IMPORTED_MODULE_2__["default"].isNode && _utils_js__WEBPACK_IMPORTED_MODULE_0__["default"].isBuffer(value)) {
        this.append(key, value.toString('base64'));
        return false;
      }

      return helpers.defaultVisitor.apply(this, arguments);
    },
    ...options
  });
}


/***/ }),

/***/ "./node_modules/axios/lib/helpers/trackStream.js":
/*!*******************************************************!*\
  !*** ./node_modules/axios/lib/helpers/trackStream.js ***!
  \*******************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   readBytes: () => (/* binding */ readBytes),
/* harmony export */   streamChunk: () => (/* binding */ streamChunk),
/* harmony export */   trackStream: () => (/* binding */ trackStream)
/* harmony export */ });

const streamChunk = function* (chunk, chunkSize) {
  let len = chunk.byteLength;

  if (!chunkSize || len < chunkSize) {
    yield chunk;
    return;
  }

  let pos = 0;
  let end;

  while (pos < len) {
    end = pos + chunkSize;
    yield chunk.slice(pos, end);
    pos = end;
  }
}

const readBytes = async function* (iterable, chunkSize) {
  for await (const chunk of readStream(iterable)) {
    yield* streamChunk(chunk, chunkSize);
  }
}

const readStream = async function* (stream) {
  if (stream[Symbol.asyncIterator]) {
    yield* stream;
    return;
  }

  const reader = stream.getReader();
  try {
    for (;;) {
      const {done, value} = await reader.read();
      if (done) {
        break;
      }
      yield value;
    }
  } finally {
    await reader.cancel();
  }
}

const trackStream = (stream, chunkSize, onProgress, onFinish) => {
  const iterator = readBytes(stream, chunkSize);

  let bytes = 0;
  let done;
  let _onFinish = (e) => {
    if (!done) {
      done = true;
      onFinish && onFinish(e);
    }
  }

  return new ReadableStream({
    async pull(controller) {
      try {
        const {done, value} = await iterator.next();

        if (done) {
         _onFinish();
          controller.close();
          return;
        }

        let len = value.byteLength;
        if (onProgress) {
          let loadedBytes = bytes += len;
          onProgress(loadedBytes);
        }
        controller.enqueue(new Uint8Array(value));
      } catch (err) {
        _onFinish(err);
        throw err;
      }
    },
    cancel(reason) {
      _onFinish(reason);
      return iterator.return();
    }
  }, {
    highWaterMark: 2
  })
}


/***/ }),

/***/ "./node_modules/axios/lib/helpers/validator.js":
/*!*****************************************************!*\
  !*** ./node_modules/axios/lib/helpers/validator.js ***!
  \*****************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _env_data_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../env/data.js */ "./node_modules/axios/lib/env/data.js");
/* harmony import */ var _core_AxiosError_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../core/AxiosError.js */ "./node_modules/axios/lib/core/AxiosError.js");





const validators = {};

// eslint-disable-next-line func-names
['object', 'boolean', 'number', 'function', 'string', 'symbol'].forEach((type, i) => {
  validators[type] = function validator(thing) {
    return typeof thing === type || 'a' + (i < 1 ? 'n ' : ' ') + type;
  };
});

const deprecatedWarnings = {};

/**
 * Transitional option validator
 *
 * @param {function|boolean?} validator - set to false if the transitional option has been removed
 * @param {string?} version - deprecated version / removed since version
 * @param {string?} message - some message with additional info
 *
 * @returns {function}
 */
validators.transitional = function transitional(validator, version, message) {
  function formatMessage(opt, desc) {
    return '[Axios v' + _env_data_js__WEBPACK_IMPORTED_MODULE_0__.VERSION + '] Transitional option \'' + opt + '\'' + desc + (message ? '. ' + message : '');
  }

  // eslint-disable-next-line func-names
  return (value, opt, opts) => {
    if (validator === false) {
      throw new _core_AxiosError_js__WEBPACK_IMPORTED_MODULE_1__["default"](
        formatMessage(opt, ' has been removed' + (version ? ' in ' + version : '')),
        _core_AxiosError_js__WEBPACK_IMPORTED_MODULE_1__["default"].ERR_DEPRECATED
      );
    }

    if (version && !deprecatedWarnings[opt]) {
      deprecatedWarnings[opt] = true;
      // eslint-disable-next-line no-console
      console.warn(
        formatMessage(
          opt,
          ' has been deprecated since v' + version + ' and will be removed in the near future'
        )
      );
    }

    return validator ? validator(value, opt, opts) : true;
  };
};

validators.spelling = function spelling(correctSpelling) {
  return (value, opt) => {
    // eslint-disable-next-line no-console
    console.warn(`${opt} is likely a misspelling of ${correctSpelling}`);
    return true;
  }
};

/**
 * Assert object's properties type
 *
 * @param {object} options
 * @param {object} schema
 * @param {boolean?} allowUnknown
 *
 * @returns {object}
 */

function assertOptions(options, schema, allowUnknown) {
  if (typeof options !== 'object') {
    throw new _core_AxiosError_js__WEBPACK_IMPORTED_MODULE_1__["default"]('options must be an object', _core_AxiosError_js__WEBPACK_IMPORTED_MODULE_1__["default"].ERR_BAD_OPTION_VALUE);
  }
  const keys = Object.keys(options);
  let i = keys.length;
  while (i-- > 0) {
    const opt = keys[i];
    const validator = schema[opt];
    if (validator) {
      const value = options[opt];
      const result = value === undefined || validator(value, opt, options);
      if (result !== true) {
        throw new _core_AxiosError_js__WEBPACK_IMPORTED_MODULE_1__["default"]('option ' + opt + ' must be ' + result, _core_AxiosError_js__WEBPACK_IMPORTED_MODULE_1__["default"].ERR_BAD_OPTION_VALUE);
      }
      continue;
    }
    if (allowUnknown !== true) {
      throw new _core_AxiosError_js__WEBPACK_IMPORTED_MODULE_1__["default"]('Unknown option ' + opt, _core_AxiosError_js__WEBPACK_IMPORTED_MODULE_1__["default"].ERR_BAD_OPTION);
    }
  }
}

/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({
  assertOptions,
  validators
});


/***/ }),

/***/ "./node_modules/axios/lib/platform/browser/classes/Blob.js":
/*!*****************************************************************!*\
  !*** ./node_modules/axios/lib/platform/browser/classes/Blob.js ***!
  \*****************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });


/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (typeof Blob !== 'undefined' ? Blob : null);


/***/ }),

/***/ "./node_modules/axios/lib/platform/browser/classes/FormData.js":
/*!*********************************************************************!*\
  !*** ./node_modules/axios/lib/platform/browser/classes/FormData.js ***!
  \*********************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });


/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (typeof FormData !== 'undefined' ? FormData : null);


/***/ }),

/***/ "./node_modules/axios/lib/platform/browser/classes/URLSearchParams.js":
/*!****************************************************************************!*\
  !*** ./node_modules/axios/lib/platform/browser/classes/URLSearchParams.js ***!
  \****************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _helpers_AxiosURLSearchParams_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../helpers/AxiosURLSearchParams.js */ "./node_modules/axios/lib/helpers/AxiosURLSearchParams.js");



/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (typeof URLSearchParams !== 'undefined' ? URLSearchParams : _helpers_AxiosURLSearchParams_js__WEBPACK_IMPORTED_MODULE_0__["default"]);


/***/ }),

/***/ "./node_modules/axios/lib/platform/browser/index.js":
/*!**********************************************************!*\
  !*** ./node_modules/axios/lib/platform/browser/index.js ***!
  \**********************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _classes_URLSearchParams_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./classes/URLSearchParams.js */ "./node_modules/axios/lib/platform/browser/classes/URLSearchParams.js");
/* harmony import */ var _classes_FormData_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./classes/FormData.js */ "./node_modules/axios/lib/platform/browser/classes/FormData.js");
/* harmony import */ var _classes_Blob_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./classes/Blob.js */ "./node_modules/axios/lib/platform/browser/classes/Blob.js");




/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({
  isBrowser: true,
  classes: {
    URLSearchParams: _classes_URLSearchParams_js__WEBPACK_IMPORTED_MODULE_0__["default"],
    FormData: _classes_FormData_js__WEBPACK_IMPORTED_MODULE_1__["default"],
    Blob: _classes_Blob_js__WEBPACK_IMPORTED_MODULE_2__["default"]
  },
  protocols: ['http', 'https', 'file', 'blob', 'url', 'data']
});


/***/ }),

/***/ "./node_modules/axios/lib/platform/common/utils.js":
/*!*********************************************************!*\
  !*** ./node_modules/axios/lib/platform/common/utils.js ***!
  \*********************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   hasBrowserEnv: () => (/* binding */ hasBrowserEnv),
/* harmony export */   hasStandardBrowserEnv: () => (/* binding */ hasStandardBrowserEnv),
/* harmony export */   hasStandardBrowserWebWorkerEnv: () => (/* binding */ hasStandardBrowserWebWorkerEnv),
/* harmony export */   navigator: () => (/* binding */ _navigator),
/* harmony export */   origin: () => (/* binding */ origin)
/* harmony export */ });
const hasBrowserEnv = typeof window !== 'undefined' && typeof document !== 'undefined';

const _navigator = typeof navigator === 'object' && navigator || undefined;

/**
 * Determine if we're running in a standard browser environment
 *
 * This allows axios to run in a web worker, and react-native.
 * Both environments support XMLHttpRequest, but not fully standard globals.
 *
 * web workers:
 *  typeof window -> undefined
 *  typeof document -> undefined
 *
 * react-native:
 *  navigator.product -> 'ReactNative'
 * nativescript
 *  navigator.product -> 'NativeScript' or 'NS'
 *
 * @returns {boolean}
 */
const hasStandardBrowserEnv = hasBrowserEnv &&
  (!_navigator || ['ReactNative', 'NativeScript', 'NS'].indexOf(_navigator.product) < 0);

/**
 * Determine if we're running in a standard browser webWorker environment
 *
 * Although the `isStandardBrowserEnv` method indicates that
 * `allows axios to run in a web worker`, the WebWorker will still be
 * filtered out due to its judgment standard
 * `typeof window !== 'undefined' && typeof document !== 'undefined'`.
 * This leads to a problem when axios post `FormData` in webWorker
 */
const hasStandardBrowserWebWorkerEnv = (() => {
  return (
    typeof WorkerGlobalScope !== 'undefined' &&
    // eslint-disable-next-line no-undef
    self instanceof WorkerGlobalScope &&
    typeof self.importScripts === 'function'
  );
})();

const origin = hasBrowserEnv && window.location.href || 'http://localhost';




/***/ }),

/***/ "./node_modules/axios/lib/platform/index.js":
/*!**************************************************!*\
  !*** ./node_modules/axios/lib/platform/index.js ***!
  \**************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _node_index_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node/index.js */ "./node_modules/axios/lib/platform/browser/index.js");
/* harmony import */ var _common_utils_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./common/utils.js */ "./node_modules/axios/lib/platform/common/utils.js");



/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({
  ..._common_utils_js__WEBPACK_IMPORTED_MODULE_1__,
  ..._node_index_js__WEBPACK_IMPORTED_MODULE_0__["default"]
});


/***/ }),

/***/ "./node_modules/axios/lib/utils.js":
/*!*****************************************!*\
  !*** ./node_modules/axios/lib/utils.js ***!
  \*****************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _helpers_bind_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./helpers/bind.js */ "./node_modules/axios/lib/helpers/bind.js");




// utils is a library of generic helper functions non-specific to axios

const {toString} = Object.prototype;
const {getPrototypeOf} = Object;
const {iterator, toStringTag} = Symbol;

const kindOf = (cache => thing => {
    const str = toString.call(thing);
    return cache[str] || (cache[str] = str.slice(8, -1).toLowerCase());
})(Object.create(null));

const kindOfTest = (type) => {
  type = type.toLowerCase();
  return (thing) => kindOf(thing) === type
}

const typeOfTest = type => thing => typeof thing === type;

/**
 * Determine if a value is an Array
 *
 * @param {Object} val The value to test
 *
 * @returns {boolean} True if value is an Array, otherwise false
 */
const {isArray} = Array;

/**
 * Determine if a value is undefined
 *
 * @param {*} val The value to test
 *
 * @returns {boolean} True if the value is undefined, otherwise false
 */
const isUndefined = typeOfTest('undefined');

/**
 * Determine if a value is a Buffer
 *
 * @param {*} val The value to test
 *
 * @returns {boolean} True if value is a Buffer, otherwise false
 */
function isBuffer(val) {
  return val !== null && !isUndefined(val) && val.constructor !== null && !isUndefined(val.constructor)
    && isFunction(val.constructor.isBuffer) && val.constructor.isBuffer(val);
}

/**
 * Determine if a value is an ArrayBuffer
 *
 * @param {*} val The value to test
 *
 * @returns {boolean} True if value is an ArrayBuffer, otherwise false
 */
const isArrayBuffer = kindOfTest('ArrayBuffer');


/**
 * Determine if a value is a view on an ArrayBuffer
 *
 * @param {*} val The value to test
 *
 * @returns {boolean} True if value is a view on an ArrayBuffer, otherwise false
 */
function isArrayBufferView(val) {
  let result;
  if ((typeof ArrayBuffer !== 'undefined') && (ArrayBuffer.isView)) {
    result = ArrayBuffer.isView(val);
  } else {
    result = (val) && (val.buffer) && (isArrayBuffer(val.buffer));
  }
  return result;
}

/**
 * Determine if a value is a String
 *
 * @param {*} val The value to test
 *
 * @returns {boolean} True if value is a String, otherwise false
 */
const isString = typeOfTest('string');

/**
 * Determine if a value is a Function
 *
 * @param {*} val The value to test
 * @returns {boolean} True if value is a Function, otherwise false
 */
const isFunction = typeOfTest('function');

/**
 * Determine if a value is a Number
 *
 * @param {*} val The value to test
 *
 * @returns {boolean} True if value is a Number, otherwise false
 */
const isNumber = typeOfTest('number');

/**
 * Determine if a value is an Object
 *
 * @param {*} thing The value to test
 *
 * @returns {boolean} True if value is an Object, otherwise false
 */
const isObject = (thing) => thing !== null && typeof thing === 'object';

/**
 * Determine if a value is a Boolean
 *
 * @param {*} thing The value to test
 * @returns {boolean} True if value is a Boolean, otherwise false
 */
const isBoolean = thing => thing === true || thing === false;

/**
 * Determine if a value is a plain Object
 *
 * @param {*} val The value to test
 *
 * @returns {boolean} True if value is a plain Object, otherwise false
 */
const isPlainObject = (val) => {
  if (kindOf(val) !== 'object') {
    return false;
  }

  const prototype = getPrototypeOf(val);
  return (prototype === null || prototype === Object.prototype || Object.getPrototypeOf(prototype) === null) && !(toStringTag in val) && !(iterator in val);
}

/**
 * Determine if a value is an empty object (safely handles Buffers)
 *
 * @param {*} val The value to test
 *
 * @returns {boolean} True if value is an empty object, otherwise false
 */
const isEmptyObject = (val) => {
  // Early return for non-objects or Buffers to prevent RangeError
  if (!isObject(val) || isBuffer(val)) {
    return false;
  }

  try {
    return Object.keys(val).length === 0 && Object.getPrototypeOf(val) === Object.prototype;
  } catch (e) {
    // Fallback for any other objects that might cause RangeError with Object.keys()
    return false;
  }
}

/**
 * Determine if a value is a Date
 *
 * @param {*} val The value to test
 *
 * @returns {boolean} True if value is a Date, otherwise false
 */
const isDate = kindOfTest('Date');

/**
 * Determine if a value is a File
 *
 * @param {*} val The value to test
 *
 * @returns {boolean} True if value is a File, otherwise false
 */
const isFile = kindOfTest('File');

/**
 * Determine if a value is a Blob
 *
 * @param {*} val The value to test
 *
 * @returns {boolean} True if value is a Blob, otherwise false
 */
const isBlob = kindOfTest('Blob');

/**
 * Determine if a value is a FileList
 *
 * @param {*} val The value to test
 *
 * @returns {boolean} True if value is a File, otherwise false
 */
const isFileList = kindOfTest('FileList');

/**
 * Determine if a value is a Stream
 *
 * @param {*} val The value to test
 *
 * @returns {boolean} True if value is a Stream, otherwise false
 */
const isStream = (val) => isObject(val) && isFunction(val.pipe);

/**
 * Determine if a value is a FormData
 *
 * @param {*} thing The value to test
 *
 * @returns {boolean} True if value is an FormData, otherwise false
 */
const isFormData = (thing) => {
  let kind;
  return thing && (
    (typeof FormData === 'function' && thing instanceof FormData) || (
      isFunction(thing.append) && (
        (kind = kindOf(thing)) === 'formdata' ||
        // detect form-data instance
        (kind === 'object' && isFunction(thing.toString) && thing.toString() === '[object FormData]')
      )
    )
  )
}

/**
 * Determine if a value is a URLSearchParams object
 *
 * @param {*} val The value to test
 *
 * @returns {boolean} True if value is a URLSearchParams object, otherwise false
 */
const isURLSearchParams = kindOfTest('URLSearchParams');

const [isReadableStream, isRequest, isResponse, isHeaders] = ['ReadableStream', 'Request', 'Response', 'Headers'].map(kindOfTest);

/**
 * Trim excess whitespace off the beginning and end of a string
 *
 * @param {String} str The String to trim
 *
 * @returns {String} The String freed of excess whitespace
 */
const trim = (str) => str.trim ?
  str.trim() : str.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, '');

/**
 * Iterate over an Array or an Object invoking a function for each item.
 *
 * If `obj` is an Array callback will be called passing
 * the value, index, and complete array for each item.
 *
 * If 'obj' is an Object callback will be called passing
 * the value, key, and complete object for each property.
 *
 * @param {Object|Array} obj The object to iterate
 * @param {Function} fn The callback to invoke for each item
 *
 * @param {Boolean} [allOwnKeys = false]
 * @returns {any}
 */
function forEach(obj, fn, {allOwnKeys = false} = {}) {
  // Don't bother if no value provided
  if (obj === null || typeof obj === 'undefined') {
    return;
  }

  let i;
  let l;

  // Force an array if not already something iterable
  if (typeof obj !== 'object') {
    /*eslint no-param-reassign:0*/
    obj = [obj];
  }

  if (isArray(obj)) {
    // Iterate over array values
    for (i = 0, l = obj.length; i < l; i++) {
      fn.call(null, obj[i], i, obj);
    }
  } else {
    // Buffer check
    if (isBuffer(obj)) {
      return;
    }

    // Iterate over object keys
    const keys = allOwnKeys ? Object.getOwnPropertyNames(obj) : Object.keys(obj);
    const len = keys.length;
    let key;

    for (i = 0; i < len; i++) {
      key = keys[i];
      fn.call(null, obj[key], key, obj);
    }
  }
}

function findKey(obj, key) {
  if (isBuffer(obj)){
    return null;
  }

  key = key.toLowerCase();
  const keys = Object.keys(obj);
  let i = keys.length;
  let _key;
  while (i-- > 0) {
    _key = keys[i];
    if (key === _key.toLowerCase()) {
      return _key;
    }
  }
  return null;
}

const _global = (() => {
  /*eslint no-undef:0*/
  if (typeof globalThis !== "undefined") return globalThis;
  return typeof self !== "undefined" ? self : (typeof window !== 'undefined' ? window : global)
})();

const isContextDefined = (context) => !isUndefined(context) && context !== _global;

/**
 * Accepts varargs expecting each argument to be an object, then
 * immutably merges the properties of each object and returns result.
 *
 * When multiple objects contain the same key the later object in
 * the arguments list will take precedence.
 *
 * Example:
 *
 * ```js
 * var result = merge({foo: 123}, {foo: 456});
 * console.log(result.foo); // outputs 456
 * ```
 *
 * @param {Object} obj1 Object to merge
 *
 * @returns {Object} Result of all merge properties
 */
function merge(/* obj1, obj2, obj3, ... */) {
  const {caseless, skipUndefined} = isContextDefined(this) && this || {};
  const result = {};
  const assignValue = (val, key) => {
    const targetKey = caseless && findKey(result, key) || key;
    if (isPlainObject(result[targetKey]) && isPlainObject(val)) {
      result[targetKey] = merge(result[targetKey], val);
    } else if (isPlainObject(val)) {
      result[targetKey] = merge({}, val);
    } else if (isArray(val)) {
      result[targetKey] = val.slice();
    } else if (!skipUndefined || !isUndefined(val)) {
      result[targetKey] = val;
    }
  }

  for (let i = 0, l = arguments.length; i < l; i++) {
    arguments[i] && forEach(arguments[i], assignValue);
  }
  return result;
}

/**
 * Extends object a by mutably adding to it the properties of object b.
 *
 * @param {Object} a The object to be extended
 * @param {Object} b The object to copy properties from
 * @param {Object} thisArg The object to bind function to
 *
 * @param {Boolean} [allOwnKeys]
 * @returns {Object} The resulting value of object a
 */
const extend = (a, b, thisArg, {allOwnKeys}= {}) => {
  forEach(b, (val, key) => {
    if (thisArg && isFunction(val)) {
      a[key] = (0,_helpers_bind_js__WEBPACK_IMPORTED_MODULE_0__["default"])(val, thisArg);
    } else {
      a[key] = val;
    }
  }, {allOwnKeys});
  return a;
}

/**
 * Remove byte order marker. This catches EF BB BF (the UTF-8 BOM)
 *
 * @param {string} content with BOM
 *
 * @returns {string} content value without BOM
 */
const stripBOM = (content) => {
  if (content.charCodeAt(0) === 0xFEFF) {
    content = content.slice(1);
  }
  return content;
}

/**
 * Inherit the prototype methods from one constructor into another
 * @param {function} constructor
 * @param {function} superConstructor
 * @param {object} [props]
 * @param {object} [descriptors]
 *
 * @returns {void}
 */
const inherits = (constructor, superConstructor, props, descriptors) => {
  constructor.prototype = Object.create(superConstructor.prototype, descriptors);
  constructor.prototype.constructor = constructor;
  Object.defineProperty(constructor, 'super', {
    value: superConstructor.prototype
  });
  props && Object.assign(constructor.prototype, props);
}

/**
 * Resolve object with deep prototype chain to a flat object
 * @param {Object} sourceObj source object
 * @param {Object} [destObj]
 * @param {Function|Boolean} [filter]
 * @param {Function} [propFilter]
 *
 * @returns {Object}
 */
const toFlatObject = (sourceObj, destObj, filter, propFilter) => {
  let props;
  let i;
  let prop;
  const merged = {};

  destObj = destObj || {};
  // eslint-disable-next-line no-eq-null,eqeqeq
  if (sourceObj == null) return destObj;

  do {
    props = Object.getOwnPropertyNames(sourceObj);
    i = props.length;
    while (i-- > 0) {
      prop = props[i];
      if ((!propFilter || propFilter(prop, sourceObj, destObj)) && !merged[prop]) {
        destObj[prop] = sourceObj[prop];
        merged[prop] = true;
      }
    }
    sourceObj = filter !== false && getPrototypeOf(sourceObj);
  } while (sourceObj && (!filter || filter(sourceObj, destObj)) && sourceObj !== Object.prototype);

  return destObj;
}

/**
 * Determines whether a string ends with the characters of a specified string
 *
 * @param {String} str
 * @param {String} searchString
 * @param {Number} [position= 0]
 *
 * @returns {boolean}
 */
const endsWith = (str, searchString, position) => {
  str = String(str);
  if (position === undefined || position > str.length) {
    position = str.length;
  }
  position -= searchString.length;
  const lastIndex = str.indexOf(searchString, position);
  return lastIndex !== -1 && lastIndex === position;
}


/**
 * Returns new array from array like object or null if failed
 *
 * @param {*} [thing]
 *
 * @returns {?Array}
 */
const toArray = (thing) => {
  if (!thing) return null;
  if (isArray(thing)) return thing;
  let i = thing.length;
  if (!isNumber(i)) return null;
  const arr = new Array(i);
  while (i-- > 0) {
    arr[i] = thing[i];
  }
  return arr;
}

/**
 * Checking if the Uint8Array exists and if it does, it returns a function that checks if the
 * thing passed in is an instance of Uint8Array
 *
 * @param {TypedArray}
 *
 * @returns {Array}
 */
// eslint-disable-next-line func-names
const isTypedArray = (TypedArray => {
  // eslint-disable-next-line func-names
  return thing => {
    return TypedArray && thing instanceof TypedArray;
  };
})(typeof Uint8Array !== 'undefined' && getPrototypeOf(Uint8Array));

/**
 * For each entry in the object, call the function with the key and value.
 *
 * @param {Object<any, any>} obj - The object to iterate over.
 * @param {Function} fn - The function to call for each entry.
 *
 * @returns {void}
 */
const forEachEntry = (obj, fn) => {
  const generator = obj && obj[iterator];

  const _iterator = generator.call(obj);

  let result;

  while ((result = _iterator.next()) && !result.done) {
    const pair = result.value;
    fn.call(obj, pair[0], pair[1]);
  }
}

/**
 * It takes a regular expression and a string, and returns an array of all the matches
 *
 * @param {string} regExp - The regular expression to match against.
 * @param {string} str - The string to search.
 *
 * @returns {Array<boolean>}
 */
const matchAll = (regExp, str) => {
  let matches;
  const arr = [];

  while ((matches = regExp.exec(str)) !== null) {
    arr.push(matches);
  }

  return arr;
}

/* Checking if the kindOfTest function returns true when passed an HTMLFormElement. */
const isHTMLForm = kindOfTest('HTMLFormElement');

const toCamelCase = str => {
  return str.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g,
    function replacer(m, p1, p2) {
      return p1.toUpperCase() + p2;
    }
  );
};

/* Creating a function that will check if an object has a property. */
const hasOwnProperty = (({hasOwnProperty}) => (obj, prop) => hasOwnProperty.call(obj, prop))(Object.prototype);

/**
 * Determine if a value is a RegExp object
 *
 * @param {*} val The value to test
 *
 * @returns {boolean} True if value is a RegExp object, otherwise false
 */
const isRegExp = kindOfTest('RegExp');

const reduceDescriptors = (obj, reducer) => {
  const descriptors = Object.getOwnPropertyDescriptors(obj);
  const reducedDescriptors = {};

  forEach(descriptors, (descriptor, name) => {
    let ret;
    if ((ret = reducer(descriptor, name, obj)) !== false) {
      reducedDescriptors[name] = ret || descriptor;
    }
  });

  Object.defineProperties(obj, reducedDescriptors);
}

/**
 * Makes all methods read-only
 * @param {Object} obj
 */

const freezeMethods = (obj) => {
  reduceDescriptors(obj, (descriptor, name) => {
    // skip restricted props in strict mode
    if (isFunction(obj) && ['arguments', 'caller', 'callee'].indexOf(name) !== -1) {
      return false;
    }

    const value = obj[name];

    if (!isFunction(value)) return;

    descriptor.enumerable = false;

    if ('writable' in descriptor) {
      descriptor.writable = false;
      return;
    }

    if (!descriptor.set) {
      descriptor.set = () => {
        throw Error('Can not rewrite read-only method \'' + name + '\'');
      };
    }
  });
}

const toObjectSet = (arrayOrString, delimiter) => {
  const obj = {};

  const define = (arr) => {
    arr.forEach(value => {
      obj[value] = true;
    });
  }

  isArray(arrayOrString) ? define(arrayOrString) : define(String(arrayOrString).split(delimiter));

  return obj;
}

const noop = () => {}

const toFiniteNumber = (value, defaultValue) => {
  return value != null && Number.isFinite(value = +value) ? value : defaultValue;
}



/**
 * If the thing is a FormData object, return true, otherwise return false.
 *
 * @param {unknown} thing - The thing to check.
 *
 * @returns {boolean}
 */
function isSpecCompliantForm(thing) {
  return !!(thing && isFunction(thing.append) && thing[toStringTag] === 'FormData' && thing[iterator]);
}

const toJSONObject = (obj) => {
  const stack = new Array(10);

  const visit = (source, i) => {

    if (isObject(source)) {
      if (stack.indexOf(source) >= 0) {
        return;
      }

      //Buffer check
      if (isBuffer(source)) {
        return source;
      }

      if(!('toJSON' in source)) {
        stack[i] = source;
        const target = isArray(source) ? [] : {};

        forEach(source, (value, key) => {
          const reducedValue = visit(value, i + 1);
          !isUndefined(reducedValue) && (target[key] = reducedValue);
        });

        stack[i] = undefined;

        return target;
      }
    }

    return source;
  }

  return visit(obj, 0);
}

const isAsyncFn = kindOfTest('AsyncFunction');

const isThenable = (thing) =>
  thing && (isObject(thing) || isFunction(thing)) && isFunction(thing.then) && isFunction(thing.catch);

// original code
// https://github.com/DigitalBrainJS/AxiosPromise/blob/16deab13710ec09779922131f3fa5954320f83ab/lib/utils.js#L11-L34

const _setImmediate = ((setImmediateSupported, postMessageSupported) => {
  if (setImmediateSupported) {
    return setImmediate;
  }

  return postMessageSupported ? ((token, callbacks) => {
    _global.addEventListener("message", ({source, data}) => {
      if (source === _global && data === token) {
        callbacks.length && callbacks.shift()();
      }
    }, false);

    return (cb) => {
      callbacks.push(cb);
      _global.postMessage(token, "*");
    }
  })(`axios@${Math.random()}`, []) : (cb) => setTimeout(cb);
})(
  typeof setImmediate === 'function',
  isFunction(_global.postMessage)
);

const asap = typeof queueMicrotask !== 'undefined' ?
  queueMicrotask.bind(_global) : ( typeof process !== 'undefined' && process.nextTick || _setImmediate);

// *********************


const isIterable = (thing) => thing != null && isFunction(thing[iterator]);


/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({
  isArray,
  isArrayBuffer,
  isBuffer,
  isFormData,
  isArrayBufferView,
  isString,
  isNumber,
  isBoolean,
  isObject,
  isPlainObject,
  isEmptyObject,
  isReadableStream,
  isRequest,
  isResponse,
  isHeaders,
  isUndefined,
  isDate,
  isFile,
  isBlob,
  isRegExp,
  isFunction,
  isStream,
  isURLSearchParams,
  isTypedArray,
  isFileList,
  forEach,
  merge,
  extend,
  trim,
  stripBOM,
  inherits,
  toFlatObject,
  kindOf,
  kindOfTest,
  endsWith,
  toArray,
  forEachEntry,
  matchAll,
  isHTMLForm,
  hasOwnProperty,
  hasOwnProp: hasOwnProperty, // an alias to avoid ESLint no-prototype-builtins detection
  reduceDescriptors,
  freezeMethods,
  toObjectSet,
  toCamelCase,
  noop,
  toFiniteNumber,
  findKey,
  global: _global,
  isContextDefined,
  isSpecCompliantForm,
  toJSONObject,
  isAsyncFn,
  isThenable,
  setImmediate: _setImmediate,
  asap,
  isIterable
});


/***/ }),

/***/ "./node_modules/just-debounce-it/index.mjs":
/*!*************************************************!*\
  !*** ./node_modules/just-debounce-it/index.mjs ***!
  \*************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ functionDebounce)
/* harmony export */ });
var functionDebounce = debounce;

function debounce(fn, wait, callFirst) {
  var timeout = null;
  var debouncedFn = null;

  var clear = function() {
    if (timeout) {
      clearTimeout(timeout);

      debouncedFn = null;
      timeout = null;
    }
  };

  var flush = function() {
    var call = debouncedFn;
    clear();

    if (call) {
      call();
    }
  };

  var debounceWrapper = function() {
    if (!wait) {
      return fn.apply(this, arguments);
    }

    var context = this;
    var args = arguments;
    var callNow = callFirst && !timeout;
    clear();

    debouncedFn = function() {
      fn.apply(context, args);
    };

    timeout = setTimeout(function() {
      timeout = null;

      if (!callNow) {
        var call = debouncedFn;
        debouncedFn = null;

        return call();
      }
    }, wait);

    if (callNow) {
      return debouncedFn();
    }
  };

  debounceWrapper.cancel = clear;
  debounceWrapper.flush = flush;

  return debounceWrapper;
}




/***/ }),

/***/ "./node_modules/lodash/_Symbol.js":
/*!****************************************!*\
  !*** ./node_modules/lodash/_Symbol.js ***!
  \****************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

var root = __webpack_require__(/*! ./_root */ "./node_modules/lodash/_root.js");

/** Built-in value references. */
var Symbol = root.Symbol;

module.exports = Symbol;


/***/ }),

/***/ "./node_modules/lodash/_baseGetTag.js":
/*!********************************************!*\
  !*** ./node_modules/lodash/_baseGetTag.js ***!
  \********************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

var Symbol = __webpack_require__(/*! ./_Symbol */ "./node_modules/lodash/_Symbol.js"),
    getRawTag = __webpack_require__(/*! ./_getRawTag */ "./node_modules/lodash/_getRawTag.js"),
    objectToString = __webpack_require__(/*! ./_objectToString */ "./node_modules/lodash/_objectToString.js");

/** `Object#toString` result references. */
var nullTag = '[object Null]',
    undefinedTag = '[object Undefined]';

/** Built-in value references. */
var symToStringTag = Symbol ? Symbol.toStringTag : undefined;

/**
 * The base implementation of `getTag` without fallbacks for buggy environments.
 *
 * @private
 * @param {*} value The value to query.
 * @returns {string} Returns the `toStringTag`.
 */
function baseGetTag(value) {
  if (value == null) {
    return value === undefined ? undefinedTag : nullTag;
  }
  return (symToStringTag && symToStringTag in Object(value))
    ? getRawTag(value)
    : objectToString(value);
}

module.exports = baseGetTag;


/***/ }),

/***/ "./node_modules/lodash/_baseTrim.js":
/*!******************************************!*\
  !*** ./node_modules/lodash/_baseTrim.js ***!
  \******************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

var trimmedEndIndex = __webpack_require__(/*! ./_trimmedEndIndex */ "./node_modules/lodash/_trimmedEndIndex.js");

/** Used to match leading whitespace. */
var reTrimStart = /^\s+/;

/**
 * The base implementation of `_.trim`.
 *
 * @private
 * @param {string} string The string to trim.
 * @returns {string} Returns the trimmed string.
 */
function baseTrim(string) {
  return string
    ? string.slice(0, trimmedEndIndex(string) + 1).replace(reTrimStart, '')
    : string;
}

module.exports = baseTrim;


/***/ }),

/***/ "./node_modules/lodash/_freeGlobal.js":
/*!********************************************!*\
  !*** ./node_modules/lodash/_freeGlobal.js ***!
  \********************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

/** Detect free variable `global` from Node.js. */
var freeGlobal = typeof __webpack_require__.g == 'object' && __webpack_require__.g && __webpack_require__.g.Object === Object && __webpack_require__.g;

module.exports = freeGlobal;


/***/ }),

/***/ "./node_modules/lodash/_getRawTag.js":
/*!*******************************************!*\
  !*** ./node_modules/lodash/_getRawTag.js ***!
  \*******************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

var Symbol = __webpack_require__(/*! ./_Symbol */ "./node_modules/lodash/_Symbol.js");

/** Used for built-in method references. */
var objectProto = Object.prototype;

/** Used to check objects for own properties. */
var hasOwnProperty = objectProto.hasOwnProperty;

/**
 * Used to resolve the
 * [`toStringTag`](http://ecma-international.org/ecma-262/7.0/#sec-object.prototype.tostring)
 * of values.
 */
var nativeObjectToString = objectProto.toString;

/** Built-in value references. */
var symToStringTag = Symbol ? Symbol.toStringTag : undefined;

/**
 * A specialized version of `baseGetTag` which ignores `Symbol.toStringTag` values.
 *
 * @private
 * @param {*} value The value to query.
 * @returns {string} Returns the raw `toStringTag`.
 */
function getRawTag(value) {
  var isOwn = hasOwnProperty.call(value, symToStringTag),
      tag = value[symToStringTag];

  try {
    value[symToStringTag] = undefined;
    var unmasked = true;
  } catch (e) {}

  var result = nativeObjectToString.call(value);
  if (unmasked) {
    if (isOwn) {
      value[symToStringTag] = tag;
    } else {
      delete value[symToStringTag];
    }
  }
  return result;
}

module.exports = getRawTag;


/***/ }),

/***/ "./node_modules/lodash/_objectToString.js":
/*!************************************************!*\
  !*** ./node_modules/lodash/_objectToString.js ***!
  \************************************************/
/***/ ((module) => {

/** Used for built-in method references. */
var objectProto = Object.prototype;

/**
 * Used to resolve the
 * [`toStringTag`](http://ecma-international.org/ecma-262/7.0/#sec-object.prototype.tostring)
 * of values.
 */
var nativeObjectToString = objectProto.toString;

/**
 * Converts `value` to a string using `Object.prototype.toString`.
 *
 * @private
 * @param {*} value The value to convert.
 * @returns {string} Returns the converted string.
 */
function objectToString(value) {
  return nativeObjectToString.call(value);
}

module.exports = objectToString;


/***/ }),

/***/ "./node_modules/lodash/_root.js":
/*!**************************************!*\
  !*** ./node_modules/lodash/_root.js ***!
  \**************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

var freeGlobal = __webpack_require__(/*! ./_freeGlobal */ "./node_modules/lodash/_freeGlobal.js");

/** Detect free variable `self`. */
var freeSelf = typeof self == 'object' && self && self.Object === Object && self;

/** Used as a reference to the global object. */
var root = freeGlobal || freeSelf || Function('return this')();

module.exports = root;


/***/ }),

/***/ "./node_modules/lodash/_trimmedEndIndex.js":
/*!*************************************************!*\
  !*** ./node_modules/lodash/_trimmedEndIndex.js ***!
  \*************************************************/
/***/ ((module) => {

/** Used to match a single whitespace character. */
var reWhitespace = /\s/;

/**
 * Used by `_.trim` and `_.trimEnd` to get the index of the last non-whitespace
 * character of `string`.
 *
 * @private
 * @param {string} string The string to inspect.
 * @returns {number} Returns the index of the last non-whitespace character.
 */
function trimmedEndIndex(string) {
  var index = string.length;

  while (index-- && reWhitespace.test(string.charAt(index))) {}
  return index;
}

module.exports = trimmedEndIndex;


/***/ }),

/***/ "./node_modules/lodash/debounce.js":
/*!*****************************************!*\
  !*** ./node_modules/lodash/debounce.js ***!
  \*****************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

var isObject = __webpack_require__(/*! ./isObject */ "./node_modules/lodash/isObject.js"),
    now = __webpack_require__(/*! ./now */ "./node_modules/lodash/now.js"),
    toNumber = __webpack_require__(/*! ./toNumber */ "./node_modules/lodash/toNumber.js");

/** Error message constants. */
var FUNC_ERROR_TEXT = 'Expected a function';

/* Built-in method references for those with the same name as other `lodash` methods. */
var nativeMax = Math.max,
    nativeMin = Math.min;

/**
 * Creates a debounced function that delays invoking `func` until after `wait`
 * milliseconds have elapsed since the last time the debounced function was
 * invoked. The debounced function comes with a `cancel` method to cancel
 * delayed `func` invocations and a `flush` method to immediately invoke them.
 * Provide `options` to indicate whether `func` should be invoked on the
 * leading and/or trailing edge of the `wait` timeout. The `func` is invoked
 * with the last arguments provided to the debounced function. Subsequent
 * calls to the debounced function return the result of the last `func`
 * invocation.
 *
 * **Note:** If `leading` and `trailing` options are `true`, `func` is
 * invoked on the trailing edge of the timeout only if the debounced function
 * is invoked more than once during the `wait` timeout.
 *
 * If `wait` is `0` and `leading` is `false`, `func` invocation is deferred
 * until to the next tick, similar to `setTimeout` with a timeout of `0`.
 *
 * See [David Corbacho's article](https://css-tricks.com/debouncing-throttling-explained-examples/)
 * for details over the differences between `_.debounce` and `_.throttle`.
 *
 * @static
 * @memberOf _
 * @since 0.1.0
 * @category Function
 * @param {Function} func The function to debounce.
 * @param {number} [wait=0] The number of milliseconds to delay.
 * @param {Object} [options={}] The options object.
 * @param {boolean} [options.leading=false]
 *  Specify invoking on the leading edge of the timeout.
 * @param {number} [options.maxWait]
 *  The maximum time `func` is allowed to be delayed before it's invoked.
 * @param {boolean} [options.trailing=true]
 *  Specify invoking on the trailing edge of the timeout.
 * @returns {Function} Returns the new debounced function.
 * @example
 *
 * // Avoid costly calculations while the window size is in flux.
 * jQuery(window).on('resize', _.debounce(calculateLayout, 150));
 *
 * // Invoke `sendMail` when clicked, debouncing subsequent calls.
 * jQuery(element).on('click', _.debounce(sendMail, 300, {
 *   'leading': true,
 *   'trailing': false
 * }));
 *
 * // Ensure `batchLog` is invoked once after 1 second of debounced calls.
 * var debounced = _.debounce(batchLog, 250, { 'maxWait': 1000 });
 * var source = new EventSource('/stream');
 * jQuery(source).on('message', debounced);
 *
 * // Cancel the trailing debounced invocation.
 * jQuery(window).on('popstate', debounced.cancel);
 */
function debounce(func, wait, options) {
  var lastArgs,
      lastThis,
      maxWait,
      result,
      timerId,
      lastCallTime,
      lastInvokeTime = 0,
      leading = false,
      maxing = false,
      trailing = true;

  if (typeof func != 'function') {
    throw new TypeError(FUNC_ERROR_TEXT);
  }
  wait = toNumber(wait) || 0;
  if (isObject(options)) {
    leading = !!options.leading;
    maxing = 'maxWait' in options;
    maxWait = maxing ? nativeMax(toNumber(options.maxWait) || 0, wait) : maxWait;
    trailing = 'trailing' in options ? !!options.trailing : trailing;
  }

  function invokeFunc(time) {
    var args = lastArgs,
        thisArg = lastThis;

    lastArgs = lastThis = undefined;
    lastInvokeTime = time;
    result = func.apply(thisArg, args);
    return result;
  }

  function leadingEdge(time) {
    // Reset any `maxWait` timer.
    lastInvokeTime = time;
    // Start the timer for the trailing edge.
    timerId = setTimeout(timerExpired, wait);
    // Invoke the leading edge.
    return leading ? invokeFunc(time) : result;
  }

  function remainingWait(time) {
    var timeSinceLastCall = time - lastCallTime,
        timeSinceLastInvoke = time - lastInvokeTime,
        timeWaiting = wait - timeSinceLastCall;

    return maxing
      ? nativeMin(timeWaiting, maxWait - timeSinceLastInvoke)
      : timeWaiting;
  }

  function shouldInvoke(time) {
    var timeSinceLastCall = time - lastCallTime,
        timeSinceLastInvoke = time - lastInvokeTime;

    // Either this is the first call, activity has stopped and we're at the
    // trailing edge, the system time has gone backwards and we're treating
    // it as the trailing edge, or we've hit the `maxWait` limit.
    return (lastCallTime === undefined || (timeSinceLastCall >= wait) ||
      (timeSinceLastCall < 0) || (maxing && timeSinceLastInvoke >= maxWait));
  }

  function timerExpired() {
    var time = now();
    if (shouldInvoke(time)) {
      return trailingEdge(time);
    }
    // Restart the timer.
    timerId = setTimeout(timerExpired, remainingWait(time));
  }

  function trailingEdge(time) {
    timerId = undefined;

    // Only invoke if we have `lastArgs` which means `func` has been
    // debounced at least once.
    if (trailing && lastArgs) {
      return invokeFunc(time);
    }
    lastArgs = lastThis = undefined;
    return result;
  }

  function cancel() {
    if (timerId !== undefined) {
      clearTimeout(timerId);
    }
    lastInvokeTime = 0;
    lastArgs = lastCallTime = lastThis = timerId = undefined;
  }

  function flush() {
    return timerId === undefined ? result : trailingEdge(now());
  }

  function debounced() {
    var time = now(),
        isInvoking = shouldInvoke(time);

    lastArgs = arguments;
    lastThis = this;
    lastCallTime = time;

    if (isInvoking) {
      if (timerId === undefined) {
        return leadingEdge(lastCallTime);
      }
      if (maxing) {
        // Handle invocations in a tight loop.
        clearTimeout(timerId);
        timerId = setTimeout(timerExpired, wait);
        return invokeFunc(lastCallTime);
      }
    }
    if (timerId === undefined) {
      timerId = setTimeout(timerExpired, wait);
    }
    return result;
  }
  debounced.cancel = cancel;
  debounced.flush = flush;
  return debounced;
}

module.exports = debounce;


/***/ }),

/***/ "./node_modules/lodash/isObject.js":
/*!*****************************************!*\
  !*** ./node_modules/lodash/isObject.js ***!
  \*****************************************/
/***/ ((module) => {

/**
 * Checks if `value` is the
 * [language type](http://www.ecma-international.org/ecma-262/7.0/#sec-ecmascript-language-types)
 * of `Object`. (e.g. arrays, functions, objects, regexes, `new Number(0)`, and `new String('')`)
 *
 * @static
 * @memberOf _
 * @since 0.1.0
 * @category Lang
 * @param {*} value The value to check.
 * @returns {boolean} Returns `true` if `value` is an object, else `false`.
 * @example
 *
 * _.isObject({});
 * // => true
 *
 * _.isObject([1, 2, 3]);
 * // => true
 *
 * _.isObject(_.noop);
 * // => true
 *
 * _.isObject(null);
 * // => false
 */
function isObject(value) {
  var type = typeof value;
  return value != null && (type == 'object' || type == 'function');
}

module.exports = isObject;


/***/ }),

/***/ "./node_modules/lodash/isObjectLike.js":
/*!*********************************************!*\
  !*** ./node_modules/lodash/isObjectLike.js ***!
  \*********************************************/
/***/ ((module) => {

/**
 * Checks if `value` is object-like. A value is object-like if it's not `null`
 * and has a `typeof` result of "object".
 *
 * @static
 * @memberOf _
 * @since 4.0.0
 * @category Lang
 * @param {*} value The value to check.
 * @returns {boolean} Returns `true` if `value` is object-like, else `false`.
 * @example
 *
 * _.isObjectLike({});
 * // => true
 *
 * _.isObjectLike([1, 2, 3]);
 * // => true
 *
 * _.isObjectLike(_.noop);
 * // => false
 *
 * _.isObjectLike(null);
 * // => false
 */
function isObjectLike(value) {
  return value != null && typeof value == 'object';
}

module.exports = isObjectLike;


/***/ }),

/***/ "./node_modules/lodash/isSymbol.js":
/*!*****************************************!*\
  !*** ./node_modules/lodash/isSymbol.js ***!
  \*****************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

var baseGetTag = __webpack_require__(/*! ./_baseGetTag */ "./node_modules/lodash/_baseGetTag.js"),
    isObjectLike = __webpack_require__(/*! ./isObjectLike */ "./node_modules/lodash/isObjectLike.js");

/** `Object#toString` result references. */
var symbolTag = '[object Symbol]';

/**
 * Checks if `value` is classified as a `Symbol` primitive or object.
 *
 * @static
 * @memberOf _
 * @since 4.0.0
 * @category Lang
 * @param {*} value The value to check.
 * @returns {boolean} Returns `true` if `value` is a symbol, else `false`.
 * @example
 *
 * _.isSymbol(Symbol.iterator);
 * // => true
 *
 * _.isSymbol('abc');
 * // => false
 */
function isSymbol(value) {
  return typeof value == 'symbol' ||
    (isObjectLike(value) && baseGetTag(value) == symbolTag);
}

module.exports = isSymbol;


/***/ }),

/***/ "./node_modules/lodash/now.js":
/*!************************************!*\
  !*** ./node_modules/lodash/now.js ***!
  \************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

var root = __webpack_require__(/*! ./_root */ "./node_modules/lodash/_root.js");

/**
 * Gets the timestamp of the number of milliseconds that have elapsed since
 * the Unix epoch (1 January 1970 00:00:00 UTC).
 *
 * @static
 * @memberOf _
 * @since 2.4.0
 * @category Date
 * @returns {number} Returns the timestamp.
 * @example
 *
 * _.defer(function(stamp) {
 *   console.log(_.now() - stamp);
 * }, _.now());
 * // => Logs the number of milliseconds it took for the deferred invocation.
 */
var now = function() {
  return root.Date.now();
};

module.exports = now;


/***/ }),

/***/ "./node_modules/lodash/toNumber.js":
/*!*****************************************!*\
  !*** ./node_modules/lodash/toNumber.js ***!
  \*****************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

var baseTrim = __webpack_require__(/*! ./_baseTrim */ "./node_modules/lodash/_baseTrim.js"),
    isObject = __webpack_require__(/*! ./isObject */ "./node_modules/lodash/isObject.js"),
    isSymbol = __webpack_require__(/*! ./isSymbol */ "./node_modules/lodash/isSymbol.js");

/** Used as references for various `Number` constants. */
var NAN = 0 / 0;

/** Used to detect bad signed hexadecimal string values. */
var reIsBadHex = /^[-+]0x[0-9a-f]+$/i;

/** Used to detect binary string values. */
var reIsBinary = /^0b[01]+$/i;

/** Used to detect octal string values. */
var reIsOctal = /^0o[0-7]+$/i;

/** Built-in method references without a dependency on `root`. */
var freeParseInt = parseInt;

/**
 * Converts `value` to a number.
 *
 * @static
 * @memberOf _
 * @since 4.0.0
 * @category Lang
 * @param {*} value The value to process.
 * @returns {number} Returns the number.
 * @example
 *
 * _.toNumber(3.2);
 * // => 3.2
 *
 * _.toNumber(Number.MIN_VALUE);
 * // => 5e-324
 *
 * _.toNumber(Infinity);
 * // => Infinity
 *
 * _.toNumber('3.2');
 * // => 3.2
 */
function toNumber(value) {
  if (typeof value == 'number') {
    return value;
  }
  if (isSymbol(value)) {
    return NAN;
  }
  if (isObject(value)) {
    var other = typeof value.valueOf == 'function' ? value.valueOf() : value;
    value = isObject(other) ? (other + '') : other;
  }
  if (typeof value != 'string') {
    return value === 0 ? value : +value;
  }
  value = baseTrim(value);
  var isBinary = reIsBinary.test(value);
  return (isBinary || reIsOctal.test(value))
    ? freeParseInt(value.slice(2), isBinary ? 2 : 8)
    : (reIsBadHex.test(value) ? NAN : +value);
}

module.exports = toNumber;


/***/ }),

/***/ "./node_modules/react-dom/client.js":
/*!******************************************!*\
  !*** ./node_modules/react-dom/client.js ***!
  \******************************************/
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {

"use strict";


var m = __webpack_require__(/*! react-dom */ "react-dom");
if (false) // removed by dead control flow
{} else {
  var i = m.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
  exports.createRoot = function(c, o) {
    i.usingClientEntryPoint = true;
    try {
      return m.createRoot(c, o);
    } finally {
      i.usingClientEntryPoint = false;
    }
  };
  exports.hydrateRoot = function(c, h, o) {
    i.usingClientEntryPoint = true;
    try {
      return m.hydrateRoot(c, h, o);
    } finally {
      i.usingClientEntryPoint = false;
    }
  };
}


/***/ }),

/***/ "./node_modules/react-modern-drawer/dist/index.css":
/*!*********************************************************!*\
  !*** ./node_modules/react-modern-drawer/dist/index.css ***!
  \*********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ }),

/***/ "./node_modules/react-modern-drawer/dist/index.modern.js":
/*!***************************************************************!*\
  !*** ./node_modules/react-modern-drawer/dist/index.modern.js ***!
  \***************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);


function _extends() {
  _extends = Object.assign || function (target) {
    for (var i = 1; i < arguments.length; i++) {
      var source = arguments[i];

      for (var key in source) {
        if (Object.prototype.hasOwnProperty.call(source, key)) {
          target[key] = source[key];
        }
      }
    }

    return target;
  };

  return _extends.apply(this, arguments);
}

var getDirectionStyle = function getDirectionStyle(dir, size) {
  var directionStyle = {
    left: {
      top: 0,
      left: 0,
      transform: 'translate3d(-100%, 0, 0)',
      width: size,
      height: '100vh'
    },
    right: {
      top: 0,
      right: 0,
      transform: 'translate3d(100%, 0, 0)',
      width: size,
      height: '100vh'
    },
    bottom: {
      left: 0,
      right: 0,
      bottom: 0,
      transform: 'translate3d(0, 100%, 0)',
      width: '100%',
      height: size
    },
    top: {
      left: 0,
      right: 0,
      top: 0,
      transform: 'translate3d(0, -100%, 0)',
      width: '100%',
      height: size
    }
  };
  return directionStyle[dir];
};

var EZDrawer = function EZDrawer(props) {
  var open = props.open,
      _props$onClose = props.onClose,
      onClose = _props$onClose === void 0 ? function () {} : _props$onClose,
      children = props.children,
      style = props.style,
      _props$enableOverlay = props.enableOverlay,
      enableOverlay = _props$enableOverlay === void 0 ? true : _props$enableOverlay,
      _props$overlayColor = props.overlayColor,
      overlayColor = _props$overlayColor === void 0 ? '#000' : _props$overlayColor,
      _props$overlayOpacity = props.overlayOpacity,
      overlayOpacity = _props$overlayOpacity === void 0 ? 0.4 : _props$overlayOpacity,
      _props$zIndex = props.zIndex,
      zIndex = _props$zIndex === void 0 ? 100 : _props$zIndex,
      _props$duration = props.duration,
      duration = _props$duration === void 0 ? 500 : _props$duration,
      direction = props.direction,
      _props$size = props.size,
      size = _props$size === void 0 ? 250 : _props$size,
      className = props.className,
      customIdSuffix = props.customIdSuffix,
      _props$lockBackground = props.lockBackgroundScroll,
      lockBackgroundScroll = _props$lockBackground === void 0 ? false : _props$lockBackground,
      _props$overlayClassNa = props.overlayClassName,
      overlayClassName = _props$overlayClassNa === void 0 ? '' : _props$overlayClassNa;
  var bodyRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(function () {
    var updatePageScroll = function updatePageScroll() {
      bodyRef.current = window.document.querySelector('body');

      if (bodyRef.current && lockBackgroundScroll) {
        bodyRef.current.style.overflow = open ? 'hidden' : '';
      }
    };

    updatePageScroll();
  }, [open]);
  var idSuffix = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(function () {
    return customIdSuffix || (Math.random() + 1).toString(36).substring(7);
  }, [customIdSuffix]);
  var overlayStyles = {
    backgroundColor: overlayColor.toString(),
    opacity: overlayOpacity,
    zIndex: zIndex
  };

  var drawerStyles = _extends({
    zIndex: zIndex + 1,
    transitionDuration: duration + "ms"
  }, getDirectionStyle(direction, size), style);

  return react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
    id: 'EZDrawer' + idSuffix,
    className: 'EZDrawer'
  }, react__WEBPACK_IMPORTED_MODULE_0___default().createElement("input", {
    type: 'checkbox',
    id: 'EZDrawer__checkbox' + idSuffix,
    className: 'EZDrawer__checkbox',
    onChange: onClose,
    checked: open
  }), react__WEBPACK_IMPORTED_MODULE_0___default().createElement("nav", {
    role: 'navigation',
    id: 'EZDrawer__container' + idSuffix,
    style: drawerStyles,
    className: 'EZDrawer__container ' + className
  }, children), enableOverlay && react__WEBPACK_IMPORTED_MODULE_0___default().createElement("label", {
    htmlFor: 'EZDrawer__checkbox' + idSuffix,
    id: 'EZDrawer__overlay' + idSuffix,
    className: 'EZDrawer__overlay ' + overlayClassName,
    style: overlayStyles
  }));
};

/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (EZDrawer);
//# sourceMappingURL=index.modern.js.map


/***/ }),

/***/ "./node_modules/react-router/dist/index.js":
/*!*************************************************!*\
  !*** ./node_modules/react-router/dist/index.js ***!
  \*************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AbortedDeferredError: () => (/* reexport safe */ _remix_run_router__WEBPACK_IMPORTED_MODULE_1__.AbortedDeferredError),
/* harmony export */   Await: () => (/* binding */ Await),
/* harmony export */   MemoryRouter: () => (/* binding */ MemoryRouter),
/* harmony export */   Navigate: () => (/* binding */ Navigate),
/* harmony export */   NavigationType: () => (/* reexport safe */ _remix_run_router__WEBPACK_IMPORTED_MODULE_1__.Action),
/* harmony export */   Outlet: () => (/* binding */ Outlet),
/* harmony export */   Route: () => (/* binding */ Route),
/* harmony export */   Router: () => (/* binding */ Router),
/* harmony export */   RouterProvider: () => (/* binding */ RouterProvider),
/* harmony export */   Routes: () => (/* binding */ Routes),
/* harmony export */   UNSAFE_DataRouterContext: () => (/* binding */ DataRouterContext),
/* harmony export */   UNSAFE_DataRouterStateContext: () => (/* binding */ DataRouterStateContext),
/* harmony export */   UNSAFE_LocationContext: () => (/* binding */ LocationContext),
/* harmony export */   UNSAFE_NavigationContext: () => (/* binding */ NavigationContext),
/* harmony export */   UNSAFE_RouteContext: () => (/* binding */ RouteContext),
/* harmony export */   UNSAFE_logV6DeprecationWarnings: () => (/* binding */ logV6DeprecationWarnings),
/* harmony export */   UNSAFE_mapRouteProperties: () => (/* binding */ mapRouteProperties),
/* harmony export */   UNSAFE_useRouteId: () => (/* binding */ useRouteId),
/* harmony export */   UNSAFE_useRoutesImpl: () => (/* binding */ useRoutesImpl),
/* harmony export */   createMemoryRouter: () => (/* binding */ createMemoryRouter),
/* harmony export */   createPath: () => (/* reexport safe */ _remix_run_router__WEBPACK_IMPORTED_MODULE_1__.createPath),
/* harmony export */   createRoutesFromChildren: () => (/* binding */ createRoutesFromChildren),
/* harmony export */   createRoutesFromElements: () => (/* binding */ createRoutesFromChildren),
/* harmony export */   defer: () => (/* reexport safe */ _remix_run_router__WEBPACK_IMPORTED_MODULE_1__.defer),
/* harmony export */   generatePath: () => (/* reexport safe */ _remix_run_router__WEBPACK_IMPORTED_MODULE_1__.generatePath),
/* harmony export */   isRouteErrorResponse: () => (/* reexport safe */ _remix_run_router__WEBPACK_IMPORTED_MODULE_1__.isRouteErrorResponse),
/* harmony export */   json: () => (/* reexport safe */ _remix_run_router__WEBPACK_IMPORTED_MODULE_1__.json),
/* harmony export */   matchPath: () => (/* reexport safe */ _remix_run_router__WEBPACK_IMPORTED_MODULE_1__.matchPath),
/* harmony export */   matchRoutes: () => (/* reexport safe */ _remix_run_router__WEBPACK_IMPORTED_MODULE_1__.matchRoutes),
/* harmony export */   parsePath: () => (/* reexport safe */ _remix_run_router__WEBPACK_IMPORTED_MODULE_1__.parsePath),
/* harmony export */   redirect: () => (/* reexport safe */ _remix_run_router__WEBPACK_IMPORTED_MODULE_1__.redirect),
/* harmony export */   redirectDocument: () => (/* reexport safe */ _remix_run_router__WEBPACK_IMPORTED_MODULE_1__.redirectDocument),
/* harmony export */   renderMatches: () => (/* binding */ renderMatches),
/* harmony export */   replace: () => (/* reexport safe */ _remix_run_router__WEBPACK_IMPORTED_MODULE_1__.replace),
/* harmony export */   resolvePath: () => (/* reexport safe */ _remix_run_router__WEBPACK_IMPORTED_MODULE_1__.resolvePath),
/* harmony export */   useActionData: () => (/* binding */ useActionData),
/* harmony export */   useAsyncError: () => (/* binding */ useAsyncError),
/* harmony export */   useAsyncValue: () => (/* binding */ useAsyncValue),
/* harmony export */   useBlocker: () => (/* binding */ useBlocker),
/* harmony export */   useHref: () => (/* binding */ useHref),
/* harmony export */   useInRouterContext: () => (/* binding */ useInRouterContext),
/* harmony export */   useLoaderData: () => (/* binding */ useLoaderData),
/* harmony export */   useLocation: () => (/* binding */ useLocation),
/* harmony export */   useMatch: () => (/* binding */ useMatch),
/* harmony export */   useMatches: () => (/* binding */ useMatches),
/* harmony export */   useNavigate: () => (/* binding */ useNavigate),
/* harmony export */   useNavigation: () => (/* binding */ useNavigation),
/* harmony export */   useNavigationType: () => (/* binding */ useNavigationType),
/* harmony export */   useOutlet: () => (/* binding */ useOutlet),
/* harmony export */   useOutletContext: () => (/* binding */ useOutletContext),
/* harmony export */   useParams: () => (/* binding */ useParams),
/* harmony export */   useResolvedPath: () => (/* binding */ useResolvedPath),
/* harmony export */   useRevalidator: () => (/* binding */ useRevalidator),
/* harmony export */   useRouteError: () => (/* binding */ useRouteError),
/* harmony export */   useRouteLoaderData: () => (/* binding */ useRouteLoaderData),
/* harmony export */   useRoutes: () => (/* binding */ useRoutes)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _remix_run_router__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @remix-run/router */ "./node_modules/@remix-run/router/dist/router.js");
/**
 * React Router v6.30.1
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */




function _extends() {
  _extends = Object.assign ? Object.assign.bind() : function (target) {
    for (var i = 1; i < arguments.length; i++) {
      var source = arguments[i];
      for (var key in source) {
        if (Object.prototype.hasOwnProperty.call(source, key)) {
          target[key] = source[key];
        }
      }
    }
    return target;
  };
  return _extends.apply(this, arguments);
}

// Create react-specific types from the agnostic types in @remix-run/router to
// export from react-router
const DataRouterContext = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createContext(null);
if (true) {
  DataRouterContext.displayName = "DataRouter";
}
const DataRouterStateContext = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createContext(null);
if (true) {
  DataRouterStateContext.displayName = "DataRouterState";
}
const AwaitContext = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createContext(null);
if (true) {
  AwaitContext.displayName = "Await";
}

/**
 * A Navigator is a "location changer"; it's how you get to different locations.
 *
 * Every history instance conforms to the Navigator interface, but the
 * distinction is useful primarily when it comes to the low-level `<Router>` API
 * where both the location and a navigator must be provided separately in order
 * to avoid "tearing" that may occur in a suspense-enabled app if the action
 * and/or location were to be read directly from the history instance.
 */

const NavigationContext = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createContext(null);
if (true) {
  NavigationContext.displayName = "Navigation";
}
const LocationContext = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createContext(null);
if (true) {
  LocationContext.displayName = "Location";
}
const RouteContext = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createContext({
  outlet: null,
  matches: [],
  isDataRoute: false
});
if (true) {
  RouteContext.displayName = "Route";
}
const RouteErrorContext = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createContext(null);
if (true) {
  RouteErrorContext.displayName = "RouteError";
}

/**
 * Returns the full href for the given "to" value. This is useful for building
 * custom links that are also accessible and preserve right-click behavior.
 *
 * @see https://reactrouter.com/v6/hooks/use-href
 */
function useHref(to, _temp) {
  let {
    relative
  } = _temp === void 0 ? {} : _temp;
  !useInRouterContext() ?  true ? (0,_remix_run_router__WEBPACK_IMPORTED_MODULE_1__.UNSAFE_invariant)(false, // TODO: This error is probably because they somehow have 2 versions of the
  // router loaded. We can help them understand how to avoid that.
  "useHref() may be used only in the context of a <Router> component.") : 0 : void 0;
  let {
    basename,
    navigator
  } = react__WEBPACK_IMPORTED_MODULE_0__.useContext(NavigationContext);
  let {
    hash,
    pathname,
    search
  } = useResolvedPath(to, {
    relative
  });
  let joinedPathname = pathname;

  // If we're operating within a basename, prepend it to the pathname prior
  // to creating the href.  If this is a root navigation, then just use the raw
  // basename which allows the basename to have full control over the presence
  // of a trailing slash on root links
  if (basename !== "/") {
    joinedPathname = pathname === "/" ? basename : (0,_remix_run_router__WEBPACK_IMPORTED_MODULE_1__.joinPaths)([basename, pathname]);
  }
  return navigator.createHref({
    pathname: joinedPathname,
    search,
    hash
  });
}

/**
 * Returns true if this component is a descendant of a `<Router>`.
 *
 * @see https://reactrouter.com/v6/hooks/use-in-router-context
 */
function useInRouterContext() {
  return react__WEBPACK_IMPORTED_MODULE_0__.useContext(LocationContext) != null;
}

/**
 * Returns the current location object, which represents the current URL in web
 * browsers.
 *
 * Note: If you're using this it may mean you're doing some of your own
 * "routing" in your app, and we'd like to know what your use case is. We may
 * be able to provide something higher-level to better suit your needs.
 *
 * @see https://reactrouter.com/v6/hooks/use-location
 */
function useLocation() {
  !useInRouterContext() ?  true ? (0,_remix_run_router__WEBPACK_IMPORTED_MODULE_1__.UNSAFE_invariant)(false, // TODO: This error is probably because they somehow have 2 versions of the
  // router loaded. We can help them understand how to avoid that.
  "useLocation() may be used only in the context of a <Router> component.") : 0 : void 0;
  return react__WEBPACK_IMPORTED_MODULE_0__.useContext(LocationContext).location;
}

/**
 * Returns the current navigation action which describes how the router came to
 * the current location, either by a pop, push, or replace on the history stack.
 *
 * @see https://reactrouter.com/v6/hooks/use-navigation-type
 */
function useNavigationType() {
  return react__WEBPACK_IMPORTED_MODULE_0__.useContext(LocationContext).navigationType;
}

/**
 * Returns a PathMatch object if the given pattern matches the current URL.
 * This is useful for components that need to know "active" state, e.g.
 * `<NavLink>`.
 *
 * @see https://reactrouter.com/v6/hooks/use-match
 */
function useMatch(pattern) {
  !useInRouterContext() ?  true ? (0,_remix_run_router__WEBPACK_IMPORTED_MODULE_1__.UNSAFE_invariant)(false, // TODO: This error is probably because they somehow have 2 versions of the
  // router loaded. We can help them understand how to avoid that.
  "useMatch() may be used only in the context of a <Router> component.") : 0 : void 0;
  let {
    pathname
  } = useLocation();
  return react__WEBPACK_IMPORTED_MODULE_0__.useMemo(() => (0,_remix_run_router__WEBPACK_IMPORTED_MODULE_1__.matchPath)(pattern, (0,_remix_run_router__WEBPACK_IMPORTED_MODULE_1__.UNSAFE_decodePath)(pathname)), [pathname, pattern]);
}

/**
 * The interface for the navigate() function returned from useNavigate().
 */

const navigateEffectWarning = "You should call navigate() in a React.useEffect(), not when " + "your component is first rendered.";

// Mute warnings for calls to useNavigate in SSR environments
function useIsomorphicLayoutEffect(cb) {
  let isStatic = react__WEBPACK_IMPORTED_MODULE_0__.useContext(NavigationContext).static;
  if (!isStatic) {
    // We should be able to get rid of this once react 18.3 is released
    // See: https://github.com/facebook/react/pull/26395
    // eslint-disable-next-line react-hooks/rules-of-hooks
    react__WEBPACK_IMPORTED_MODULE_0__.useLayoutEffect(cb);
  }
}

/**
 * Returns an imperative method for changing the location. Used by `<Link>`s, but
 * may also be used by other elements to change the location.
 *
 * @see https://reactrouter.com/v6/hooks/use-navigate
 */
function useNavigate() {
  let {
    isDataRoute
  } = react__WEBPACK_IMPORTED_MODULE_0__.useContext(RouteContext);
  // Conditional usage is OK here because the usage of a data router is static
  // eslint-disable-next-line react-hooks/rules-of-hooks
  return isDataRoute ? useNavigateStable() : useNavigateUnstable();
}
function useNavigateUnstable() {
  !useInRouterContext() ?  true ? (0,_remix_run_router__WEBPACK_IMPORTED_MODULE_1__.UNSAFE_invariant)(false, // TODO: This error is probably because they somehow have 2 versions of the
  // router loaded. We can help them understand how to avoid that.
  "useNavigate() may be used only in the context of a <Router> component.") : 0 : void 0;
  let dataRouterContext = react__WEBPACK_IMPORTED_MODULE_0__.useContext(DataRouterContext);
  let {
    basename,
    future,
    navigator
  } = react__WEBPACK_IMPORTED_MODULE_0__.useContext(NavigationContext);
  let {
    matches
  } = react__WEBPACK_IMPORTED_MODULE_0__.useContext(RouteContext);
  let {
    pathname: locationPathname
  } = useLocation();
  let routePathnamesJson = JSON.stringify((0,_remix_run_router__WEBPACK_IMPORTED_MODULE_1__.UNSAFE_getResolveToMatches)(matches, future.v7_relativeSplatPath));
  let activeRef = react__WEBPACK_IMPORTED_MODULE_0__.useRef(false);
  useIsomorphicLayoutEffect(() => {
    activeRef.current = true;
  });
  let navigate = react__WEBPACK_IMPORTED_MODULE_0__.useCallback(function (to, options) {
    if (options === void 0) {
      options = {};
    }
     true ? (0,_remix_run_router__WEBPACK_IMPORTED_MODULE_1__.UNSAFE_warning)(activeRef.current, navigateEffectWarning) : 0;

    // Short circuit here since if this happens on first render the navigate
    // is useless because we haven't wired up our history listener yet
    if (!activeRef.current) return;
    if (typeof to === "number") {
      navigator.go(to);
      return;
    }
    let path = (0,_remix_run_router__WEBPACK_IMPORTED_MODULE_1__.resolveTo)(to, JSON.parse(routePathnamesJson), locationPathname, options.relative === "path");

    // If we're operating within a basename, prepend it to the pathname prior
    // to handing off to history (but only if we're not in a data router,
    // otherwise it'll prepend the basename inside of the router).
    // If this is a root navigation, then we navigate to the raw basename
    // which allows the basename to have full control over the presence of a
    // trailing slash on root links
    if (dataRouterContext == null && basename !== "/") {
      path.pathname = path.pathname === "/" ? basename : (0,_remix_run_router__WEBPACK_IMPORTED_MODULE_1__.joinPaths)([basename, path.pathname]);
    }
    (!!options.replace ? navigator.replace : navigator.push)(path, options.state, options);
  }, [basename, navigator, routePathnamesJson, locationPathname, dataRouterContext]);
  return navigate;
}
const OutletContext = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createContext(null);

/**
 * Returns the context (if provided) for the child route at this level of the route
 * hierarchy.
 * @see https://reactrouter.com/v6/hooks/use-outlet-context
 */
function useOutletContext() {
  return react__WEBPACK_IMPORTED_MODULE_0__.useContext(OutletContext);
}

/**
 * Returns the element for the child route at this level of the route
 * hierarchy. Used internally by `<Outlet>` to render child routes.
 *
 * @see https://reactrouter.com/v6/hooks/use-outlet
 */
function useOutlet(context) {
  let outlet = react__WEBPACK_IMPORTED_MODULE_0__.useContext(RouteContext).outlet;
  if (outlet) {
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(OutletContext.Provider, {
      value: context
    }, outlet);
  }
  return outlet;
}

/**
 * Returns an object of key/value pairs of the dynamic params from the current
 * URL that were matched by the route path.
 *
 * @see https://reactrouter.com/v6/hooks/use-params
 */
function useParams() {
  let {
    matches
  } = react__WEBPACK_IMPORTED_MODULE_0__.useContext(RouteContext);
  let routeMatch = matches[matches.length - 1];
  return routeMatch ? routeMatch.params : {};
}

/**
 * Resolves the pathname of the given `to` value against the current location.
 *
 * @see https://reactrouter.com/v6/hooks/use-resolved-path
 */
function useResolvedPath(to, _temp2) {
  let {
    relative
  } = _temp2 === void 0 ? {} : _temp2;
  let {
    future
  } = react__WEBPACK_IMPORTED_MODULE_0__.useContext(NavigationContext);
  let {
    matches
  } = react__WEBPACK_IMPORTED_MODULE_0__.useContext(RouteContext);
  let {
    pathname: locationPathname
  } = useLocation();
  let routePathnamesJson = JSON.stringify((0,_remix_run_router__WEBPACK_IMPORTED_MODULE_1__.UNSAFE_getResolveToMatches)(matches, future.v7_relativeSplatPath));
  return react__WEBPACK_IMPORTED_MODULE_0__.useMemo(() => (0,_remix_run_router__WEBPACK_IMPORTED_MODULE_1__.resolveTo)(to, JSON.parse(routePathnamesJson), locationPathname, relative === "path"), [to, routePathnamesJson, locationPathname, relative]);
}

/**
 * Returns the element of the route that matched the current location, prepared
 * with the correct context to render the remainder of the route tree. Route
 * elements in the tree must render an `<Outlet>` to render their child route's
 * element.
 *
 * @see https://reactrouter.com/v6/hooks/use-routes
 */
function useRoutes(routes, locationArg) {
  return useRoutesImpl(routes, locationArg);
}

// Internal implementation with accept optional param for RouterProvider usage
function useRoutesImpl(routes, locationArg, dataRouterState, future) {
  !useInRouterContext() ?  true ? (0,_remix_run_router__WEBPACK_IMPORTED_MODULE_1__.UNSAFE_invariant)(false, // TODO: This error is probably because they somehow have 2 versions of the
  // router loaded. We can help them understand how to avoid that.
  "useRoutes() may be used only in the context of a <Router> component.") : 0 : void 0;
  let {
    navigator
  } = react__WEBPACK_IMPORTED_MODULE_0__.useContext(NavigationContext);
  let {
    matches: parentMatches
  } = react__WEBPACK_IMPORTED_MODULE_0__.useContext(RouteContext);
  let routeMatch = parentMatches[parentMatches.length - 1];
  let parentParams = routeMatch ? routeMatch.params : {};
  let parentPathname = routeMatch ? routeMatch.pathname : "/";
  let parentPathnameBase = routeMatch ? routeMatch.pathnameBase : "/";
  let parentRoute = routeMatch && routeMatch.route;
  if (true) {
    // You won't get a warning about 2 different <Routes> under a <Route>
    // without a trailing *, but this is a best-effort warning anyway since we
    // cannot even give the warning unless they land at the parent route.
    //
    // Example:
    //
    // <Routes>
    //   {/* This route path MUST end with /* because otherwise
    //       it will never match /blog/post/123 */}
    //   <Route path="blog" element={<Blog />} />
    //   <Route path="blog/feed" element={<BlogFeed />} />
    // </Routes>
    //
    // function Blog() {
    //   return (
    //     <Routes>
    //       <Route path="post/:id" element={<Post />} />
    //     </Routes>
    //   );
    // }
    let parentPath = parentRoute && parentRoute.path || "";
    warningOnce(parentPathname, !parentRoute || parentPath.endsWith("*"), "You rendered descendant <Routes> (or called `useRoutes()`) at " + ("\"" + parentPathname + "\" (under <Route path=\"" + parentPath + "\">) but the ") + "parent route path has no trailing \"*\". This means if you navigate " + "deeper, the parent won't match anymore and therefore the child " + "routes will never render.\n\n" + ("Please change the parent <Route path=\"" + parentPath + "\"> to <Route ") + ("path=\"" + (parentPath === "/" ? "*" : parentPath + "/*") + "\">."));
  }
  let locationFromContext = useLocation();
  let location;
  if (locationArg) {
    var _parsedLocationArg$pa;
    let parsedLocationArg = typeof locationArg === "string" ? (0,_remix_run_router__WEBPACK_IMPORTED_MODULE_1__.parsePath)(locationArg) : locationArg;
    !(parentPathnameBase === "/" || ((_parsedLocationArg$pa = parsedLocationArg.pathname) == null ? void 0 : _parsedLocationArg$pa.startsWith(parentPathnameBase))) ?  true ? (0,_remix_run_router__WEBPACK_IMPORTED_MODULE_1__.UNSAFE_invariant)(false, "When overriding the location using `<Routes location>` or `useRoutes(routes, location)`, " + "the location pathname must begin with the portion of the URL pathname that was " + ("matched by all parent routes. The current pathname base is \"" + parentPathnameBase + "\" ") + ("but pathname \"" + parsedLocationArg.pathname + "\" was given in the `location` prop.")) : 0 : void 0;
    location = parsedLocationArg;
  } else {
    location = locationFromContext;
  }
  let pathname = location.pathname || "/";
  let remainingPathname = pathname;
  if (parentPathnameBase !== "/") {
    // Determine the remaining pathname by removing the # of URL segments the
    // parentPathnameBase has, instead of removing based on character count.
    // This is because we can't guarantee that incoming/outgoing encodings/
    // decodings will match exactly.
    // We decode paths before matching on a per-segment basis with
    // decodeURIComponent(), but we re-encode pathnames via `new URL()` so they
    // match what `window.location.pathname` would reflect.  Those don't 100%
    // align when it comes to encoded URI characters such as % and &.
    //
    // So we may end up with:
    //   pathname:           "/descendant/a%25b/match"
    //   parentPathnameBase: "/descendant/a%b"
    //
    // And the direct substring removal approach won't work :/
    let parentSegments = parentPathnameBase.replace(/^\//, "").split("/");
    let segments = pathname.replace(/^\//, "").split("/");
    remainingPathname = "/" + segments.slice(parentSegments.length).join("/");
  }
  let matches = (0,_remix_run_router__WEBPACK_IMPORTED_MODULE_1__.matchRoutes)(routes, {
    pathname: remainingPathname
  });
  if (true) {
     true ? (0,_remix_run_router__WEBPACK_IMPORTED_MODULE_1__.UNSAFE_warning)(parentRoute || matches != null, "No routes matched location \"" + location.pathname + location.search + location.hash + "\" ") : 0;
     true ? (0,_remix_run_router__WEBPACK_IMPORTED_MODULE_1__.UNSAFE_warning)(matches == null || matches[matches.length - 1].route.element !== undefined || matches[matches.length - 1].route.Component !== undefined || matches[matches.length - 1].route.lazy !== undefined, "Matched leaf route at location \"" + location.pathname + location.search + location.hash + "\" " + "does not have an element or Component. This means it will render an <Outlet /> with a " + "null value by default resulting in an \"empty\" page.") : 0;
  }
  let renderedMatches = _renderMatches(matches && matches.map(match => Object.assign({}, match, {
    params: Object.assign({}, parentParams, match.params),
    pathname: (0,_remix_run_router__WEBPACK_IMPORTED_MODULE_1__.joinPaths)([parentPathnameBase,
    // Re-encode pathnames that were decoded inside matchRoutes
    navigator.encodeLocation ? navigator.encodeLocation(match.pathname).pathname : match.pathname]),
    pathnameBase: match.pathnameBase === "/" ? parentPathnameBase : (0,_remix_run_router__WEBPACK_IMPORTED_MODULE_1__.joinPaths)([parentPathnameBase,
    // Re-encode pathnames that were decoded inside matchRoutes
    navigator.encodeLocation ? navigator.encodeLocation(match.pathnameBase).pathname : match.pathnameBase])
  })), parentMatches, dataRouterState, future);

  // When a user passes in a `locationArg`, the associated routes need to
  // be wrapped in a new `LocationContext.Provider` in order for `useLocation`
  // to use the scoped location instead of the global location.
  if (locationArg && renderedMatches) {
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(LocationContext.Provider, {
      value: {
        location: _extends({
          pathname: "/",
          search: "",
          hash: "",
          state: null,
          key: "default"
        }, location),
        navigationType: _remix_run_router__WEBPACK_IMPORTED_MODULE_1__.Action.Pop
      }
    }, renderedMatches);
  }
  return renderedMatches;
}
function DefaultErrorComponent() {
  let error = useRouteError();
  let message = (0,_remix_run_router__WEBPACK_IMPORTED_MODULE_1__.isRouteErrorResponse)(error) ? error.status + " " + error.statusText : error instanceof Error ? error.message : JSON.stringify(error);
  let stack = error instanceof Error ? error.stack : null;
  let lightgrey = "rgba(200,200,200, 0.5)";
  let preStyles = {
    padding: "0.5rem",
    backgroundColor: lightgrey
  };
  let codeStyles = {
    padding: "2px 4px",
    backgroundColor: lightgrey
  };
  let devInfo = null;
  if (true) {
    console.error("Error handled by React Router default ErrorBoundary:", error);
    devInfo = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("p", null, "\uD83D\uDCBF Hey developer \uD83D\uDC4B"), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("p", null, "You can provide a way better UX than this when your app throws errors by providing your own ", /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("code", {
      style: codeStyles
    }, "ErrorBoundary"), " or", " ", /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("code", {
      style: codeStyles
    }, "errorElement"), " prop on your route."));
  }
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("h2", null, "Unexpected Application Error!"), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("h3", {
    style: {
      fontStyle: "italic"
    }
  }, message), stack ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("pre", {
    style: preStyles
  }, stack) : null, devInfo);
}
const defaultErrorElement = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(DefaultErrorComponent, null);
class RenderErrorBoundary extends react__WEBPACK_IMPORTED_MODULE_0__.Component {
  constructor(props) {
    super(props);
    this.state = {
      location: props.location,
      revalidation: props.revalidation,
      error: props.error
    };
  }
  static getDerivedStateFromError(error) {
    return {
      error: error
    };
  }
  static getDerivedStateFromProps(props, state) {
    // When we get into an error state, the user will likely click "back" to the
    // previous page that didn't have an error. Because this wraps the entire
    // application, that will have no effect--the error page continues to display.
    // This gives us a mechanism to recover from the error when the location changes.
    //
    // Whether we're in an error state or not, we update the location in state
    // so that when we are in an error state, it gets reset when a new location
    // comes in and the user recovers from the error.
    if (state.location !== props.location || state.revalidation !== "idle" && props.revalidation === "idle") {
      return {
        error: props.error,
        location: props.location,
        revalidation: props.revalidation
      };
    }

    // If we're not changing locations, preserve the location but still surface
    // any new errors that may come through. We retain the existing error, we do
    // this because the error provided from the app state may be cleared without
    // the location changing.
    return {
      error: props.error !== undefined ? props.error : state.error,
      location: state.location,
      revalidation: props.revalidation || state.revalidation
    };
  }
  componentDidCatch(error, errorInfo) {
    console.error("React Router caught the following error during render", error, errorInfo);
  }
  render() {
    return this.state.error !== undefined ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(RouteContext.Provider, {
      value: this.props.routeContext
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(RouteErrorContext.Provider, {
      value: this.state.error,
      children: this.props.component
    })) : this.props.children;
  }
}
function RenderedRoute(_ref) {
  let {
    routeContext,
    match,
    children
  } = _ref;
  let dataRouterContext = react__WEBPACK_IMPORTED_MODULE_0__.useContext(DataRouterContext);

  // Track how deep we got in our render pass to emulate SSR componentDidCatch
  // in a DataStaticRouter
  if (dataRouterContext && dataRouterContext.static && dataRouterContext.staticContext && (match.route.errorElement || match.route.ErrorBoundary)) {
    dataRouterContext.staticContext._deepestRenderedBoundaryId = match.route.id;
  }
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(RouteContext.Provider, {
    value: routeContext
  }, children);
}
function _renderMatches(matches, parentMatches, dataRouterState, future) {
  var _dataRouterState;
  if (parentMatches === void 0) {
    parentMatches = [];
  }
  if (dataRouterState === void 0) {
    dataRouterState = null;
  }
  if (future === void 0) {
    future = null;
  }
  if (matches == null) {
    var _future;
    if (!dataRouterState) {
      return null;
    }
    if (dataRouterState.errors) {
      // Don't bail if we have data router errors so we can render them in the
      // boundary.  Use the pre-matched (or shimmed) matches
      matches = dataRouterState.matches;
    } else if ((_future = future) != null && _future.v7_partialHydration && parentMatches.length === 0 && !dataRouterState.initialized && dataRouterState.matches.length > 0) {
      // Don't bail if we're initializing with partial hydration and we have
      // router matches.  That means we're actively running `patchRoutesOnNavigation`
      // so we should render down the partial matches to the appropriate
      // `HydrateFallback`.  We only do this if `parentMatches` is empty so it
      // only impacts the root matches for `RouterProvider` and no descendant
      // `<Routes>`
      matches = dataRouterState.matches;
    } else {
      return null;
    }
  }
  let renderedMatches = matches;

  // If we have data errors, trim matches to the highest error boundary
  let errors = (_dataRouterState = dataRouterState) == null ? void 0 : _dataRouterState.errors;
  if (errors != null) {
    let errorIndex = renderedMatches.findIndex(m => m.route.id && (errors == null ? void 0 : errors[m.route.id]) !== undefined);
    !(errorIndex >= 0) ?  true ? (0,_remix_run_router__WEBPACK_IMPORTED_MODULE_1__.UNSAFE_invariant)(false, "Could not find a matching route for errors on route IDs: " + Object.keys(errors).join(",")) : 0 : void 0;
    renderedMatches = renderedMatches.slice(0, Math.min(renderedMatches.length, errorIndex + 1));
  }

  // If we're in a partial hydration mode, detect if we need to render down to
  // a given HydrateFallback while we load the rest of the hydration data
  let renderFallback = false;
  let fallbackIndex = -1;
  if (dataRouterState && future && future.v7_partialHydration) {
    for (let i = 0; i < renderedMatches.length; i++) {
      let match = renderedMatches[i];
      // Track the deepest fallback up until the first route without data
      if (match.route.HydrateFallback || match.route.hydrateFallbackElement) {
        fallbackIndex = i;
      }
      if (match.route.id) {
        let {
          loaderData,
          errors
        } = dataRouterState;
        let needsToRunLoader = match.route.loader && loaderData[match.route.id] === undefined && (!errors || errors[match.route.id] === undefined);
        if (match.route.lazy || needsToRunLoader) {
          // We found the first route that's not ready to render (waiting on
          // lazy, or has a loader that hasn't run yet).  Flag that we need to
          // render a fallback and render up until the appropriate fallback
          renderFallback = true;
          if (fallbackIndex >= 0) {
            renderedMatches = renderedMatches.slice(0, fallbackIndex + 1);
          } else {
            renderedMatches = [renderedMatches[0]];
          }
          break;
        }
      }
    }
  }
  return renderedMatches.reduceRight((outlet, match, index) => {
    // Only data routers handle errors/fallbacks
    let error;
    let shouldRenderHydrateFallback = false;
    let errorElement = null;
    let hydrateFallbackElement = null;
    if (dataRouterState) {
      error = errors && match.route.id ? errors[match.route.id] : undefined;
      errorElement = match.route.errorElement || defaultErrorElement;
      if (renderFallback) {
        if (fallbackIndex < 0 && index === 0) {
          warningOnce("route-fallback", false, "No `HydrateFallback` element provided to render during initial hydration");
          shouldRenderHydrateFallback = true;
          hydrateFallbackElement = null;
        } else if (fallbackIndex === index) {
          shouldRenderHydrateFallback = true;
          hydrateFallbackElement = match.route.hydrateFallbackElement || null;
        }
      }
    }
    let matches = parentMatches.concat(renderedMatches.slice(0, index + 1));
    let getChildren = () => {
      let children;
      if (error) {
        children = errorElement;
      } else if (shouldRenderHydrateFallback) {
        children = hydrateFallbackElement;
      } else if (match.route.Component) {
        // Note: This is a de-optimized path since React won't re-use the
        // ReactElement since it's identity changes with each new
        // React.createElement call.  We keep this so folks can use
        // `<Route Component={...}>` in `<Routes>` but generally `Component`
        // usage is only advised in `RouterProvider` when we can convert it to
        // `element` ahead of time.
        children = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(match.route.Component, null);
      } else if (match.route.element) {
        children = match.route.element;
      } else {
        children = outlet;
      }
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(RenderedRoute, {
        match: match,
        routeContext: {
          outlet,
          matches,
          isDataRoute: dataRouterState != null
        },
        children: children
      });
    };
    // Only wrap in an error boundary within data router usages when we have an
    // ErrorBoundary/errorElement on this route.  Otherwise let it bubble up to
    // an ancestor ErrorBoundary/errorElement
    return dataRouterState && (match.route.ErrorBoundary || match.route.errorElement || index === 0) ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(RenderErrorBoundary, {
      location: dataRouterState.location,
      revalidation: dataRouterState.revalidation,
      component: errorElement,
      error: error,
      children: getChildren(),
      routeContext: {
        outlet: null,
        matches,
        isDataRoute: true
      }
    }) : getChildren();
  }, null);
}
var DataRouterHook = /*#__PURE__*/function (DataRouterHook) {
  DataRouterHook["UseBlocker"] = "useBlocker";
  DataRouterHook["UseRevalidator"] = "useRevalidator";
  DataRouterHook["UseNavigateStable"] = "useNavigate";
  return DataRouterHook;
}(DataRouterHook || {});
var DataRouterStateHook = /*#__PURE__*/function (DataRouterStateHook) {
  DataRouterStateHook["UseBlocker"] = "useBlocker";
  DataRouterStateHook["UseLoaderData"] = "useLoaderData";
  DataRouterStateHook["UseActionData"] = "useActionData";
  DataRouterStateHook["UseRouteError"] = "useRouteError";
  DataRouterStateHook["UseNavigation"] = "useNavigation";
  DataRouterStateHook["UseRouteLoaderData"] = "useRouteLoaderData";
  DataRouterStateHook["UseMatches"] = "useMatches";
  DataRouterStateHook["UseRevalidator"] = "useRevalidator";
  DataRouterStateHook["UseNavigateStable"] = "useNavigate";
  DataRouterStateHook["UseRouteId"] = "useRouteId";
  return DataRouterStateHook;
}(DataRouterStateHook || {});
function getDataRouterConsoleError(hookName) {
  return hookName + " must be used within a data router.  See https://reactrouter.com/v6/routers/picking-a-router.";
}
function useDataRouterContext(hookName) {
  let ctx = react__WEBPACK_IMPORTED_MODULE_0__.useContext(DataRouterContext);
  !ctx ?  true ? (0,_remix_run_router__WEBPACK_IMPORTED_MODULE_1__.UNSAFE_invariant)(false, getDataRouterConsoleError(hookName)) : 0 : void 0;
  return ctx;
}
function useDataRouterState(hookName) {
  let state = react__WEBPACK_IMPORTED_MODULE_0__.useContext(DataRouterStateContext);
  !state ?  true ? (0,_remix_run_router__WEBPACK_IMPORTED_MODULE_1__.UNSAFE_invariant)(false, getDataRouterConsoleError(hookName)) : 0 : void 0;
  return state;
}
function useRouteContext(hookName) {
  let route = react__WEBPACK_IMPORTED_MODULE_0__.useContext(RouteContext);
  !route ?  true ? (0,_remix_run_router__WEBPACK_IMPORTED_MODULE_1__.UNSAFE_invariant)(false, getDataRouterConsoleError(hookName)) : 0 : void 0;
  return route;
}

// Internal version with hookName-aware debugging
function useCurrentRouteId(hookName) {
  let route = useRouteContext(hookName);
  let thisRoute = route.matches[route.matches.length - 1];
  !thisRoute.route.id ?  true ? (0,_remix_run_router__WEBPACK_IMPORTED_MODULE_1__.UNSAFE_invariant)(false, hookName + " can only be used on routes that contain a unique \"id\"") : 0 : void 0;
  return thisRoute.route.id;
}

/**
 * Returns the ID for the nearest contextual route
 */
function useRouteId() {
  return useCurrentRouteId(DataRouterStateHook.UseRouteId);
}

/**
 * Returns the current navigation, defaulting to an "idle" navigation when
 * no navigation is in progress
 */
function useNavigation() {
  let state = useDataRouterState(DataRouterStateHook.UseNavigation);
  return state.navigation;
}

/**
 * Returns a revalidate function for manually triggering revalidation, as well
 * as the current state of any manual revalidations
 */
function useRevalidator() {
  let dataRouterContext = useDataRouterContext(DataRouterHook.UseRevalidator);
  let state = useDataRouterState(DataRouterStateHook.UseRevalidator);
  return react__WEBPACK_IMPORTED_MODULE_0__.useMemo(() => ({
    revalidate: dataRouterContext.router.revalidate,
    state: state.revalidation
  }), [dataRouterContext.router.revalidate, state.revalidation]);
}

/**
 * Returns the active route matches, useful for accessing loaderData for
 * parent/child routes or the route "handle" property
 */
function useMatches() {
  let {
    matches,
    loaderData
  } = useDataRouterState(DataRouterStateHook.UseMatches);
  return react__WEBPACK_IMPORTED_MODULE_0__.useMemo(() => matches.map(m => (0,_remix_run_router__WEBPACK_IMPORTED_MODULE_1__.UNSAFE_convertRouteMatchToUiMatch)(m, loaderData)), [matches, loaderData]);
}

/**
 * Returns the loader data for the nearest ancestor Route loader
 */
function useLoaderData() {
  let state = useDataRouterState(DataRouterStateHook.UseLoaderData);
  let routeId = useCurrentRouteId(DataRouterStateHook.UseLoaderData);
  if (state.errors && state.errors[routeId] != null) {
    console.error("You cannot `useLoaderData` in an errorElement (routeId: " + routeId + ")");
    return undefined;
  }
  return state.loaderData[routeId];
}

/**
 * Returns the loaderData for the given routeId
 */
function useRouteLoaderData(routeId) {
  let state = useDataRouterState(DataRouterStateHook.UseRouteLoaderData);
  return state.loaderData[routeId];
}

/**
 * Returns the action data for the nearest ancestor Route action
 */
function useActionData() {
  let state = useDataRouterState(DataRouterStateHook.UseActionData);
  let routeId = useCurrentRouteId(DataRouterStateHook.UseLoaderData);
  return state.actionData ? state.actionData[routeId] : undefined;
}

/**
 * Returns the nearest ancestor Route error, which could be a loader/action
 * error or a render error.  This is intended to be called from your
 * ErrorBoundary/errorElement to display a proper error message.
 */
function useRouteError() {
  var _state$errors;
  let error = react__WEBPACK_IMPORTED_MODULE_0__.useContext(RouteErrorContext);
  let state = useDataRouterState(DataRouterStateHook.UseRouteError);
  let routeId = useCurrentRouteId(DataRouterStateHook.UseRouteError);

  // If this was a render error, we put it in a RouteError context inside
  // of RenderErrorBoundary
  if (error !== undefined) {
    return error;
  }

  // Otherwise look for errors from our data router state
  return (_state$errors = state.errors) == null ? void 0 : _state$errors[routeId];
}

/**
 * Returns the happy-path data from the nearest ancestor `<Await />` value
 */
function useAsyncValue() {
  let value = react__WEBPACK_IMPORTED_MODULE_0__.useContext(AwaitContext);
  return value == null ? void 0 : value._data;
}

/**
 * Returns the error from the nearest ancestor `<Await />` value
 */
function useAsyncError() {
  let value = react__WEBPACK_IMPORTED_MODULE_0__.useContext(AwaitContext);
  return value == null ? void 0 : value._error;
}
let blockerId = 0;

/**
 * Allow the application to block navigations within the SPA and present the
 * user a confirmation dialog to confirm the navigation.  Mostly used to avoid
 * using half-filled form data.  This does not handle hard-reloads or
 * cross-origin navigations.
 */
function useBlocker(shouldBlock) {
  let {
    router,
    basename
  } = useDataRouterContext(DataRouterHook.UseBlocker);
  let state = useDataRouterState(DataRouterStateHook.UseBlocker);
  let [blockerKey, setBlockerKey] = react__WEBPACK_IMPORTED_MODULE_0__.useState("");
  let blockerFunction = react__WEBPACK_IMPORTED_MODULE_0__.useCallback(arg => {
    if (typeof shouldBlock !== "function") {
      return !!shouldBlock;
    }
    if (basename === "/") {
      return shouldBlock(arg);
    }

    // If they provided us a function and we've got an active basename, strip
    // it from the locations we expose to the user to match the behavior of
    // useLocation
    let {
      currentLocation,
      nextLocation,
      historyAction
    } = arg;
    return shouldBlock({
      currentLocation: _extends({}, currentLocation, {
        pathname: (0,_remix_run_router__WEBPACK_IMPORTED_MODULE_1__.stripBasename)(currentLocation.pathname, basename) || currentLocation.pathname
      }),
      nextLocation: _extends({}, nextLocation, {
        pathname: (0,_remix_run_router__WEBPACK_IMPORTED_MODULE_1__.stripBasename)(nextLocation.pathname, basename) || nextLocation.pathname
      }),
      historyAction
    });
  }, [basename, shouldBlock]);

  // This effect is in charge of blocker key assignment and deletion (which is
  // tightly coupled to the key)
  react__WEBPACK_IMPORTED_MODULE_0__.useEffect(() => {
    let key = String(++blockerId);
    setBlockerKey(key);
    return () => router.deleteBlocker(key);
  }, [router]);

  // This effect handles assigning the blockerFunction.  This is to handle
  // unstable blocker function identities, and happens only after the prior
  // effect so we don't get an orphaned blockerFunction in the router with a
  // key of "".  Until then we just have the IDLE_BLOCKER.
  react__WEBPACK_IMPORTED_MODULE_0__.useEffect(() => {
    if (blockerKey !== "") {
      router.getBlocker(blockerKey, blockerFunction);
    }
  }, [router, blockerKey, blockerFunction]);

  // Prefer the blocker from `state` not `router.state` since DataRouterContext
  // is memoized so this ensures we update on blocker state updates
  return blockerKey && state.blockers.has(blockerKey) ? state.blockers.get(blockerKey) : _remix_run_router__WEBPACK_IMPORTED_MODULE_1__.IDLE_BLOCKER;
}

/**
 * Stable version of useNavigate that is used when we are in the context of
 * a RouterProvider.
 */
function useNavigateStable() {
  let {
    router
  } = useDataRouterContext(DataRouterHook.UseNavigateStable);
  let id = useCurrentRouteId(DataRouterStateHook.UseNavigateStable);
  let activeRef = react__WEBPACK_IMPORTED_MODULE_0__.useRef(false);
  useIsomorphicLayoutEffect(() => {
    activeRef.current = true;
  });
  let navigate = react__WEBPACK_IMPORTED_MODULE_0__.useCallback(function (to, options) {
    if (options === void 0) {
      options = {};
    }
     true ? (0,_remix_run_router__WEBPACK_IMPORTED_MODULE_1__.UNSAFE_warning)(activeRef.current, navigateEffectWarning) : 0;

    // Short circuit here since if this happens on first render the navigate
    // is useless because we haven't wired up our router subscriber yet
    if (!activeRef.current) return;
    if (typeof to === "number") {
      router.navigate(to);
    } else {
      router.navigate(to, _extends({
        fromRouteId: id
      }, options));
    }
  }, [router, id]);
  return navigate;
}
const alreadyWarned$1 = {};
function warningOnce(key, cond, message) {
  if (!cond && !alreadyWarned$1[key]) {
    alreadyWarned$1[key] = true;
     true ? (0,_remix_run_router__WEBPACK_IMPORTED_MODULE_1__.UNSAFE_warning)(false, message) : 0;
  }
}

const alreadyWarned = {};
function warnOnce(key, message) {
  if ( true && !alreadyWarned[message]) {
    alreadyWarned[message] = true;
    console.warn(message);
  }
}
const logDeprecation = (flag, msg, link) => warnOnce(flag, "\u26A0\uFE0F React Router Future Flag Warning: " + msg + ". " + ("You can use the `" + flag + "` future flag to opt-in early. ") + ("For more information, see " + link + "."));
function logV6DeprecationWarnings(renderFuture, routerFuture) {
  if ((renderFuture == null ? void 0 : renderFuture.v7_startTransition) === undefined) {
    logDeprecation("v7_startTransition", "React Router will begin wrapping state updates in `React.startTransition` in v7", "https://reactrouter.com/v6/upgrading/future#v7_starttransition");
  }
  if ((renderFuture == null ? void 0 : renderFuture.v7_relativeSplatPath) === undefined && (!routerFuture || routerFuture.v7_relativeSplatPath === undefined)) {
    logDeprecation("v7_relativeSplatPath", "Relative route resolution within Splat routes is changing in v7", "https://reactrouter.com/v6/upgrading/future#v7_relativesplatpath");
  }
  if (routerFuture) {
    if (routerFuture.v7_fetcherPersist === undefined) {
      logDeprecation("v7_fetcherPersist", "The persistence behavior of fetchers is changing in v7", "https://reactrouter.com/v6/upgrading/future#v7_fetcherpersist");
    }
    if (routerFuture.v7_normalizeFormMethod === undefined) {
      logDeprecation("v7_normalizeFormMethod", "Casing of `formMethod` fields is being normalized to uppercase in v7", "https://reactrouter.com/v6/upgrading/future#v7_normalizeformmethod");
    }
    if (routerFuture.v7_partialHydration === undefined) {
      logDeprecation("v7_partialHydration", "`RouterProvider` hydration behavior is changing in v7", "https://reactrouter.com/v6/upgrading/future#v7_partialhydration");
    }
    if (routerFuture.v7_skipActionErrorRevalidation === undefined) {
      logDeprecation("v7_skipActionErrorRevalidation", "The revalidation behavior after 4xx/5xx `action` responses is changing in v7", "https://reactrouter.com/v6/upgrading/future#v7_skipactionerrorrevalidation");
    }
  }
}

/**
  Webpack + React 17 fails to compile on any of the following because webpack
  complains that `startTransition` doesn't exist in `React`:
  * import { startTransition } from "react"
  * import * as React from from "react";
    "startTransition" in React ? React.startTransition(() => setState()) : setState()
  * import * as React from from "react";
    "startTransition" in React ? React["startTransition"](() => setState()) : setState()

  Moving it to a constant such as the following solves the Webpack/React 17 issue:
  * import * as React from from "react";
    const START_TRANSITION = "startTransition";
    START_TRANSITION in React ? React[START_TRANSITION](() => setState()) : setState()

  However, that introduces webpack/terser minification issues in production builds
  in React 18 where minification/obfuscation ends up removing the call of
  React.startTransition entirely from the first half of the ternary.  Grabbing
  this exported reference once up front resolves that issue.

  See https://github.com/remix-run/react-router/issues/10579
*/
const START_TRANSITION = "startTransition";
const startTransitionImpl = react__WEBPACK_IMPORTED_MODULE_0__[START_TRANSITION];

/**
 * Given a Remix Router instance, render the appropriate UI
 */
function RouterProvider(_ref) {
  let {
    fallbackElement,
    router,
    future
  } = _ref;
  let [state, setStateImpl] = react__WEBPACK_IMPORTED_MODULE_0__.useState(router.state);
  let {
    v7_startTransition
  } = future || {};
  let setState = react__WEBPACK_IMPORTED_MODULE_0__.useCallback(newState => {
    if (v7_startTransition && startTransitionImpl) {
      startTransitionImpl(() => setStateImpl(newState));
    } else {
      setStateImpl(newState);
    }
  }, [setStateImpl, v7_startTransition]);

  // Need to use a layout effect here so we are subscribed early enough to
  // pick up on any render-driven redirects/navigations (useEffect/<Navigate>)
  react__WEBPACK_IMPORTED_MODULE_0__.useLayoutEffect(() => router.subscribe(setState), [router, setState]);
  react__WEBPACK_IMPORTED_MODULE_0__.useEffect(() => {
     true ? (0,_remix_run_router__WEBPACK_IMPORTED_MODULE_1__.UNSAFE_warning)(fallbackElement == null || !router.future.v7_partialHydration, "`<RouterProvider fallbackElement>` is deprecated when using " + "`v7_partialHydration`, use a `HydrateFallback` component instead") : 0;
    // Only log this once on initial mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  let navigator = react__WEBPACK_IMPORTED_MODULE_0__.useMemo(() => {
    return {
      createHref: router.createHref,
      encodeLocation: router.encodeLocation,
      go: n => router.navigate(n),
      push: (to, state, opts) => router.navigate(to, {
        state,
        preventScrollReset: opts == null ? void 0 : opts.preventScrollReset
      }),
      replace: (to, state, opts) => router.navigate(to, {
        replace: true,
        state,
        preventScrollReset: opts == null ? void 0 : opts.preventScrollReset
      })
    };
  }, [router]);
  let basename = router.basename || "/";
  let dataRouterContext = react__WEBPACK_IMPORTED_MODULE_0__.useMemo(() => ({
    router,
    navigator,
    static: false,
    basename
  }), [router, navigator, basename]);
  react__WEBPACK_IMPORTED_MODULE_0__.useEffect(() => logV6DeprecationWarnings(future, router.future), [router, future]);

  // The fragment and {null} here are important!  We need them to keep React 18's
  // useId happy when we are server-rendering since we may have a <script> here
  // containing the hydrated server-side staticContext (from StaticRouterProvider).
  // useId relies on the component tree structure to generate deterministic id's
  // so we need to ensure it remains the same on the client even though
  // we don't need the <script> tag
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(DataRouterContext.Provider, {
    value: dataRouterContext
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(DataRouterStateContext.Provider, {
    value: state
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(Router, {
    basename: basename,
    location: state.location,
    navigationType: state.historyAction,
    navigator: navigator,
    future: {
      v7_relativeSplatPath: router.future.v7_relativeSplatPath
    }
  }, state.initialized || router.future.v7_partialHydration ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(DataRoutes, {
    routes: router.routes,
    future: router.future,
    state: state
  }) : fallbackElement))), null);
}
function DataRoutes(_ref2) {
  let {
    routes,
    future,
    state
  } = _ref2;
  return useRoutesImpl(routes, undefined, state, future);
}
/**
 * A `<Router>` that stores all entries in memory.
 *
 * @see https://reactrouter.com/v6/router-components/memory-router
 */
function MemoryRouter(_ref3) {
  let {
    basename,
    children,
    initialEntries,
    initialIndex,
    future
  } = _ref3;
  let historyRef = react__WEBPACK_IMPORTED_MODULE_0__.useRef();
  if (historyRef.current == null) {
    historyRef.current = (0,_remix_run_router__WEBPACK_IMPORTED_MODULE_1__.createMemoryHistory)({
      initialEntries,
      initialIndex,
      v5Compat: true
    });
  }
  let history = historyRef.current;
  let [state, setStateImpl] = react__WEBPACK_IMPORTED_MODULE_0__.useState({
    action: history.action,
    location: history.location
  });
  let {
    v7_startTransition
  } = future || {};
  let setState = react__WEBPACK_IMPORTED_MODULE_0__.useCallback(newState => {
    v7_startTransition && startTransitionImpl ? startTransitionImpl(() => setStateImpl(newState)) : setStateImpl(newState);
  }, [setStateImpl, v7_startTransition]);
  react__WEBPACK_IMPORTED_MODULE_0__.useLayoutEffect(() => history.listen(setState), [history, setState]);
  react__WEBPACK_IMPORTED_MODULE_0__.useEffect(() => logV6DeprecationWarnings(future), [future]);
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(Router, {
    basename: basename,
    children: children,
    location: state.location,
    navigationType: state.action,
    navigator: history,
    future: future
  });
}
/**
 * Changes the current location.
 *
 * Note: This API is mostly useful in React.Component subclasses that are not
 * able to use hooks. In functional components, we recommend you use the
 * `useNavigate` hook instead.
 *
 * @see https://reactrouter.com/v6/components/navigate
 */
function Navigate(_ref4) {
  let {
    to,
    replace,
    state,
    relative
  } = _ref4;
  !useInRouterContext() ?  true ? (0,_remix_run_router__WEBPACK_IMPORTED_MODULE_1__.UNSAFE_invariant)(false, // TODO: This error is probably because they somehow have 2 versions of
  // the router loaded. We can help them understand how to avoid that.
  "<Navigate> may be used only in the context of a <Router> component.") : 0 : void 0;
  let {
    future,
    static: isStatic
  } = react__WEBPACK_IMPORTED_MODULE_0__.useContext(NavigationContext);
   true ? (0,_remix_run_router__WEBPACK_IMPORTED_MODULE_1__.UNSAFE_warning)(!isStatic, "<Navigate> must not be used on the initial render in a <StaticRouter>. " + "This is a no-op, but you should modify your code so the <Navigate> is " + "only ever rendered in response to some user interaction or state change.") : 0;
  let {
    matches
  } = react__WEBPACK_IMPORTED_MODULE_0__.useContext(RouteContext);
  let {
    pathname: locationPathname
  } = useLocation();
  let navigate = useNavigate();

  // Resolve the path outside of the effect so that when effects run twice in
  // StrictMode they navigate to the same place
  let path = (0,_remix_run_router__WEBPACK_IMPORTED_MODULE_1__.resolveTo)(to, (0,_remix_run_router__WEBPACK_IMPORTED_MODULE_1__.UNSAFE_getResolveToMatches)(matches, future.v7_relativeSplatPath), locationPathname, relative === "path");
  let jsonPath = JSON.stringify(path);
  react__WEBPACK_IMPORTED_MODULE_0__.useEffect(() => navigate(JSON.parse(jsonPath), {
    replace,
    state,
    relative
  }), [navigate, jsonPath, relative, replace, state]);
  return null;
}
/**
 * Renders the child route's element, if there is one.
 *
 * @see https://reactrouter.com/v6/components/outlet
 */
function Outlet(props) {
  return useOutlet(props.context);
}
/**
 * Declares an element that should be rendered at a certain URL path.
 *
 * @see https://reactrouter.com/v6/components/route
 */
function Route(_props) {
   true ? (0,_remix_run_router__WEBPACK_IMPORTED_MODULE_1__.UNSAFE_invariant)(false, "A <Route> is only ever to be used as the child of <Routes> element, " + "never rendered directly. Please wrap your <Route> in a <Routes>.") : 0 ;
}
/**
 * Provides location context for the rest of the app.
 *
 * Note: You usually won't render a `<Router>` directly. Instead, you'll render a
 * router that is more specific to your environment such as a `<BrowserRouter>`
 * in web browsers or a `<StaticRouter>` for server rendering.
 *
 * @see https://reactrouter.com/v6/router-components/router
 */
function Router(_ref5) {
  let {
    basename: basenameProp = "/",
    children = null,
    location: locationProp,
    navigationType = _remix_run_router__WEBPACK_IMPORTED_MODULE_1__.Action.Pop,
    navigator,
    static: staticProp = false,
    future
  } = _ref5;
  !!useInRouterContext() ?  true ? (0,_remix_run_router__WEBPACK_IMPORTED_MODULE_1__.UNSAFE_invariant)(false, "You cannot render a <Router> inside another <Router>." + " You should never have more than one in your app.") : 0 : void 0;

  // Preserve trailing slashes on basename, so we can let the user control
  // the enforcement of trailing slashes throughout the app
  let basename = basenameProp.replace(/^\/*/, "/");
  let navigationContext = react__WEBPACK_IMPORTED_MODULE_0__.useMemo(() => ({
    basename,
    navigator,
    static: staticProp,
    future: _extends({
      v7_relativeSplatPath: false
    }, future)
  }), [basename, future, navigator, staticProp]);
  if (typeof locationProp === "string") {
    locationProp = (0,_remix_run_router__WEBPACK_IMPORTED_MODULE_1__.parsePath)(locationProp);
  }
  let {
    pathname = "/",
    search = "",
    hash = "",
    state = null,
    key = "default"
  } = locationProp;
  let locationContext = react__WEBPACK_IMPORTED_MODULE_0__.useMemo(() => {
    let trailingPathname = (0,_remix_run_router__WEBPACK_IMPORTED_MODULE_1__.stripBasename)(pathname, basename);
    if (trailingPathname == null) {
      return null;
    }
    return {
      location: {
        pathname: trailingPathname,
        search,
        hash,
        state,
        key
      },
      navigationType
    };
  }, [basename, pathname, search, hash, state, key, navigationType]);
   true ? (0,_remix_run_router__WEBPACK_IMPORTED_MODULE_1__.UNSAFE_warning)(locationContext != null, "<Router basename=\"" + basename + "\"> is not able to match the URL " + ("\"" + pathname + search + hash + "\" because it does not start with the ") + "basename, so the <Router> won't render anything.") : 0;
  if (locationContext == null) {
    return null;
  }
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(NavigationContext.Provider, {
    value: navigationContext
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(LocationContext.Provider, {
    children: children,
    value: locationContext
  }));
}
/**
 * A container for a nested tree of `<Route>` elements that renders the branch
 * that best matches the current location.
 *
 * @see https://reactrouter.com/v6/components/routes
 */
function Routes(_ref6) {
  let {
    children,
    location
  } = _ref6;
  return useRoutes(createRoutesFromChildren(children), location);
}
/**
 * Component to use for rendering lazily loaded data from returning defer()
 * in a loader function
 */
function Await(_ref7) {
  let {
    children,
    errorElement,
    resolve
  } = _ref7;
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(AwaitErrorBoundary, {
    resolve: resolve,
    errorElement: errorElement
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(ResolveAwait, null, children));
}
var AwaitRenderStatus = /*#__PURE__*/function (AwaitRenderStatus) {
  AwaitRenderStatus[AwaitRenderStatus["pending"] = 0] = "pending";
  AwaitRenderStatus[AwaitRenderStatus["success"] = 1] = "success";
  AwaitRenderStatus[AwaitRenderStatus["error"] = 2] = "error";
  return AwaitRenderStatus;
}(AwaitRenderStatus || {});
const neverSettledPromise = new Promise(() => {});
class AwaitErrorBoundary extends react__WEBPACK_IMPORTED_MODULE_0__.Component {
  constructor(props) {
    super(props);
    this.state = {
      error: null
    };
  }
  static getDerivedStateFromError(error) {
    return {
      error
    };
  }
  componentDidCatch(error, errorInfo) {
    console.error("<Await> caught the following error during render", error, errorInfo);
  }
  render() {
    let {
      children,
      errorElement,
      resolve
    } = this.props;
    let promise = null;
    let status = AwaitRenderStatus.pending;
    if (!(resolve instanceof Promise)) {
      // Didn't get a promise - provide as a resolved promise
      status = AwaitRenderStatus.success;
      promise = Promise.resolve();
      Object.defineProperty(promise, "_tracked", {
        get: () => true
      });
      Object.defineProperty(promise, "_data", {
        get: () => resolve
      });
    } else if (this.state.error) {
      // Caught a render error, provide it as a rejected promise
      status = AwaitRenderStatus.error;
      let renderError = this.state.error;
      promise = Promise.reject().catch(() => {}); // Avoid unhandled rejection warnings
      Object.defineProperty(promise, "_tracked", {
        get: () => true
      });
      Object.defineProperty(promise, "_error", {
        get: () => renderError
      });
    } else if (resolve._tracked) {
      // Already tracked promise - check contents
      promise = resolve;
      status = "_error" in promise ? AwaitRenderStatus.error : "_data" in promise ? AwaitRenderStatus.success : AwaitRenderStatus.pending;
    } else {
      // Raw (untracked) promise - track it
      status = AwaitRenderStatus.pending;
      Object.defineProperty(resolve, "_tracked", {
        get: () => true
      });
      promise = resolve.then(data => Object.defineProperty(resolve, "_data", {
        get: () => data
      }), error => Object.defineProperty(resolve, "_error", {
        get: () => error
      }));
    }
    if (status === AwaitRenderStatus.error && promise._error instanceof _remix_run_router__WEBPACK_IMPORTED_MODULE_1__.AbortedDeferredError) {
      // Freeze the UI by throwing a never resolved promise
      throw neverSettledPromise;
    }
    if (status === AwaitRenderStatus.error && !errorElement) {
      // No errorElement, throw to the nearest route-level error boundary
      throw promise._error;
    }
    if (status === AwaitRenderStatus.error) {
      // Render via our errorElement
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(AwaitContext.Provider, {
        value: promise,
        children: errorElement
      });
    }
    if (status === AwaitRenderStatus.success) {
      // Render children with resolved value
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(AwaitContext.Provider, {
        value: promise,
        children: children
      });
    }

    // Throw to the suspense boundary
    throw promise;
  }
}

/**
 * @private
 * Indirection to leverage useAsyncValue for a render-prop API on `<Await>`
 */
function ResolveAwait(_ref8) {
  let {
    children
  } = _ref8;
  let data = useAsyncValue();
  let toRender = typeof children === "function" ? children(data) : children;
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, toRender);
}

///////////////////////////////////////////////////////////////////////////////
// UTILS
///////////////////////////////////////////////////////////////////////////////

/**
 * Creates a route config from a React "children" object, which is usually
 * either a `<Route>` element or an array of them. Used internally by
 * `<Routes>` to create a route config from its children.
 *
 * @see https://reactrouter.com/v6/utils/create-routes-from-children
 */
function createRoutesFromChildren(children, parentPath) {
  if (parentPath === void 0) {
    parentPath = [];
  }
  let routes = [];
  react__WEBPACK_IMPORTED_MODULE_0__.Children.forEach(children, (element, index) => {
    if (! /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.isValidElement(element)) {
      // Ignore non-elements. This allows people to more easily inline
      // conditionals in their route config.
      return;
    }
    let treePath = [...parentPath, index];
    if (element.type === react__WEBPACK_IMPORTED_MODULE_0__.Fragment) {
      // Transparently support React.Fragment and its children.
      routes.push.apply(routes, createRoutesFromChildren(element.props.children, treePath));
      return;
    }
    !(element.type === Route) ?  true ? (0,_remix_run_router__WEBPACK_IMPORTED_MODULE_1__.UNSAFE_invariant)(false, "[" + (typeof element.type === "string" ? element.type : element.type.name) + "] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>") : 0 : void 0;
    !(!element.props.index || !element.props.children) ?  true ? (0,_remix_run_router__WEBPACK_IMPORTED_MODULE_1__.UNSAFE_invariant)(false, "An index route cannot have child routes.") : 0 : void 0;
    let route = {
      id: element.props.id || treePath.join("-"),
      caseSensitive: element.props.caseSensitive,
      element: element.props.element,
      Component: element.props.Component,
      index: element.props.index,
      path: element.props.path,
      loader: element.props.loader,
      action: element.props.action,
      errorElement: element.props.errorElement,
      ErrorBoundary: element.props.ErrorBoundary,
      hasErrorBoundary: element.props.ErrorBoundary != null || element.props.errorElement != null,
      shouldRevalidate: element.props.shouldRevalidate,
      handle: element.props.handle,
      lazy: element.props.lazy
    };
    if (element.props.children) {
      route.children = createRoutesFromChildren(element.props.children, treePath);
    }
    routes.push(route);
  });
  return routes;
}

/**
 * Renders the result of `matchRoutes()` into a React element.
 */
function renderMatches(matches) {
  return _renderMatches(matches);
}

function mapRouteProperties(route) {
  let updates = {
    // Note: this check also occurs in createRoutesFromChildren so update
    // there if you change this -- please and thank you!
    hasErrorBoundary: route.ErrorBoundary != null || route.errorElement != null
  };
  if (route.Component) {
    if (true) {
      if (route.element) {
         true ? (0,_remix_run_router__WEBPACK_IMPORTED_MODULE_1__.UNSAFE_warning)(false, "You should not include both `Component` and `element` on your route - " + "`Component` will be used.") : 0;
      }
    }
    Object.assign(updates, {
      element: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(route.Component),
      Component: undefined
    });
  }
  if (route.HydrateFallback) {
    if (true) {
      if (route.hydrateFallbackElement) {
         true ? (0,_remix_run_router__WEBPACK_IMPORTED_MODULE_1__.UNSAFE_warning)(false, "You should not include both `HydrateFallback` and `hydrateFallbackElement` on your route - " + "`HydrateFallback` will be used.") : 0;
      }
    }
    Object.assign(updates, {
      hydrateFallbackElement: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(route.HydrateFallback),
      HydrateFallback: undefined
    });
  }
  if (route.ErrorBoundary) {
    if (true) {
      if (route.errorElement) {
         true ? (0,_remix_run_router__WEBPACK_IMPORTED_MODULE_1__.UNSAFE_warning)(false, "You should not include both `ErrorBoundary` and `errorElement` on your route - " + "`ErrorBoundary` will be used.") : 0;
      }
    }
    Object.assign(updates, {
      errorElement: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement(route.ErrorBoundary),
      ErrorBoundary: undefined
    });
  }
  return updates;
}
function createMemoryRouter(routes, opts) {
  return (0,_remix_run_router__WEBPACK_IMPORTED_MODULE_1__.createRouter)({
    basename: opts == null ? void 0 : opts.basename,
    future: _extends({}, opts == null ? void 0 : opts.future, {
      v7_prependBasename: true
    }),
    history: (0,_remix_run_router__WEBPACK_IMPORTED_MODULE_1__.createMemoryHistory)({
      initialEntries: opts == null ? void 0 : opts.initialEntries,
      initialIndex: opts == null ? void 0 : opts.initialIndex
    }),
    hydrationData: opts == null ? void 0 : opts.hydrationData,
    routes,
    mapRouteProperties,
    dataStrategy: opts == null ? void 0 : opts.dataStrategy,
    patchRoutesOnNavigation: opts == null ? void 0 : opts.patchRoutesOnNavigation
  }).initialize();
}


//# sourceMappingURL=index.js.map


/***/ }),

/***/ "@wordpress/dom-ready":
/*!**********************************!*\
  !*** external ["wp","domReady"] ***!
  \**********************************/
/***/ ((module) => {

"use strict";
module.exports = window["wp"]["domReady"];

/***/ }),

/***/ "@wordpress/hooks":
/*!*******************************!*\
  !*** external ["wp","hooks"] ***!
  \*******************************/
/***/ ((module) => {

"use strict";
module.exports = window["wp"]["hooks"];

/***/ }),

/***/ "@wordpress/html-entities":
/*!**************************************!*\
  !*** external ["wp","htmlEntities"] ***!
  \**************************************/
/***/ ((module) => {

"use strict";
module.exports = window["wp"]["htmlEntities"];

/***/ }),

/***/ "@wordpress/i18n":
/*!******************************!*\
  !*** external ["wp","i18n"] ***!
  \******************************/
/***/ ((module) => {

"use strict";
module.exports = window["wp"]["i18n"];

/***/ }),

/***/ "jquery":
/*!*************************!*\
  !*** external "jQuery" ***!
  \*************************/
/***/ ((module) => {

"use strict";
module.exports = window["jQuery"];

/***/ }),

/***/ "moment":
/*!*************************!*\
  !*** external "moment" ***!
  \*************************/
/***/ ((module) => {

"use strict";
module.exports = window["moment"];

/***/ }),

/***/ "react":
/*!************************!*\
  !*** external "React" ***!
  \************************/
/***/ ((module) => {

"use strict";
module.exports = window["React"];

/***/ }),

/***/ "react-dom":
/*!***************************!*\
  !*** external "ReactDOM" ***!
  \***************************/
/***/ ((module) => {

"use strict";
module.exports = window["ReactDOM"];

/***/ }),

/***/ "react/jsx-runtime":
/*!**********************************!*\
  !*** external "ReactJSXRuntime" ***!
  \**********************************/
/***/ ((module) => {

"use strict";
module.exports = window["ReactJSXRuntime"];

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	(() => {
/******/ 		// getDefaultExport function for compatibility with non-harmony modules
/******/ 		__webpack_require__.n = (module) => {
/******/ 			var getter = module && module.__esModule ?
/******/ 				() => (module['default']) :
/******/ 				() => (module);
/******/ 			__webpack_require__.d(getter, { a: getter });
/******/ 			return getter;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/global */
/******/ 	(() => {
/******/ 		__webpack_require__.g = (function() {
/******/ 			if (typeof globalThis === 'object') return globalThis;
/******/ 			try {
/******/ 				return this || new Function('return this')();
/******/ 			} catch (e) {
/******/ 				if (typeof window === 'object') return window;
/******/ 			}
/******/ 		})();
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/************************************************************************/
var __webpack_exports__ = {};
// This entry needs to be wrapped in an IIFE because it needs to be in strict mode.
(() => {
"use strict";
/*!*************************************!*\
  !*** ./dev_storeengine/frontend.js ***!
  \*************************************/
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _wordpress_dom_ready__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/dom-ready */ "@wordpress/dom-ready");
/* harmony import */ var _wordpress_dom_ready__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_dom_ready__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _Utils_helper__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @Utils/helper */ "./dev_storeengine/utils/helper.js");
/* harmony import */ var _Utils_ssr__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @Utils/ssr */ "./dev_storeengine/utils/ssr.js");
/* harmony import */ var _Frontend_SingleProductVariation__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @Frontend/SingleProductVariation */ "./dev_storeengine/frontend/SingleProductVariation.js");
/* harmony import */ var _Frontend_SingleProductToggle__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @Frontend/SingleProductToggle */ "./dev_storeengine/frontend/SingleProductToggle.js");
/* harmony import */ var _Frontend_cart_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @Frontend/cart.js */ "./dev_storeengine/frontend/cart.js");
/* harmony import */ var _Frontend_checkout__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @Frontend/checkout */ "./dev_storeengine/frontend/checkout.js");
/* harmony import */ var _Frontend_stripe__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @Frontend/stripe */ "./dev_storeengine/frontend/stripe.js");
/* harmony import */ var _mini_cart_drawer__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./mini-cart/drawer */ "./dev_storeengine/mini-cart/drawer.js");
/* harmony import */ var _pixel_integrations__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./pixel-integrations */ "./dev_storeengine/pixel-integrations/index.ts");
/* harmony import */ var _assets_scss_frontend_scss__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../assets/scss/frontend.scss */ "./assets/scss/frontend.scss");











_wordpress_dom_ready__WEBPACK_IMPORTED_MODULE_0___default()(() => {
  if ((0,_Utils_helper__WEBPACK_IMPORTED_MODULE_1__.getSeGlobal)('settings.analytics', false)) {
    (0,_pixel_integrations__WEBPACK_IMPORTED_MODULE_9__.initPixelIntegrations)();
  }
  (0,_Utils_ssr__WEBPACK_IMPORTED_MODULE_2__.priceTypeHandler)();
  (0,_Utils_ssr__WEBPACK_IMPORTED_MODULE_2__.StoreEngineLoopPriceDropdown)();
  (0,_Utils_ssr__WEBPACK_IMPORTED_MODULE_2__.QtyInputHandler)();
  (0,_Frontend_cart_js__WEBPACK_IMPORTED_MODULE_5__.addToCartAjaxFormHandler)();
  (0,_Frontend_cart_js__WEBPACK_IMPORTED_MODULE_5__.updateCartAjaxFormHandler)();
  (0,_Frontend_cart_js__WEBPACK_IMPORTED_MODULE_5__.removeFromCartAjaxHandler)();
  (0,_Frontend_cart_js__WEBPACK_IMPORTED_MODULE_5__.handleCartRefresh)();
  (0,_Utils_ssr__WEBPACK_IMPORTED_MODULE_2__.couponAjaxFormHandler)();
  (0,_Utils_ssr__WEBPACK_IMPORTED_MODULE_2__.couponRemoveAjaxFormHandler)();
  (0,_Frontend_checkout__WEBPACK_IMPORTED_MODULE_6__["default"])();
  (0,_Frontend_checkout__WEBPACK_IMPORTED_MODULE_6__.sameAsShippingAddress)();
  (0,_Utils_ssr__WEBPACK_IMPORTED_MODULE_2__.togglePassword)();
  (0,_Utils_ssr__WEBPACK_IMPORTED_MODULE_2__.storeengineLogin)();
  (0,_Utils_ssr__WEBPACK_IMPORTED_MODULE_2__.toggleAddressForm)();
  (0,_Utils_ssr__WEBPACK_IMPORTED_MODULE_2__.StoreEngineFormAddress)();
  (0,_Frontend_SingleProductVariation__WEBPACK_IMPORTED_MODULE_3__["default"])();
  (0,_Utils_ssr__WEBPACK_IMPORTED_MODULE_2__.singleProductCommentRating)();
  (0,_Utils_ssr__WEBPACK_IMPORTED_MODULE_2__.storeengineArchiveProductFilter)();
  (0,_Frontend_stripe__WEBPACK_IMPORTED_MODULE_7__.stripeAddPaymentMethod)();
  (0,_Utils_ssr__WEBPACK_IMPORTED_MODULE_2__.HandleNoticeAlerts)();
  (0,_Utils_ssr__WEBPACK_IMPORTED_MODULE_2__.ConvertTimestamps)();
  (0,_Utils_ssr__WEBPACK_IMPORTED_MODULE_2__.DropdownToggleMenu)();
  (0,_Utils_ssr__WEBPACK_IMPORTED_MODULE_2__.UserConfirmAction)();
  (0,_Utils_ssr__WEBPACK_IMPORTED_MODULE_2__.maskedKeyPreview)();
  (0,_Utils_ssr__WEBPACK_IMPORTED_MODULE_2__.handleCopyContentButton)();
  (0,_Utils_ssr__WEBPACK_IMPORTED_MODULE_2__.handleReferralCopyButton)();
  (0,_mini_cart_drawer__WEBPACK_IMPORTED_MODULE_8__["default"])();
  (0,_Frontend_SingleProductToggle__WEBPACK_IMPORTED_MODULE_4__["default"])();
});
})();

/******/ })()
;
//# sourceMappingURL=frontend.1.7.4.js.map