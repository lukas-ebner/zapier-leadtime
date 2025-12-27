'use strict';

const perform = async (z, bundle) => {
  const body = {};

  if (bundle.inputData.name) body.name = bundle.inputData.name;
  if (bundle.inputData.organizationId) body.organizationId = bundle.inputData.organizationId;
  if (bundle.inputData.contactId) body.contactId = bundle.inputData.contactId;
  if (bundle.inputData.value !== undefined) body.value = bundle.inputData.value;
  if (bundle.inputData.probability !== undefined) body.probability = bundle.inputData.probability;
  if (bundle.inputData.status) body.status = bundle.inputData.status;
  if (bundle.inputData.expectedCloseDate) body.expectedCloseDate = bundle.inputData.expectedCloseDate;
  if (bundle.inputData.description) body.description = bundle.inputData.description;
  if (bundle.inputData.responsibleId) body.responsibleId = bundle.inputData.responsibleId;

  const response = await z.request({
    method: 'PATCH',
    url: `https://leadtime.app/api/public/sales/${bundle.inputData.salesId}`,
    body,
  });

  return response.data;
};

module.exports = {
  key: 'sales_update',
  noun: 'Sales Opportunity',
  display: {
    label: 'Update Sales Opportunity',
    description: 'Updates an existing sales opportunity.',
  },
  operation: {
    inputFields: [
      {
        key: 'salesId',
        label: 'Sales Opportunity ID',
        type: 'string',
        required: true,
        helpText: 'UUID of the opportunity to update',
      },
      {
        key: 'name',
        label: 'Name',
        type: 'string',
        required: false,
      },
      {
        key: 'organizationId',
        label: 'Organization',
        type: 'string',
        required: false,
        dynamic: 'organization_list.id.name',
      },
      {
        key: 'contactId',
        label: 'Contact ID',
        type: 'string',
        required: false,
      },
      {
        key: 'value',
        label: 'Value',
        type: 'number',
        required: false,
      },
      {
        key: 'probability',
        label: 'Probability (%)',
        type: 'integer',
        required: false,
      },
      {
        key: 'status',
        label: 'Status',
        type: 'string',
        required: false,
        choices: ['Open', 'Won', 'Lost', 'Pending'],
      },
      {
        key: 'expectedCloseDate',
        label: 'Expected Close Date',
        type: 'datetime',
        required: false,
      },
      {
        key: 'responsibleId',
        label: 'Responsible',
        type: 'string',
        required: false,
        dynamic: 'employee_list.id.name',
      },
      {
        key: 'description',
        label: 'Description',
        type: 'text',
        required: false,
      },
    ],
    perform,
    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      name: 'Updated Deal',
    },
  },
};

