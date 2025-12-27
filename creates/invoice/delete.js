'use strict';

const api = require('../../lib/api');

/**
 * Deletes an invoice from Leadtime
 */
const perform = async (z, bundle) => {
  const response = await api.delete(z, `/invoices/${bundle.inputData.invoiceId}`);
  
  // Return the response or a confirmation object
  return response || { id: bundle.inputData.invoiceId, deleted: true };
};

module.exports = {
  key: 'invoice_delete',
  noun: 'Invoice',
  
  display: {
    label: 'Delete Invoice',
    description: 'Deletes an invoice from Leadtime.',
  },

  operation: {
    inputFields: [
      {
        key: 'invoiceId',
        label: 'Invoice ID',
        type: 'string',
        required: true,
        helpText: 'UUID of the invoice to delete',
      },
    ],
    
    perform,

    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      deleted: true,
    },

    outputFields: [
      { key: 'id', label: 'Invoice ID' },
      { key: 'deleted', label: 'Deleted', type: 'boolean' },
    ],
  },
};

