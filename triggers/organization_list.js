'use strict';

const api = require('../lib/api');

/**
 * Lists all organizations for dropdown selections
 * This is a hidden trigger that powers dynamic dropdowns
 */
const perform = async (z, bundle) => {
  const response = await api.get(z, '/organizations', {
    pageSize: 200,
  });

  // API returns { items: [...], total, page, pageSize }
  // Fallback to direct array if items not present
  const items = response.items || response || [];
  
  return items.map(org => ({
    id: org.id,
    name: org.name,
  }));
};

module.exports = {
  key: 'organization_list',
  noun: 'Organization',
  
  display: {
    label: 'List Organizations',
    description: 'Lists all organizations (for dropdowns).',
    hidden: true,  // Don't show as a regular trigger in Zapier UI
  },
  
  operation: {
    perform,
    
    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      name: 'Sample Organization',
    },
  },
};

