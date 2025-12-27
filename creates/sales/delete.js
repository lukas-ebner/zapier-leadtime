'use strict';

const perform = async (z, bundle) => {
  const response = await z.request({
    method: 'DELETE',
    url: `https://leadtime.app/api/public/sales/${bundle.inputData.salesId}`,
  });

  return response.data || { id: bundle.inputData.salesId, deleted: true };
};

module.exports = {
  key: 'sales_delete',
  noun: 'Sales Opportunity',
  display: {
    label: 'Delete Sales Opportunity',
    description: 'Deletes a sales opportunity.',
  },
  operation: {
    inputFields: [
      {
        key: 'salesId',
        label: 'Sales Opportunity ID',
        type: 'string',
        required: true,
        helpText: 'UUID of the opportunity to delete',
      },
    ],
    perform,
    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      deleted: true,
    },
  },
};

