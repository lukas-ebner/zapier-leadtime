'use strict';

const api = require('../../lib/api');

/**
 * Gets a single project by ID from Leadtime
 */
const perform = async (z, bundle) => {
  const response = await api.get(z, `/projects/${bundle.inputData.projectId}`);

  // Zapier search expects an array, even for single results
  return [response];
};

module.exports = {
  key: 'project_get',
  noun: 'Project',
  
  display: {
    label: 'Get Project',
    description: 'Gets a single project by ID from Leadtime.',
  },

  operation: {
    inputFields: [
      {
        key: 'projectId',
        label: 'Project',
        type: 'string',
        required: true,
        dynamic: 'project_list.id.name',
        helpText: 'Select or enter the project ID',
      },
    ],
    
    perform,

    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      name: 'Sample Project',
      shortNumber: 1,
      type: 'Single',
      icon: ':rocket:',
      categoryId: '456e4567-e89b-12d3-a456-426614174000',
      statusId: '789e4567-e89b-12d3-a456-426614174000',
    },

    outputFields: [
      { key: 'id', label: 'Project ID', type: 'string' },
      { key: 'name', label: 'Name', type: 'string' },
      { key: 'shortNumber', label: 'Short Number', type: 'integer' },
      { key: 'type', label: 'Type', type: 'string' },
      { key: 'categoryId', label: 'Category ID', type: 'string' },
      { key: 'statusId', label: 'Status ID', type: 'string' },
      { key: 'icon', label: 'Icon', type: 'string' },
      { key: 'organizationId', label: 'Organization ID', type: 'string' },
      { key: 'responsibleId', label: 'Responsible ID', type: 'string' },
    ],
  },
};

