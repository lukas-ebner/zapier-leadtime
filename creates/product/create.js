'use strict';

const api = require('../../lib/api');

/**
 * Creates a new product in the global catalog
 */
const perform = async (z, bundle) => {
  const body = {
    name: bundle.inputData.name,
    unitPrice: bundle.inputData.unitPrice,
  };

  if (bundle.inputData.unit) body.unit = bundle.inputData.unit;
  if (bundle.inputData.description) body.description = bundle.inputData.description;
  if (bundle.inputData.categoryId) body.categoryId = bundle.inputData.categoryId;
  if (bundle.inputData.vatRate !== undefined) body.vatRate = bundle.inputData.vatRate;
  if (bundle.inputData.sku) body.sku = bundle.inputData.sku;

  const response = await api.post(z, '/products', body);
  return response;
};

module.exports = {
  key: 'product_create',
  noun: 'Product',
  
  display: {
    label: 'Create Product',
    description: 'Creates a new product in the global catalog.',
  },

  operation: {
    inputFields: [
      {
        key: 'name',
        label: 'Name',
        type: 'string',
        required: true,
        helpText: 'Product/service name',
      },
      {
        key: 'unitPrice',
        label: 'Unit Price',
        type: 'number',
        required: true,
        helpText: 'Default price per unit',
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
        helpText: 'Product description',
      },
      {
        key: 'categoryId',
        label: 'Category',
        type: 'string',
        required: false,
        dynamic: 'product_category_list.id.name',
        helpText: 'Product category',
      },
      {
        key: 'vatRate',
        label: 'VAT Rate (%)',
        type: 'number',
        required: false,
        helpText: 'Default VAT percentage (e.g., 19 for 19%)',
      },
      {
        key: 'sku',
        label: 'SKU',
        type: 'string',
        required: false,
        helpText: 'Stock keeping unit / product code',
      },
    ],
    
    perform,

    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      name: 'New Product',
      unitPrice: 100,
      unit: 'Hour',
    },

    outputFields: [
      { key: 'id', label: 'Product ID' },
      { key: 'name', label: 'Name' },
      { key: 'unitPrice', label: 'Unit Price' },
      { key: 'unit', label: 'Unit' },
    ],
  },
};

