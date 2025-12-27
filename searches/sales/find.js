'use strict';

const perform = async (z, bundle) => {
  const params = {
    page: 1,
    pageSize: 100,
  };

  if (bundle.inputData.organizationId) {
    params.organizationId = bundle.inputData.organizationId;
  }
  if (bundle.inputData.status) {
    params.status = bundle.inputData.status;
  }

  const response = await z.request({
    url: 'https://leadtime.app/api/public/sales',
    params,
  });

  const items = response.data.items || response.data || [];
  return items;
};

module.exports = {
  key: 'sales_find',
  noun: 'Sales Opportunity',
  display: {
    label: 'Find Sales Opportunities',
    description: 'Finds sales opportunities/deals.',
  },
  operation: {
    inputFields: [
      {
        key: 'organizationId',
        label: 'Organization',
        type: 'string',
        required: false,
        dynamic: 'organization_list.id.name',
        helpText: 'Filter by organization',
      },
      {
        key: 'status',
        label: 'Status',
        type: 'string',
        required: false,
        choices: ['Open', 'Won', 'Lost', 'Pending'],
        helpText: 'Filter by status',
      },
    ],
    perform,
    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      name: 'Website Redesign',
      value: 15000,
      status: 'Open',
      probability: 75,
    },
  },
};

