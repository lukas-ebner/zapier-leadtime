'use strict';

const api = require('../../lib/api');

/**
 * Deletes a team from Leadtime
 */
const perform = async (z, bundle) => {
  const response = await api.delete(z, `/teams/${bundle.inputData.teamId}`);
  
  return response || { id: bundle.inputData.teamId, deleted: true };
};

module.exports = {
  key: 'team_delete',
  noun: 'Team',
  
  display: {
    label: 'Delete Team',
    description: 'Deletes a team from Leadtime.',
  },

  operation: {
    inputFields: [
      {
        key: 'teamId',
        label: 'Team',
        type: 'string',
        required: true,
        dynamic: 'team_list.id.name',
        helpText: 'Select the team to delete',
      },
    ],
    
    perform,

    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      deleted: true,
    },

    outputFields: [
      { key: 'id', label: 'Team ID' },
      { key: 'deleted', label: 'Deleted', type: 'boolean' },
    ],
  },
};

