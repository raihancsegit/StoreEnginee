export const getAttributesInitialValues = ( ID = null, data = {} ) => {
	const schema = {
		attribute_name: '',
		attribute_label: '',
		attribute_orderby: 'custom-ordering',
		attribute_public: '',
	};

	if ( ID && data ) {
		const {
			attribute_id,
			attribute_name,
			attribute_label,
			attribute_orderby,
			attribute_public,
		} = data;

		return {
			attribute_id,
			attribute_name,
			attribute_label,
			attribute_orderby,
			attribute_public,
		};
	}

	return schema;
};
