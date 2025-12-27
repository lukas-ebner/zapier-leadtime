'use strict';

const api = require('../lib/api');

/**
 * Lists all product categories for dropdown selections
 * This is a hidden trigger that powers dynamic dropdowns
 */
const perform = async (z, bundle) => {
  const response = await api.get(z, '/products/categories');

  const items = response.items || response || [];
  
  return items.map(category => ({
    id: category.id,
    name: category.name,
  }));
};

module.exports = {
  key: 'product_category_list',
  noun: 'Product Category',
  
  display: {
    label: 'List Product Categories',
    description: 'Lists all product categories (for dropdowns).',
    hidden: true,
  },
  
  operation: {
    perform,
    
    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      name: 'Services',
    },
  },
};

