'use strict';

const api = require('../../lib/api');

/**
 * Creates a new invoice in Leadtime
 */
const perform = async (z, bundle) => {
  const body = {
    projectId: bundle.inputData.projectId,
  };

  // Add optional fields if provided
  if (bundle.inputData.invoiceDate) body.invoiceDate = bundle.inputData.invoiceDate;
  if (bundle.inputData.dueDate) body.dueDate = bundle.inputData.dueDate;
  if (bundle.inputData.title) body.title = bundle.inputData.title;
  if (bundle.inputData.introText) body.introText = bundle.inputData.introText;
  if (bundle.inputData.closingText) body.closingText = bundle.inputData.closingText;
  if (bundle.inputData.notes) body.notes = bundle.inputData.notes;
  if (bundle.inputData.vatRate !== undefined) body.vatRate = bundle.inputData.vatRate;
  if (bundle.inputData.discount !== undefined) body.discount = bundle.inputData.discount;
  if (bundle.inputData.discountType) body.discountType = bundle.inputData.discountType;

  const response = await api.post(z, '/invoices', body);
  return response;
};

module.exports = {
  key: 'invoice_create',
  noun: 'Invoice',
  
  display: {
    label: 'Create Invoice',
    description: 'Creates a new invoice in Leadtime.',
  },

  operation: {
    inputFields: [
      {
        key: 'projectId',
        label: 'Project',
        type: 'string',
        required: true,
        dynamic: 'project_list.id.name',
        helpText: 'Project to create invoice for',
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
        key: 'title',
        label: 'Title',
        type: 'string',
        required: false,
        helpText: 'Invoice title/subject',
      },
      {
        key: 'introText',
        label: 'Intro Text',
        type: 'text',
        required: false,
        helpText: 'Introduction text at the beginning of invoice',
      },
      {
        key: 'closingText',
        label: 'Closing Text',
        type: 'text',
        required: false,
        helpText: 'Closing text at the end of invoice',
      },
      {
        key: 'notes',
        label: 'Internal Notes',
        type: 'text',
        required: false,
        helpText: 'Internal notes (not visible on invoice)',
      },
      {
        key: 'vatRate',
        label: 'VAT Rate (%)',
        type: 'number',
        required: false,
        helpText: 'VAT percentage (e.g., 19 for 19%)',
      },
      {
        key: 'discount',
        label: 'Discount',
        type: 'number',
        required: false,
        helpText: 'Discount amount or percentage',
      },
      {
        key: 'discountType',
        label: 'Discount Type',
        type: 'string',
        required: false,
        choices: ['Percentage', 'Absolute'],
        helpText: 'How discount is applied',
      },
    ],
    
    perform,

    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      invoiceNumber: 'INV-2025-001',
      status: 'Draft',
      totalNet: 1000,
      totalGross: 1190,
    },

    outputFields: [
      { key: 'id', label: 'Invoice ID' },
      { key: 'invoiceNumber', label: 'Invoice Number' },
      { key: 'status', label: 'Status' },
      { key: 'totalNet', label: 'Total Net' },
      { key: 'totalGross', label: 'Total Gross' },
    ],
  },
};

