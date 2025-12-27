'use strict';

const perform = async (z, bundle) => {
  const response = await z.request({
    url: `https://leadtime.app/api/public/sales/${bundle.inputData.salesId}`,
  });

  return [response.data];
};

module.exports = {
  key: 'sales_get',
  noun: 'Sales Opportunity',
  display: {
    label: 'Get Sales Opportunity',
    description: 'Gets a single sales opportunity by ID.',
  },
  operation: {
    inputFields: [
      {
        key: 'salesId',
        label: 'Sales Opportunity ID',
        type: 'string',
        required: true,
        helpText: 'UUID of the sales opportunity',
      },
    ],
    perform,
    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      name: 'Website Redesign',
      value: 15000,
      status: 'Open',
    },
  },
};

