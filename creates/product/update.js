'use strict';

const api = require('../../lib/api');

/**
 * Updates an existing product in the catalog
 */
const perform = async (z, bundle) => {
  const body = {};

  if (bundle.inputData.name) body.name = bundle.inputData.name;
  if (bundle.inputData.unitPrice !== undefined) body.unitPrice = bundle.inputData.unitPrice;
  if (bundle.inputData.unit) body.unit = bundle.inputData.unit;
  if (bundle.inputData.description) body.description = bundle.inputData.description;
  if (bundle.inputData.categoryId) body.categoryId = bundle.inputData.categoryId;
  if (bundle.inputData.vatRate !== undefined) body.vatRate = bundle.inputData.vatRate;
  if (bundle.inputData.sku) body.sku = bundle.inputData.sku;

  const response = await api.patch(z, `/products/${bundle.inputData.productId}`, body);
  return response;
};

module.exports = {
  key: 'product_update',
  noun: 'Product',
  
  display: {
    label: 'Update Product',
    description: 'Updates an existing product in the catalog.',
  },

  operation: {
    inputFields: [
      {
        key: 'productId',
        label: 'Product',
        type: 'string',
        required: true,
        dynamic: 'product_list.id.name',
        helpText: 'Select the product to update',
      },
      {
        key: 'name',
        label: 'Name',
        type: 'string',
        required: false,
        helpText: 'New product name',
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
        helpText: 'New unit',
      },
      {
        key: 'description',
        label: 'Description',
        type: 'text',
        required: false,
        helpText: 'New description',
      },
      {
        key: 'categoryId',
        label: 'Category',
        type: 'string',
        required: false,
        dynamic: 'product_category_list.id.name',
        helpText: 'New category',
      },
      {
        key: 'vatRate',
        label: 'VAT Rate (%)',
        type: 'number',
        required: false,
        helpText: 'New VAT percentage',
      },
      {
        key: 'sku',
        label: 'SKU',
        type: 'string',
        required: false,
        helpText: 'New SKU',
      },
    ],
    
    perform,

    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      name: 'Updated Product',
      unitPrice: 175,
    },

    outputFields: [
      { key: 'id', label: 'Product ID' },
      { key: 'name', label: 'Name' },
      { key: 'unitPrice', label: 'Unit Price' },
    ],
  },
};

