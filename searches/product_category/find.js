'use strict';

const perform = async (z, bundle) => {
  const response = await z.request({
    url: 'https://leadtime.app/api/public/product-categories',
  });

  const items = response.data.items || response.data || [];
  return items;
};

module.exports = {
  key: 'product_category_find',
  noun: 'Product Category',
  display: {
    label: 'Find Product Categories',
    description: 'Finds all product categories.',
  },
  operation: {
    inputFields: [
      {
        key: 'limit',
        label: 'Limit',
        type: 'integer',
        required: false,
        helpText: 'Maximum number of categories to return',
      },
    ],
    perform,
    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      name: 'Development',
      color: '#3498db',
    },
  },
};

