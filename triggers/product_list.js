'use strict';

const api = require('../lib/api');

/**
 * Lists all products for dropdown selections
 * This is a hidden trigger that powers dynamic dropdowns
 */
const perform = async (z, bundle) => {
  const response = await api.get(z, '/products', { pageSize: 200 });

  const items = response.items || response || [];
  
  return items.map(product => ({
    id: product.id,
    name: product.name,
  }));
};

module.exports = {
  key: 'product_list',
  noun: 'Product',
  
  display: {
    label: 'List Products',
    description: 'Lists all products from the catalog (for dropdowns).',
    hidden: true,
  },
  
  operation: {
    perform,
    
    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      name: 'Development Hour',
    },
  },
};

