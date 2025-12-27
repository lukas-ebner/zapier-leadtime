'use strict';

const perform = async (z, bundle) => {
  const body = {};

  if (bundle.inputData.name) body.name = bundle.inputData.name;
  if (bundle.inputData.color) body.color = bundle.inputData.color;
  if (bundle.inputData.description) body.description = bundle.inputData.description;

  const response = await z.request({
    method: 'PATCH',
    url: `https://leadtime.app/api/public/product-categories/${bundle.inputData.categoryId}`,
    body,
  });

  return response.data;
};

module.exports = {
  key: 'product_category_update',
  noun: 'Product Category',
  display: {
    label: 'Update Product Category',
    description: 'Updates an existing product category.',
  },
  operation: {
    inputFields: [
      {
        key: 'categoryId',
        label: 'Category',
        type: 'string',
        required: true,
        dynamic: 'product_category_list.id.name',
        helpText: 'Select the category to update',
      },
      {
        key: 'name',
        label: 'Name',
        type: 'string',
        required: false,
      },
      {
        key: 'color',
        label: 'Color',
        type: 'string',
        required: false,
      },
      {
        key: 'description',
        label: 'Description',
        type: 'text',
        required: false,
      },
    ],
    perform,
    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      name: 'Updated Category',
    },
  },
};

