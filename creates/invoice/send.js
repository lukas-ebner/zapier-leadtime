'use strict';

const api = require('../../lib/api');

/**
 * Sends an invoice via email
 */
const perform = async (z, bundle) => {
  const body = {};

  // Add optional email customization fields
  if (bundle.inputData.recipientEmail) body.recipientEmail = bundle.inputData.recipientEmail;
  if (bundle.inputData.ccEmail) body.ccEmail = bundle.inputData.ccEmail;
  if (bundle.inputData.subject) body.subject = bundle.inputData.subject;
  if (bundle.inputData.message) body.message = bundle.inputData.message;

  const response = await api.post(z, `/invoices/${bundle.inputData.invoiceId}/send`, body);
  return response;
};

module.exports = {
  key: 'invoice_send',
  noun: 'Invoice',
  
  display: {
    label: 'Send Invoice',
    description: 'Sends an invoice via email to the customer.',
  },

  operation: {
    inputFields: [
      {
        key: 'invoiceId',
        label: 'Invoice ID',
        type: 'string',
        required: true,
        helpText: 'UUID of the invoice to send',
      },
      {
        key: 'recipientEmail',
        label: 'Recipient Email',
        type: 'string',
        required: false,
        helpText: 'Override recipient email (defaults to organization email)',
      },
      {
        key: 'ccEmail',
        label: 'CC Email',
        type: 'string',
        required: false,
        helpText: 'CC email address',
      },
      {
        key: 'subject',
        label: 'Email Subject',
        type: 'string',
        required: false,
        helpText: 'Email subject line (defaults to invoice template)',
      },
      {
        key: 'message',
        label: 'Email Message',
        type: 'text',
        required: false,
        helpText: 'Email body message',
      },
    ],
    
    perform,

    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      invoiceNumber: 'INV-2025-001',
      status: 'Sent',
      sentAt: '2025-01-15T10:30:00Z',
    },

    outputFields: [
      { key: 'id', label: 'Invoice ID' },
      { key: 'invoiceNumber', label: 'Invoice Number' },
      { key: 'status', label: 'Status' },
      { key: 'sentAt', label: 'Sent At', type: 'datetime' },
    ],
  },
};

