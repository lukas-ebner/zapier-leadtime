'use strict';

const api = require('../../lib/api');

/**
 * Finds projects in Leadtime with optional filters
 */
const perform = async (z, bundle) => {
  const params = {
    page: 1,
    pageSize: 100,
  };

  // Add optional filters
  if (bundle.inputData.categoryId) {
    params.categoryId = bundle.inputData.categoryId;
  }
  if (bundle.inputData.statusId) {
    params.statusId = bundle.inputData.statusId;
  }
  if (bundle.inputData.includeArchived) {
    params.includeArchived = bundle.inputData.includeArchived;
  }

  const response = await api.get(z, '/projects', params);

  // API returns { items: [...], total, page, pageSize }
  const items = response.items || response || [];
  return items;
};

module.exports = {
  key: 'project_find',
  noun: 'Project',
  
  display: {
    label: 'Find Projects',
    description: 'Finds projects in Leadtime with optional filters.',
  },

  operation: {
    inputFields: [
      {
        key: 'categoryId',
        label: 'Category',
        type: 'string',
        required: false,
        dynamic: 'project_category_list.id.name',
        helpText: 'Filter by project category',
      },
      {
        key: 'statusId',
        label: 'Status',
        type: 'string',
        required: false,
        dynamic: 'project_status_list.id.name',
        helpText: 'Filter by project status',
      },
      {
        key: 'includeArchived',
        label: 'Include Archived',
        type: 'boolean',
        required: false,
        default: 'false',
        helpText: 'Include archived projects in results',
      },
    ],
    
    perform,

    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      name: 'Sample Project',
      shortNumber: 1,
      type: 'Single',
      icon: ':rocket:',
    },

    outputFields: [
      { key: 'id', label: 'Project ID', type: 'string' },
      { key: 'name', label: 'Name', type: 'string' },
      { key: 'shortNumber', label: 'Short Number', type: 'integer' },
      { key: 'type', label: 'Type', type: 'string' },
      { key: 'categoryId', label: 'Category ID', type: 'string' },
      { key: 'statusId', label: 'Status ID', type: 'string' },
      { key: 'icon', label: 'Icon', type: 'string' },
    ],
  },
};

