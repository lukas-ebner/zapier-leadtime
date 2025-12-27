'use strict';

const api = require('../lib/api');

/**
 * Lists all project phases for dropdown selections
 * This is a hidden trigger that powers dynamic dropdowns
 */
const perform = async (z, bundle) => {
  const response = await api.get(z, '/projects/phases');

  // API returns { items: [...], total, page, pageSize }
  // Fallback to direct array if items not present
  const items = response.items || response || [];
  
  return items.map(phase => ({
    id: phase.id,
    name: phase.name,
  }));
};

module.exports = {
  key: 'project_phase_list',
  noun: 'Project Phase',
  
  display: {
    label: 'List Project Phases',
    description: 'Lists all project phases (for dropdowns).',
    hidden: true,  // Don't show as a regular trigger in Zapier UI
  },
  
  operation: {
    perform,
    
    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      name: 'Lead',
    },
  },
};

