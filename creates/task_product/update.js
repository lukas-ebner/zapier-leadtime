'use strict';

const api = require('../../lib/api');

/**
 * Updates an existing product/line item on a task
 */
const perform = async (z, bundle) => {
  const body = {};

  if (bundle.inputData.name) body.name = bundle.inputData.name;
  if (bundle.inputData.quantity !== undefined) body.quantity = bundle.inputData.quantity;
  if (bundle.inputData.unitPrice !== undefined) body.unitPrice = bundle.inputData.unitPrice;
  if (bundle.inputData.unit) body.unit = bundle.inputData.unit;
  if (bundle.inputData.description) body.description = bundle.inputData.description;
  if (bundle.inputData.vatRate !== undefined) body.vatRate = bundle.inputData.vatRate;
  if (bundle.inputData.discount !== undefined) body.discount = bundle.inputData.discount;
  if (bundle.inputData.discountType) body.discountType = bundle.inputData.discountType;

  const response = await api.patch(
    z,
    `/tasks/${bundle.inputData.taskId}/products/${bundle.inputData.productId}`,
    body
  );
  return response;
};

module.exports = {
  key: 'task_product_update',
  noun: 'Task Product',
  
  display: {
    label: 'Update Task Product',
    description: 'Updates an existing product/line item on a task.',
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
        key: 'productId',
        label: 'Product ID',
        type: 'string',
        required: true,
        helpText: 'UUID of the product to update',
      },
      {
        key: 'name',
        label: 'Name',
        type: 'string',
        required: false,
        helpText: 'New product/service name',
      },
      {
        key: 'quantity',
        label: 'Quantity',
        type: 'number',
        required: false,
        helpText: 'New quantity',
      },
      {
        key: 'unitPrice',
        label: 'Unit Price',
        type: 'number',
        required: false,
        helpText: 'New unit price',
      },
      {
        key: 'unit',
        label: 'Unit',
        type: 'string',
        required: false,
        choices: ['Hour', 'Day', 'Piece', 'Month', 'FlatRate'],
        helpText: 'New unit of measurement',
      },
      {
        key: 'description',
        label: 'Description',
        type: 'text',
        required: false,
        helpText: 'New description',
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
        helpText: 'New discount',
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
      name: 'Updated Product',
      quantity: 15,
      unitPrice: 175,
    },

    outputFields: [
      { key: 'id', label: 'Product ID' },
      { key: 'name', label: 'Name' },
      { key: 'quantity', label: 'Quantity' },
      { key: 'unitPrice', label: 'Unit Price' },
    ],
  },
};

