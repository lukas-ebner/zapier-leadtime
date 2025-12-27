'use strict';

const perform = async (z, bundle) => {
  const body = {};

  if (bundle.inputData.invoiceDate) body.invoiceDate = bundle.inputData.invoiceDate;
  if (bundle.inputData.dueDate) body.dueDate = bundle.inputData.dueDate;
  if (bundle.inputData.includeTimeBookings !== undefined) {
    body.includeTimeBookings = bundle.inputData.includeTimeBookings;
  }
  if (bundle.inputData.includeProducts !== undefined) {
    body.includeProducts = bundle.inputData.includeProducts;
  }

  const response = await z.request({
    method: 'POST',
    url: `https://leadtime.app/api/public/potential-invoices/${bundle.inputData.potentialInvoiceId}/create-invoice`,
    body,
  });

  return response.data;
};

module.exports = {
  key: 'potential_invoice_convert',
  noun: 'Potential Invoice',
  display: {
    label: 'Convert to Invoice',
    description: 'Converts unbilled time/products into an invoice.',
  },
  operation: {
    inputFields: [
      {
        key: 'potentialInvoiceId',
        label: 'Potential Invoice / Project',
        type: 'string',
        required: true,
        dynamic: 'project_list.id.name',
        helpText: 'Select the project with unbilled items',
      },
      {
        key: 'invoiceDate',
        label: 'Invoice Date',
        type: 'datetime',
        required: false,
        helpText: 'Invoice date (defaults to today)',
      },
      {
        key: 'dueDate',
        label: 'Due Date',
        type: 'datetime',
        required: false,
        helpText: 'Payment due date',
      },
      {
        key: 'includeTimeBookings',
        label: 'Include Time Bookings',
        type: 'boolean',
        required: false,
        default: 'true',
        helpText: 'Include unbilled time bookings',
      },
      {
        key: 'includeProducts',
        label: 'Include Products',
        type: 'boolean',
        required: false,
        default: 'true',
        helpText: 'Include unbilled products',
      },
    ],
    perform,
    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      invoiceNumber: 'INV-2025-042',
      status: 'Draft',
    },
  },
};

