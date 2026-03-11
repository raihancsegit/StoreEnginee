export const getProductInitialValues = ( ID = null, data = {} ) => {
	const schema = {
		title: '',
		content: '',
		excerpt: '',
		status: 'draft',
		quantity: '',
		prices: [],
		integrations: [],
		storeengine_product_category: [],
		storeengine_product_tag: [],
		storeengine_product_template: [],
		variants: [],
		attributes: [],
		featured_media: 0,
		meta: {
			_storeengine_product_gallery_ids: [],
			_storeengine_product_downloadable_files: [],
			_storeengine_product_shipping_type: 'digital',
			_storeengine_product_description_editor_type: 'classic',
			_storeengine_product_physical_weight: '',
			_storeengine_product_physical_weight_unit: 'g',
			_storeengine_product_digital_auto_complete: true,
			_storeengine_product_download_type: 'instant',
			_storeengine_product_enable_license_creation: true,
			_storeengine_crosssell_ids: [],
			_storeengine_upsell_ids: [],
			_storeengine_product_hide: false,
			_storeengine_paddle_tax_category: '',
			_storeengine_product_purchase_redirect_type: 'default',
			_storeengine_product_purchase_redirect_url: '',
		},
	};

	if ( ID && data && data.length ) {
		data = data.filter(
			( item ) => parseInt( item.id ) === parseInt( ID )
		);
		const {
			id,
			title,
			content,
			status,
			excerpt,
			link,
			quantity,
			prices,
			attributes,
			variants,
			integrations,
			storeengine_product_template,
			storeengine_product_category,
			storeengine_product_tag,
			featured_media,
			meta,
		} = data[ 0 ];

		return {
			id,
			title: title?.raw,
			content: content.raw,
			excerpt: excerpt.raw,
			status,
			quantity,
			link,
			attributes,
			variants,
			storeengine_product_template,
			prices,
			integrations: integrations ?? [],
			storeengine_product_category: storeengine_product_category ?? [],
			storeengine_product_tag,
			featured_media: featured_media ? featured_media : 0,
			meta: {
				_storeengine_product_hide: meta?._storeengine_product_hide,
				_storeengine_product_description_editor_type:
					meta?._storeengine_product_description_editor_type,
				_storeengine_product_downloadable_files:
					meta?._storeengine_product_downloadable_files ?? [],
				_storeengine_product_gallery_ids:
					meta?._storeengine_product_gallery_ids,
				_storeengine_product_shipping_type:
					meta?._storeengine_product_shipping_type,
				_storeengine_product_physical_weight:
					meta?._storeengine_product_physical_weight,
				_storeengine_product_physical_weight_unit:
					meta?._storeengine_product_physical_weight_unit,
				_storeengine_product_digital_auto_complete:
					meta?._storeengine_product_digital_auto_complete,
				_storeengine_product_download_type:
					meta?._storeengine_product_download_type,
				_storeengine_product_enable_license_creation:
					meta?._storeengine_product_enable_license_creation,
				_storeengine_crosssell_ids:
					meta._storeengine_crosssell_ids ?? [],
				_storeengine_upsell_ids: meta._storeengine_upsell_ids ?? [],
				_storeengine_paddle_tax_category:
					meta._storeengine_paddle_tax_category ?? '',
				_storeengine_product_purchase_redirect_type:
					meta._storeengine_product_purchase_redirect_type ?? '',
				_storeengine_product_purchase_redirect_url:
					meta._storeengine_product_purchase_redirect_url ?? '',
			},
		};
	}
	return schema;
};
