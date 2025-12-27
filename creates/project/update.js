'use strict';

const api = require('../../lib/api');

/**
 * Updates an existing project in Leadtime
 */
const perform = async (z, bundle) => {
  const body = {};

  // Only add fields that are provided
  if (bundle.inputData.name) body.name = bundle.inputData.name;
  if (bundle.inputData.categoryId) body.categoryId = bundle.inputData.categoryId;
  if (bundle.inputData.type) body.type = bundle.inputData.type;
  if (bundle.inputData.statusId) body.statusId = bundle.inputData.statusId;
  if (bundle.inputData.phaseId) body.phaseId = bundle.inputData.phaseId;
  if (bundle.inputData.organizationId) body.organizationId = bundle.inputData.organizationId;
  if (bundle.inputData.responsibleId) body.responsibleId = bundle.inputData.responsibleId;
  if (bundle.inputData.icon) body.icon = bundle.inputData.icon;
  if (bundle.inputData.valueGroup) body.valueGroup = bundle.inputData.valueGroup;
  if (bundle.inputData.guestAccess !== undefined) body.guestAccess = bundle.inputData.guestAccess;

  const response = await api.patch(z, `/projects/${bundle.inputData.projectId}`, body);
  return response;
};

module.exports = {
  key: 'project_update',
  noun: 'Project',
  
  display: {
    label: 'Update Project',
    description: 'Updates an existing project in Leadtime.',
  },

  operation: {
    inputFields: [
      {
        key: 'projectId',
        label: 'Project',
        type: 'string',
        required: true,
        dynamic: 'project_list.id.name',
        helpText: 'Select the project to update',
      },
      {
        key: 'name',
        label: 'Name',
        type: 'string',
        required: false,
        helpText: 'New project name',
      },
      {
        key: 'categoryId',
        label: 'Category',
        type: 'string',
        required: false,
        dynamic: 'project_category_list.id.name',
        helpText: 'New project category',
      },
      {
        key: 'type',
        label: 'Type',
        type: 'string',
        required: false,
        choices: ['Single', 'Support', 'Retainer'],
        helpText: 'New project type',
      },
      {
        key: 'statusId',
        label: 'Status',
        type: 'string',
        required: false,
        dynamic: 'project_status_list.id.name',
        helpText: 'New project status',
      },
      {
        key: 'phaseId',
        label: 'Phase',
        type: 'string',
        required: false,
        dynamic: 'project_phase_list.id.name',
        helpText: 'New project phase',
      },
      {
        key: 'organizationId',
        label: 'Organization',
        type: 'string',
        required: false,
        dynamic: 'organization_list.id.name',
        helpText: 'New customer organization',
      },
      {
        key: 'responsibleId',
        label: 'Responsible',
        type: 'string',
        required: false,
        dynamic: 'employee_list.id.name',
        helpText: 'New responsible employee',
      },
      {
        key: 'icon',
        label: 'Icon',
        type: 'string',
        required: false,
        helpText: 'New project icon',
      },
      {
        key: 'valueGroup',
        label: 'Value Group',
        type: 'string',
        required: false,
        choices: ['DirectValue', 'IndirectValue', 'NonValue'],
        helpText: 'New value classification',
      },
      {
        key: 'guestAccess',
        label: 'Guest Access',
        type: 'boolean',
        required: false,
        helpText: 'Update guest access setting',
      },
    ],
    
    perform,

    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      name: 'Updated Project',
      shortNumber: 42,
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

