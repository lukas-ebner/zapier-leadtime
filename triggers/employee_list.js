'use strict';

const api = require('../lib/api');

/**
 * Lists all employees for dropdown selections
 * This is a hidden trigger that powers dynamic dropdowns
 */
const perform = async (z, bundle) => {
  const response = await api.get(z, '/employees');

  // API returns { items: [...], total, page, pageSize }
  // Fallback to direct array if items not present
  const items = response.items || response || [];

  return items.map(emp => ({
    id: emp.id,
    name: emp.name || `${emp.firstName} ${emp.lastName}`,
  }));
};

module.exports = {
  key: 'employee_list',
  noun: 'Employee',
  
  display: {
    label: 'List Employees',
    description: 'Lists all employees (for dropdowns).',
    hidden: true,  // Don't show as a regular trigger in Zapier UI
  },
  
  operation: {
    perform,
    
    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      name: 'John Doe',
    },
  },
};

