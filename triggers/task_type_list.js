'use strict';

const api = require('../lib/api');

/**
 * Lists all task types for dropdown selections
 * This is a hidden trigger that powers dynamic dropdowns
 */
const perform = async (z, bundle) => {
  const response = await api.get(z, '/tasks/types');

  // API returns { items: [...], total, page, pageSize }
  // Fallback to direct array if items not present
  const items = response.items || response || [];

  return items.map(type => ({
    id: type.id,
    name: type.name,
  }));
};

module.exports = {
  key: 'task_type_list',
  noun: 'Task Type',
  
  display: {
    label: 'List Task Types',
    description: 'Lists all task types (for dropdowns).',
    hidden: true,  // Don't show as a regular trigger in Zapier UI
  },
  
  operation: {
    perform,
    
    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      name: 'Feature',
    },
  },
};

