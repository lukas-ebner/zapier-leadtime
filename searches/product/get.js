'use strict';

const api = require('../../lib/api');

/**
 * Gets a single product by ID from the catalog
 */
const perform = async (z, bundle) => {
  const response = await api.get(z, `/products/${bundle.inputData.productId}`);

  return [response];
};

module.exports = {
  key: 'product_get',
  noun: 'Product',
  
  display: {
    label: 'Get Product',
    description: 'Gets a single product by ID from the catalog.',
  },

  operation: {
    inputFields: [
      {
        key: 'productId',
        label: 'Product',
        type: 'string',
        required: true,
        dynamic: 'product_list.id.name',
        helpText: 'Select or enter the product ID',
      },
    ],
    
    perform,

    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      name: 'Development Hour',
      unitPrice: 150,
      unit: 'Hour',
      description: 'Hourly rate for software development',
      sku: 'DEV-HOUR',
    },

    outputFields: [
      { key: 'id', label: 'Product ID', type: 'string' },
      { key: 'name', label: 'Name', type: 'string' },
      { key: 'unitPrice', label: 'Unit Price', type: 'number' },
      { key: 'unit', label: 'Unit', type: 'string' },
      { key: 'description', label: 'Description', type: 'string' },
      { key: 'sku', label: 'SKU', type: 'string' },
    ],
  },
};

