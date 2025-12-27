'use strict';

const perform = async (z, bundle) => {
  const body = {
    name: bundle.inputData.name,
  };

  if (bundle.inputData.organizationId) body.organizationId = bundle.inputData.organizationId;
  if (bundle.inputData.contactId) body.contactId = bundle.inputData.contactId;
  if (bundle.inputData.value !== undefined) body.value = bundle.inputData.value;
  if (bundle.inputData.probability !== undefined) body.probability = bundle.inputData.probability;
  if (bundle.inputData.status) body.status = bundle.inputData.status;
  if (bundle.inputData.expectedCloseDate) body.expectedCloseDate = bundle.inputData.expectedCloseDate;
  if (bundle.inputData.description) body.description = bundle.inputData.description;
  if (bundle.inputData.responsibleId) body.responsibleId = bundle.inputData.responsibleId;

  const response = await z.request({
    method: 'POST',
    url: 'https://leadtime.app/api/public/sales',
    body,
  });

  return response.data;
};

module.exports = {
  key: 'sales_create',
  noun: 'Sales Opportunity',
  display: {
    label: 'Create Sales Opportunity',
    description: 'Creates a new sales opportunity.',
  },
  operation: {
    inputFields: [
      {
        key: 'name',
        label: 'Name',
        type: 'string',
        required: true,
        helpText: 'Opportunity name',
      },
      {
        key: 'organizationId',
        label: 'Organization',
        type: 'string',
        required: false,
        dynamic: 'organization_list.id.name',
        helpText: 'Associated organization',
      },
      {
        key: 'contactId',
        label: 'Contact ID',
        type: 'string',
        required: false,
        helpText: 'UUID of associated contact',
      },
      {
        key: 'value',
        label: 'Value',
        type: 'number',
        required: false,
        helpText: 'Deal value in currency',
      },
      {
        key: 'probability',
        label: 'Probability (%)',
        type: 'integer',
        required: false,
        helpText: 'Win probability (0-100)',
      },
      {
        key: 'status',
        label: 'Status',
        type: 'string',
        required: false,
        choices: ['Open', 'Won', 'Lost', 'Pending'],
        default: 'Open',
        helpText: 'Opportunity status',
      },
      {
        key: 'expectedCloseDate',
        label: 'Expected Close Date',
        type: 'datetime',
        required: false,
        helpText: 'Expected closing date',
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
        key: 'description',
        label: 'Description',
        type: 'text',
        required: false,
        helpText: 'Opportunity description',
      },
    ],
    perform,
    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      name: 'New Deal',
      value: 10000,
    },
  },
};

