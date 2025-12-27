'use strict';

const api = require('../../lib/api');

/**
 * Gets a single team by ID from Leadtime
 */
const perform = async (z, bundle) => {
  const response = await api.get(z, `/teams/${bundle.inputData.teamId}`);

  return [response];
};

module.exports = {
  key: 'team_get',
  noun: 'Team',
  
  display: {
    label: 'Get Team',
    description: 'Gets a single team by ID from Leadtime.',
  },

  operation: {
    inputFields: [
      {
        key: 'teamId',
        label: 'Team',
        type: 'string',
        required: true,
        dynamic: 'team_list.id.name',
        helpText: 'Select or enter the team ID',
      },
    ],
    
    perform,

    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      name: 'Development Team',
      color: '#3c6fb7',
      description: 'Main development team',
      users: [],
    },

    outputFields: [
      { key: 'id', label: 'Team ID', type: 'string' },
      { key: 'name', label: 'Name', type: 'string' },
      { key: 'color', label: 'Color', type: 'string' },
      { key: 'description', label: 'Description', type: 'string' },
    ],
  },
};

