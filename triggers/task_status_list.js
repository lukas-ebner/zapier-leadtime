'use strict';

const api = require('../lib/api');

/**
 * Lists all task statuses for dropdown selections
 * This is a hidden trigger that powers dynamic dropdowns
 */
const perform = async (z, bundle) => {
  const response = await api.get(z, '/tasks/statuses');

  // API returns { items: [...], total, page, pageSize }
  // Fallback to direct array if items not present
  const items = response.items || response || [];

  return items.map(status => ({
    id: status.id,
    name: status.name,
  }));
};

module.exports = {
  key: 'task_status_list',
  noun: 'Task Status',
  
  display: {
    label: 'List Task Statuses',
    description: 'Lists all task statuses (for dropdowns).',
    hidden: true,  // Don't show as a regular trigger in Zapier UI
  },
  
  operation: {
    perform,
    
    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      name: 'Open',
    },
  },
};

