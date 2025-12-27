'use strict';

const api = require('../../lib/api');

/**
 * Updates an existing team in Leadtime
 */
const perform = async (z, bundle) => {
  const body = {};

  if (bundle.inputData.name) body.name = bundle.inputData.name;
  if (bundle.inputData.color) body.color = bundle.inputData.color;
  if (bundle.inputData.description) body.description = bundle.inputData.description;

  const response = await api.patch(z, `/teams/${bundle.inputData.teamId}`, body);
  return response;
};

module.exports = {
  key: 'team_update',
  noun: 'Team',
  
  display: {
    label: 'Update Team',
    description: 'Updates an existing team in Leadtime.',
  },

  operation: {
    inputFields: [
      {
        key: 'teamId',
        label: 'Team',
        type: 'string',
        required: true,
        dynamic: 'team_list.id.name',
        helpText: 'Select the team to update',
      },
      {
        key: 'name',
        label: 'Name',
        type: 'string',
        required: false,
        helpText: 'New team name',
      },
      {
        key: 'color',
        label: 'Color',
        type: 'string',
        required: false,
        helpText: 'New hex color code',
      },
      {
        key: 'description',
        label: 'Description',
        type: 'text',
        required: false,
        helpText: 'New description',
      },
    ],
    
    perform,

    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      name: 'Updated Team',
      color: '#ff6b6b',
    },

    outputFields: [
      { key: 'id', label: 'Team ID' },
      { key: 'name', label: 'Name' },
      { key: 'color', label: 'Color' },
    ],
  },
};

