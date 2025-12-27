'use strict';

const api = require('../lib/api');

/**
 * Lists all work activities for dropdown selections
 * This is a hidden trigger that powers dynamic dropdowns
 */
const perform = async (z, bundle) => {
  const response = await api.get(z, '/tasks/activities');

  // API returns { items: [...], total, page, pageSize }
  // Fallback to direct array if items not present
  const items = response.items || response || [];
  
  return items.map(activity => ({
    id: activity.id,
    name: activity.name,
  }));
};

module.exports = {
  key: 'activity_list',
  noun: 'Activity',
  
  display: {
    label: 'List Activities',
    description: 'Lists all work activities (for dropdowns).',
    hidden: true,  // Don't show as a regular trigger in Zapier UI
  },
  
  operation: {
    perform,
    
    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      name: 'Development',
    },
  },
};

