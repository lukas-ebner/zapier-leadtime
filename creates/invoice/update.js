'use strict';

const api = require('../../lib/api');

/**
 * Updates an existing invoice in Leadtime
 */
const perform = async (z, bundle) => {
  const body = {};

  // Only add fields that are provided
  if (bundle.inputData.invoiceDate) body.invoiceDate = bundle.inputData.invoiceDate;
  if (bundle.inputData.dueDate) body.dueDate = bundle.inputData.dueDate;
  if (bundle.inputData.title) body.title = bundle.inputData.title;
  if (bundle.inputData.introText) body.introText = bundle.inputData.introText;
  if (bundle.inputData.closingText) body.closingText = bundle.inputData.closingText;
  if (bundle.inputData.notes) body.notes = bundle.inputData.notes;
  if (bundle.inputData.vatRate !== undefined) body.vatRate = bundle.inputData.vatRate;
  if (bundle.inputData.discount !== undefined) body.discount = bundle.inputData.discount;
  if (bundle.inputData.discountType) body.discountType = bundle.inputData.discountType;

  const response = await api.patch(z, `/invoices/${bundle.inputData.invoiceId}`, body);
  return response;
};

module.exports = {
  key: 'invoice_update',
  noun: 'Invoice',
  
  display: {
    label: 'Update Invoice',
    description: 'Updates an existing invoice in Leadtime.',
  },

  operation: {
    inputFields: [
      {
        key: 'invoiceId',
        label: 'Invoice ID',
        type: 'string',
        required: true,
        helpText: 'UUID of the invoice to update',
      },
      {
        key: 'invoiceDate',
        label: 'Invoice Date',
        type: 'datetime',
        required: false,
        helpText: 'New invoice date',
      },
      {
        key: 'dueDate',
        label: 'Due Date',
        type: 'datetime',
        required: false,
        helpText: 'New payment due date',
      },
      {
        key: 'title',
        label: 'Title',
        type: 'string',
        required: false,
        helpText: 'New invoice title',
      },
      {
        key: 'introText',
        label: 'Intro Text',
        type: 'text',
        required: false,
        helpText: 'New introduction text',
      },
      {
        key: 'closingText',
        label: 'Closing Text',
        type: 'text',
        required: false,
        helpText: 'New closing text',
      },
      {
        key: 'notes',
        label: 'Internal Notes',
        type: 'text',
        required: false,
        helpText: 'New internal notes',
      },
      {
        key: 'vatRate',
        label: 'VAT Rate (%)',
        type: 'number',
        required: false,
        helpText: 'New VAT percentage',
      },
      {
        key: 'discount',
        label: 'Discount',
        type: 'number',
        required: false,
        helpText: 'New discount amount',
      },
      {
        key: 'discountType',
        label: 'Discount Type',
        type: 'string',
        required: false,
        choices: ['Percentage', 'Absolute'],
        helpText: 'New discount type',
      },
    ],
    
    perform,

    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      invoiceNumber: 'INV-2025-001',
      status: 'Draft',
      totalNet: 1200,
      totalGross: 1428,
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

