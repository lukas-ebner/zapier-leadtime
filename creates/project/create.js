'use strict';

const api = require('../../lib/api');

/**
 * Creates a new project in Leadtime
 */
const perform = async (z, bundle) => {
  const body = {
    name: bundle.inputData.name,
    categoryId: bundle.inputData.categoryId,
  };

  // Add optional fields if provided
  if (bundle.inputData.type) body.type = bundle.inputData.type;
  if (bundle.inputData.statusId) body.statusId = bundle.inputData.statusId;
  if (bundle.inputData.phaseId) body.phaseId = bundle.inputData.phaseId;
  if (bundle.inputData.organizationId) body.organizationId = bundle.inputData.organizationId;
  if (bundle.inputData.responsibleId) body.responsibleId = bundle.inputData.responsibleId;
  if (bundle.inputData.icon) body.icon = bundle.inputData.icon;
  if (bundle.inputData.valueGroup) body.valueGroup = bundle.inputData.valueGroup;
  if (bundle.inputData.guestAccess !== undefined) body.guestAccess = bundle.inputData.guestAccess;

  const response = await api.post(z, '/projects', body);
  return response;
};

module.exports = {
  key: 'project_create',
  noun: 'Project',
  
  display: {
    label: 'Create Project',
    description: 'Creates a new project in Leadtime.',
  },

  operation: {
    inputFields: [
      {
        key: 'name',
        label: 'Name',
        type: 'string',
        required: true,
        helpText: 'Project name',
      },
      {
        key: 'categoryId',
        label: 'Category',
        type: 'string',
        required: true,
        dynamic: 'project_category_list.id.name',
        helpText: 'Project category',
      },
      {
        key: 'type',
        label: 'Type',
        type: 'string',
        required: false,
        choices: ['Single', 'Support', 'Retainer'],
        default: 'Single',
        helpText: 'Project type',
      },
      {
        key: 'statusId',
        label: 'Status',
        type: 'string',
        required: false,
        dynamic: 'project_status_list.id.name',
        helpText: 'Project status',
      },
      {
        key: 'phaseId',
        label: 'Phase',
        type: 'string',
        required: false,
        dynamic: 'project_phase_list.id.name',
        helpText: 'Project phase (for sales pipeline)',
      },
      {
        key: 'organizationId',
        label: 'Organization',
        type: 'string',
        required: false,
        dynamic: 'organization_list.id.name',
        helpText: 'Customer organization',
      },
      {
        key: 'responsibleId',
        label: 'Responsible',
        type: 'string',
        required: false,
        dynamic: 'employee_list.id.name',
        helpText: 'Responsible employee',
      },
      {
        key: 'icon',
        label: 'Icon',
        type: 'string',
        required: false,
        helpText: 'Project icon (e.g., :rocket:, :briefcase:)',
      },
      {
        key: 'valueGroup',
        label: 'Value Group',
        type: 'string',
        required: false,
        choices: ['DirectValue', 'IndirectValue', 'NonValue'],
        helpText: 'Project value classification',
      },
      {
        key: 'guestAccess',
        label: 'Guest Access',
        type: 'boolean',
        required: false,
        default: 'false',
        helpText: 'Allow organization members to access this project',
      },
    ],
    
    perform,

    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      name: 'New Project',
      shortNumber: 42,
      type: 'Single',
    },

    outputFields: [
      { key: 'id', label: 'Project ID' },
      { key: 'name', label: 'Name' },
      { key: 'shortNumber', label: 'Short Number' },
      { key: 'type', label: 'Type' },
      { key: 'categoryId', label: 'Category ID' },
    ],
  },
};

