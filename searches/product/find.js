'use strict';

const api = require('../../lib/api');

/**
 * Finds products in the global catalog
 */
const perform = async (z, bundle) => {
  const params = {
    page: 1,
    pageSize: 100,
  };

  if (bundle.inputData.categoryId) {
    params.categoryId = bundle.inputData.categoryId;
  }

  const response = await api.get(z, '/products', params);

  const items = response.items || response || [];
  return items;
};

module.exports = {
  key: 'product_find',
  noun: 'Product',
  
  display: {
    label: 'Find Products',
    description: 'Finds products in the global catalog.',
  },

  operation: {
    inputFields: [
      {
        key: 'categoryId',
        label: 'Category',
        type: 'string',
        required: false,
        dynamic: 'product_category_list.id.name',
        helpText: 'Filter by product category',
      },
    ],
    
    perform,

    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      name: 'Development Hour',
      unitPrice: 150,
      unit: 'Hour',
      sku: 'DEV-HOUR',
    },

    outputFields: [
      { key: 'id', label: 'Product ID', type: 'string' },
      { key: 'name', label: 'Name', type: 'string' },
      { key: 'unitPrice', label: 'Unit Price', type: 'number' },
      { key: 'unit', label: 'Unit', type: 'string' },
      { key: 'sku', label: 'SKU', type: 'string' },
    ],
  },
};

