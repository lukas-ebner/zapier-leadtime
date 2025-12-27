'use strict';

const api = require('../../lib/api');

/**
 * Finds all teams in Leadtime
 */
const perform = async (z, bundle) => {
  const response = await api.get(z, '/teams');

  const items = response.items || response || [];
  return items;
};

module.exports = {
  key: 'team_find',
  noun: 'Team',
  
  display: {
    label: 'Find Teams',
    description: 'Finds all teams in Leadtime.',
  },

  operation: {
    inputFields: [
      {
        key: 'limit',
        label: 'Limit',
        type: 'integer',
        required: false,
        helpText: 'Maximum number of teams to return',
      },
    ],
    
    perform,

    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      name: 'Development Team',
      color: '#3c6fb7',
      description: 'Main development team',
    },

    outputFields: [
      { key: 'id', label: 'Team ID', type: 'string' },
      { key: 'name', label: 'Name', type: 'string' },
      { key: 'color', label: 'Color', type: 'string' },
      { key: 'description', label: 'Description', type: 'string' },
    ],
  },
};

