'use strict';

const api = require('../../lib/api');

/**
 * Deletes a project from Leadtime
 */
const perform = async (z, bundle) => {
  const response = await api.delete(z, `/projects/${bundle.inputData.projectId}`);
  
  // Return the response or a confirmation object
  return response || { id: bundle.inputData.projectId, deleted: true };
};

module.exports = {
  key: 'project_delete',
  noun: 'Project',
  
  display: {
    label: 'Delete Project',
    description: 'Deletes a project from Leadtime.',
  },

  operation: {
    inputFields: [
      {
        key: 'projectId',
        label: 'Project',
        type: 'string',
        required: true,
        dynamic: 'project_list.id.name',
        helpText: 'Select the project to delete',
      },
    ],
    
    perform,

    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      deleted: true,
    },

    outputFields: [
      { key: 'id', label: 'Project ID' },
      { key: 'deleted', label: 'Deleted', type: 'boolean' },
    ],
  },
};

