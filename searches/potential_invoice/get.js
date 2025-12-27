'use strict';

const perform = async (z, bundle) => {
  const response = await z.request({
    url: `https://leadtime.app/api/public/potential-invoices/${bundle.inputData.potentialInvoiceId}`,
  });

  return [response.data];
};

module.exports = {
  key: 'potential_invoice_get',
  noun: 'Potential Invoice',
  display: {
    label: 'Get Potential Invoice',
    description: 'Gets details of a potential invoice.',
  },
  operation: {
    inputFields: [
      {
        key: 'potentialInvoiceId',
        label: 'Potential Invoice ID',
        type: 'string',
        required: true,
        helpText: 'UUID of the potential invoice (usually project ID)',
      },
    ],
    perform,
    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      projectId: '456',
      totalNet: 5000,
      items: [],
    },
  },
};

