'use strict';

const api = require('../lib/api');

/**
 * Lists all project categories for dropdown selections
 * This is a hidden trigger that powers dynamic dropdowns
 */
const perform = async (z, bundle) => {
  const response = await api.get(z, '/projects/categories');

  // API returns { items: [...], total, page, pageSize }
  // Fallback to direct array if items not present
  const items = response.items || response || [];
  
  return items.map(cat => ({
    id: cat.id,
    name: cat.name,
  }));
};

module.exports = {
  key: 'project_category_list',
  noun: 'Project Category',
  
  display: {
    label: 'List Project Categories',
    description: 'Lists all project categories (for dropdowns).',
    hidden: true,  // Don't show as a regular trigger in Zapier UI
  },
  
  operation: {
    perform,
    
    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      name: 'Internal',
    },
  },
};

