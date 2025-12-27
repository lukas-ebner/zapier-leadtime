'use strict';

const api = require('../../lib/api');

/**
 * Deletes a product from the catalog
 */
const perform = async (z, bundle) => {
  const response = await api.delete(z, `/products/${bundle.inputData.productId}`);
  
  return response || { id: bundle.inputData.productId, deleted: true };
};

module.exports = {
  key: 'product_delete',
  noun: 'Product',
  
  display: {
    label: 'Delete Product',
    description: 'Deletes a product from the global catalog.',
  },

  operation: {
    inputFields: [
      {
        key: 'productId',
        label: 'Product',
        type: 'string',
        required: true,
        dynamic: 'product_list.id.name',
        helpText: 'Select the product to delete',
      },
    ],
    
    perform,

    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      deleted: true,
    },

    outputFields: [
      { key: 'id', label: 'Product ID' },
      { key: 'deleted', label: 'Deleted', type: 'boolean' },
    ],
  },
};

