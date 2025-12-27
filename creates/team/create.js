'use strict';

const api = require('../../lib/api');

/**
 * Creates a new team in Leadtime
 */
const perform = async (z, bundle) => {
  const body = {
    name: bundle.inputData.name,
  };

  if (bundle.inputData.color) body.color = bundle.inputData.color;
  if (bundle.inputData.description) body.description = bundle.inputData.description;

  const response = await api.post(z, '/teams', body);
  return response;
};

module.exports = {
  key: 'team_create',
  noun: 'Team',
  
  display: {
    label: 'Create Team',
    description: 'Creates a new team in Leadtime.',
  },

  operation: {
    inputFields: [
      {
        key: 'name',
        label: 'Name',
        type: 'string',
        required: true,
        helpText: 'Team name',
      },
      {
        key: 'color',
        label: 'Color',
        type: 'string',
        required: false,
        helpText: 'Hex color code (e.g., #3c6fb7)',
      },
      {
        key: 'description',
        label: 'Description',
        type: 'text',
        required: false,
        helpText: 'Team description',
      },
    ],
    
    perform,

    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      name: 'New Team',
      color: '#3c6fb7',
    },

    outputFields: [
      { key: 'id', label: 'Team ID' },
      { key: 'name', label: 'Name' },
      { key: 'color', label: 'Color' },
    ],
  },
};

