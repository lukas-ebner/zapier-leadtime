'use strict';

const api = require('../../lib/api');

/**
 * Finds employees in Leadtime with optional filters
 */
const perform = async (z, bundle) => {
  const params = {};
  
  if (bundle.inputData.teamId) {
    params.teamId = bundle.inputData.teamId;
  }
  if (bundle.inputData.includeDeleted) {
    params.includeDeleted = bundle.inputData.includeDeleted;
  }

  const response = await api.get(z, '/employees', params);

  // API returns { items: [...], total, page, pageSize }
  const items = response.items || response || [];
  return items;
};

module.exports = {
  key: 'employee_find',
  noun: 'Employee',
  
  display: {
    label: 'Find Employees',
    description: 'Finds employees in Leadtime.',
  },

  operation: {
    inputFields: [
      {
        key: 'teamId',
        label: 'Team',
        type: 'string',
        required: false,
        dynamic: 'team_list.id.name',
        helpText: 'Filter by team',
      },
      {
        key: 'includeDeleted',
        label: 'Include Deleted',
        type: 'boolean',
        required: false,
        default: 'false',
        helpText: 'Include deleted employees in results',
      },
    ],
    
    perform,

    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      firstName: 'John',
      lastName: 'Doe',
      email: 'john@example.com',
      position: 'Developer',
    },

    outputFields: [
      { key: 'id', label: 'Employee ID', type: 'string' },
      { key: 'firstName', label: 'First Name', type: 'string' },
      { key: 'lastName', label: 'Last Name', type: 'string' },
      { key: 'email', label: 'Email', type: 'string' },
      { key: 'position', label: 'Position', type: 'string' },
    ],
  },
};

