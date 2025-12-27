'use strict';

const api = require('../../lib/api');

/**
 * Finds projects in Leadtime
 */
const perform = async (z, bundle) => {
  const params = {
    pageSize: bundle.inputData.limit || 50,
  };

  if (bundle.inputData.quickSearch) {
    params.quickSearch = bundle.inputData.quickSearch;
  }

  if (bundle.inputData.isArchived !== undefined) {
    // Add filter for archived status
    const filters = [{
      type: 'boolean',
      fieldName: 'isArchived',
      value: {
        comparison: 'equal',
        value: bundle.inputData.isArchived,
      },
    }];
    params.filters = JSON.stringify(filters);
  }

  const response = await api.get(z, '/projects', params);
  
  // API returns { items: [...], total, page, pageSize }
  // Fallback to direct array if items not present
  return response.items || response || [];
};

module.exports = {
  key: 'project_list',
  noun: 'Project',

  display: {
    label: 'Find Projects',
    description: 'Finds projects in Leadtime.',
  },

  operation: {
    inputFields: [
      {
        key: 'quickSearch',
        label: 'Search',
        type: 'string',
        required: false,
        helpText: 'Search by project name or short name',
      },
      {
        key: 'isArchived',
        label: 'Include Archived',
        type: 'boolean',
        required: false,
        default: 'false',
        helpText: 'Include archived projects',
      },
      {
        key: 'limit',
        label: 'Limit',
        type: 'integer',
        required: false,
        default: '50',
        helpText: 'Maximum number of results',
      },
    ],

    perform,

    // Sample data
    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      name: 'Website Redesign',
      shortName: 'WEB',
      type: 'CustomerProject',
      statusId: '123e4567-e89b-12d3-a456-426614174001',
    },

    outputFields: [
      { key: 'id', label: 'Project ID' },
      { key: 'name', label: 'Name' },
      { key: 'shortName', label: 'Short Name' },
      { key: 'type', label: 'Type' },
      { key: 'statusId', label: 'Status ID' },
    ],
  },
};

