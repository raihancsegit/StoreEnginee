import $ from 'jquery';

const hidden = { visibility: 'hidden', opacity: '0', height: '0' };
const visible = { visibility: '', opacity: '', height: '' };

/**
 * WCTokenizationForm class.
 * @type {(target: JQuery) => void}
 */
const TokenizationForm = function ( $target ) {
	this.$target = $target;
	this.$formWrap = $target.closest( '.storeengine-payment-box' );

	// Params.
	this.params = {
		is_registration_required: false,
		is_logged_in: false,
		...( StoreEngineGlobal?.tokenization_data || {} ),
	};

	// Bind functions to this.
	this.onDisplay = this.onDisplay.bind( this );
	this.hideForm = this.hideForm.bind( this );
	this.showForm = this.showForm.bind( this );
	this.showSaveNewCheckbox = this.showSaveNewCheckbox.bind( this );
	this.hideSaveNewCheckbox = this.hideSaveNewCheckbox.bind( this );

	// When a radio button is changed, make sure to show/hide our new CC info area.
	this.$target.on(
		'click change',
		':input.storeengine-saved-payment-methods-token-input',
		{ tokenizationForm: this },
		this.onTokenChange
	);

	// OR if create account is checked.
	$( 'input#createaccount' ).on(
		'change',
		{ tokenizationForm: this },
		this.onCreateAccountChange
	);

	// First display.
	this.onDisplay();
};

TokenizationForm.prototype.onDisplay = function () {
	// Make sure a radio button is selected if there is no is_default for this payment method..
	if (
		0 ===
		$(
			':input.storeengine-saved-payment-methods-token-input:checked',
			this.$target
		).length
	) {
		$(
			':input.storeengine-saved-payment-methods-token-input:last',
			this.$target
		).prop( 'checked', true );
	}

	// Don't show the "use new" radio button if we only have one method..
	if ( 0 === this.$target.data( 'count' ) ) {
		$( '.storeengine-saved-payment-methods-new', this.$target ).remove();
	}

	// Hide "save card" if "Create Account" is not checked and registration is not forced.
	const createAccountElement = $( 'input#createaccount' );
	const hasCreateAccountCheckbox = 0 < createAccountElement.length;
	const createAccount =
		hasCreateAccountCheckbox && createAccountElement.is( ':checked' );

	if (
		createAccount ||
		this.params.is_logged_in ||
		this.params.is_registration_required
	) {
		this.showSaveNewCheckbox();
	} else {
		this.hideSaveNewCheckbox();
	}

	// Trigger change event
	$(
		':input.storeengine-saved-payment-methods-token-input:checked',
		this.$target
	).trigger( 'change' );
};

TokenizationForm.prototype.onTokenChange = function ( event ) {
	if ( 'new' === $( this ).val() ) {
		event.data.tokenizationForm.showForm();
		event.data.tokenizationForm.showSaveNewCheckbox();
	} else {
		event.data.tokenizationForm.hideForm();
		event.data.tokenizationForm.hideSaveNewCheckbox();
	}
};

TokenizationForm.prototype.onCreateAccountChange = function ( event ) {
	if ( $( this ).is( ':checked' ) ) {
		event.data.tokenizationForm.showSaveNewCheckbox();
	} else {
		event.data.tokenizationForm.hideSaveNewCheckbox();
	}
};

TokenizationForm.prototype.hideForm = function () {
	$( '.storeengine-payment-form', this.$formWrap )
		.removeClass( 'storeengine-mt-4' )
		.css( hidden );
};

TokenizationForm.prototype.showForm = function () {
	$( '.storeengine-payment-form', this.$formWrap )
		.addClass( 'storeengine-mt-4' )
		.css( visible );
};

TokenizationForm.prototype.hideSaveNewCheckbox = function () {
	$( '.storeengine-save-new-payment-method--wrapper', this.$formWrap ).css( {
		display: 'none',
	} );
};

TokenizationForm.prototype.showSaveNewCheckbox = function () {
	$( '.storeengine-save-new-payment-method--wrapper', this.$formWrap ).css( {
		display: '',
	} );
};

export default TokenizationForm;
