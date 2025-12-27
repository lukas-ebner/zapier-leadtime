'use strict';

const api = require('../lib/api');

/**
 * Lists all projects for dropdown selections
 * This is a hidden trigger that powers dynamic dropdowns
 */
const perform = async (z, bundle) => {
  const response = await api.get(z, '/projects');

  // API returns { items: [...], total, page, pageSize }
  // Fallback to direct array if items not present
  const items = response.items || response || [];
  
  // Return array with id and name for dropdown
  return items.map(project => ({
    id: project.id,
    name: project.name,
  }));
};

module.exports = {
  key: 'project_list',
  noun: 'Project',
  
  display: {
    label: 'List Projects',
    description: 'Lists all projects (for dropdowns).',
    hidden: true,  // Don't show as a regular trigger in Zapier UI
  },
  
  operation: {
    perform,
    
    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      name: 'Sample Project',
    },
  },
};

