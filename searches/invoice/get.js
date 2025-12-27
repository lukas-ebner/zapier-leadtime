'use strict';

const api = require('../../lib/api');

/**
 * Gets a single invoice by ID from Leadtime
 */
const perform = async (z, bundle) => {
  const response = await api.get(z, `/invoices/${bundle.inputData.invoiceId}`);

  // Zapier search expects an array, even for single results
  return [response];
};

module.exports = {
  key: 'invoice_get',
  noun: 'Invoice',
  
  display: {
    label: 'Get Invoice',
    description: 'Gets a single invoice by ID from Leadtime.',
  },

  operation: {
    inputFields: [
      {
        key: 'invoiceId',
        label: 'Invoice ID',
        type: 'string',
        required: true,
        helpText: 'UUID of the invoice',
      },
    ],
    
    perform,

    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      invoiceNumber: 'INV-2025-001',
      status: 'Draft',
      totalNet: 1000,
      totalGross: 1190,
      invoiceDate: '2025-01-15',
      dueDate: '2025-02-14',
    },

    outputFields: [
      { key: 'id', label: 'Invoice ID', type: 'string' },
      { key: 'invoiceNumber', label: 'Invoice Number', type: 'string' },
      { key: 'status', label: 'Status', type: 'string' },
      { key: 'totalNet', label: 'Total Net', type: 'number' },
      { key: 'totalGross', label: 'Total Gross', type: 'number' },
      { key: 'invoiceDate', label: 'Invoice Date', type: 'datetime' },
      { key: 'dueDate', label: 'Due Date', type: 'datetime' },
      { key: 'projectId', label: 'Project ID', type: 'string' },
      { key: 'organizationId', label: 'Organization ID', type: 'string' },
    ],
  },
};

