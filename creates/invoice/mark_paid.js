'use strict';

const api = require('../../lib/api');

/**
 * Marks an invoice as paid
 */
const perform = async (z, bundle) => {
  const body = {};

  // Add optional payment details
  if (bundle.inputData.paidDate) body.paidDate = bundle.inputData.paidDate;
  if (bundle.inputData.paymentMethod) body.paymentMethod = bundle.inputData.paymentMethod;
  if (bundle.inputData.paymentReference) body.paymentReference = bundle.inputData.paymentReference;

  const response = await api.post(z, `/invoices/${bundle.inputData.invoiceId}/mark-paid`, body);
  return response;
};

module.exports = {
  key: 'invoice_mark_paid',
  noun: 'Invoice',
  
  display: {
    label: 'Mark Invoice as Paid',
    description: 'Marks an invoice as paid in Leadtime.',
  },

  operation: {
    inputFields: [
      {
        key: 'invoiceId',
        label: 'Invoice ID',
        type: 'string',
        required: true,
        helpText: 'UUID of the invoice to mark as paid',
      },
      {
        key: 'paidDate',
        label: 'Payment Date',
        type: 'datetime',
        required: false,
        helpText: 'Date payment was received (defaults to today)',
      },
      {
        key: 'paymentMethod',
        label: 'Payment Method',
        type: 'string',
        required: false,
        choices: ['BankTransfer', 'CreditCard', 'PayPal', 'Cash', 'Other'],
        helpText: 'How payment was received',
      },
      {
        key: 'paymentReference',
        label: 'Payment Reference',
        type: 'string',
        required: false,
        helpText: 'Transaction reference or note',
      },
    ],
    
    perform,

    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      invoiceNumber: 'INV-2025-001',
      status: 'Paid',
      paidAt: '2025-01-20T14:00:00Z',
    },

    outputFields: [
      { key: 'id', label: 'Invoice ID' },
      { key: 'invoiceNumber', label: 'Invoice Number' },
      { key: 'status', label: 'Status' },
      { key: 'paidAt', label: 'Paid At', type: 'datetime' },
    ],
  },
};

