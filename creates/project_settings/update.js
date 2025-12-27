'use strict';

const perform = async (z, bundle) => {
  const body = {};

  if (bundle.inputData.defaultHourlyRate !== undefined) body.defaultHourlyRate = bundle.inputData.defaultHourlyRate;
  if (bundle.inputData.billingType) body.billingType = bundle.inputData.billingType;
  if (bundle.inputData.budgetHours !== undefined) body.budgetHours = bundle.inputData.budgetHours;
  if (bundle.inputData.budgetAmount !== undefined) body.budgetAmount = bundle.inputData.budgetAmount;
  if (bundle.inputData.autoCreateInvoices !== undefined) body.autoCreateInvoices = bundle.inputData.autoCreateInvoices;
  if (bundle.inputData.defaultTaskTypeId) body.defaultTaskTypeId = bundle.inputData.defaultTaskTypeId;
  if (bundle.inputData.requireTimeDescription !== undefined) body.requireTimeDescription = bundle.inputData.requireTimeDescription;

  const response = await z.request({
    method: 'PATCH',
    url: `https://leadtime.app/api/public/projects/${bundle.inputData.projectId}/settings`,
    body,
  });

  return response.data;
};

module.exports = {
  key: 'project_settings_update',
  noun: 'Project Settings',
  display: {
    label: 'Update Project Settings',
    description: 'Updates settings for a specific project.',
  },
  operation: {
    inputFields: [
      {
        key: 'projectId',
        label: 'Project',
        type: 'string',
        required: true,
        dynamic: 'project_list.id.name',
        helpText: 'Select the project',
      },
      {
        key: 'defaultHourlyRate',
        label: 'Default Hourly Rate',
        type: 'number',
        required: false,
        helpText: 'Default hourly rate for this project',
      },
      {
        key: 'billingType',
        label: 'Billing Type',
        type: 'string',
        required: false,
        choices: ['Hourly', 'FixedPrice', 'Retainer', 'NonBillable'],
        helpText: 'How this project is billed',
      },
      {
        key: 'budgetHours',
        label: 'Budget Hours',
        type: 'number',
        required: false,
        helpText: 'Total budgeted hours',
      },
      {
        key: 'budgetAmount',
        label: 'Budget Amount',
        type: 'number',
        required: false,
        helpText: 'Total budget amount',
      },
      {
        key: 'autoCreateInvoices',
        label: 'Auto-Create Invoices',
        type: 'boolean',
        required: false,
        helpText: 'Automatically create invoices',
      },
      {
        key: 'defaultTaskTypeId',
        label: 'Default Task Type',
        type: 'string',
        required: false,
        dynamic: 'task_type_list.id.name',
        helpText: 'Default type for new tasks',
      },
      {
        key: 'requireTimeDescription',
        label: 'Require Time Description',
        type: 'boolean',
        required: false,
        helpText: 'Require description for time bookings',
      },
    ],
    perform,
    sample: {
      projectId: '123e4567-e89b-12d3-a456-426614174000',
      defaultHourlyRate: 150,
    },
  },
};

