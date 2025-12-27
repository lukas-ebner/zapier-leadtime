'use strict';

const api = require('../../lib/api');

/**
 * Creates a new product/line item on a task
 */
const perform = async (z, bundle) => {
  const body = {
    name: bundle.inputData.name,
    quantity: bundle.inputData.quantity,
    unitPrice: bundle.inputData.unitPrice,
  };

  if (bundle.inputData.unit) body.unit = bundle.inputData.unit;
  if (bundle.inputData.description) body.description = bundle.inputData.description;
  if (bundle.inputData.vatRate !== undefined) body.vatRate = bundle.inputData.vatRate;
  if (bundle.inputData.discount !== undefined) body.discount = bundle.inputData.discount;
  if (bundle.inputData.discountType) body.discountType = bundle.inputData.discountType;

  const response = await api.post(z, `/tasks/${bundle.inputData.taskId}/products`, body);
  return response;
};

module.exports = {
  key: 'task_product_create',
  noun: 'Task Product',
  
  display: {
    label: 'Create Task Product',
    description: 'Creates a new product/line item on a task.',
  },

  operation: {
    inputFields: [
      {
        key: 'taskId',
        label: 'Task ID',
        type: 'string',
        required: true,
        helpText: 'UUID of the task',
      },
      {
        key: 'name',
        label: 'Name',
        type: 'string',
        required: true,
        helpText: 'Product/service name',
      },
      {
        key: 'quantity',
        label: 'Quantity',
        type: 'number',
        required: true,
        helpText: 'Quantity (hours, units, pieces, etc.)',
      },
      {
        key: 'unitPrice',
        label: 'Unit Price',
        type: 'number',
        required: true,
        helpText: 'Price per unit (in currency)',
      },
      {
        key: 'unit',
        label: 'Unit',
        type: 'string',
        required: false,
        choices: ['Hour', 'Day', 'Piece', 'Month', 'FlatRate'],
        helpText: 'Unit of measurement',
      },
      {
        key: 'description',
        label: 'Description',
        type: 'text',
        required: false,
        helpText: 'Product/service description',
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
      name: 'Development Services',
      quantity: 10,
      unitPrice: 150,
      unit: 'Hour',
    },

    outputFields: [
      { key: 'id', label: 'Product ID' },
      { key: 'name', label: 'Name' },
      { key: 'quantity', label: 'Quantity' },
      { key: 'unitPrice', label: 'Unit Price' },
      { key: 'unit', label: 'Unit' },
    ],
  },
};

