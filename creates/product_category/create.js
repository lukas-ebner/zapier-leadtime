'use strict';

const perform = async (z, bundle) => {
  const body = {
    name: bundle.inputData.name,
  };

  if (bundle.inputData.color) body.color = bundle.inputData.color;
  if (bundle.inputData.description) body.description = bundle.inputData.description;

  const response = await z.request({
    method: 'POST',
    url: 'https://leadtime.app/api/public/product-categories',
    body,
  });

  return response.data;
};

module.exports = {
  key: 'product_category_create',
  noun: 'Product Category',
  display: {
    label: 'Create Product Category',
    description: 'Creates a new product category.',
  },
  operation: {
    inputFields: [
      {
        key: 'name',
        label: 'Name',
        type: 'string',
        required: true,
        helpText: 'Category name',
      },
      {
        key: 'color',
        label: 'Color',
        type: 'string',
        required: false,
        helpText: 'Hex color code (e.g., #3498db)',
      },
      {
        key: 'description',
        label: 'Description',
        type: 'text',
        required: false,
        helpText: 'Category description',
      },
    ],
    perform,
    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      name: 'New Category',
    },
  },
};

