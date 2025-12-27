'use strict';

const perform = async (z, bundle) => {
  const response = await z.request({
    url: `https://leadtime.app/api/public/product-categories/${bundle.inputData.categoryId}`,
  });

  return [response.data];
};

module.exports = {
  key: 'product_category_get',
  noun: 'Product Category',
  display: {
    label: 'Get Product Category',
    description: 'Gets a single product category by ID.',
  },
  operation: {
    inputFields: [
      {
        key: 'categoryId',
        label: 'Category',
        type: 'string',
        required: true,
        dynamic: 'product_category_list.id.name',
        helpText: 'Select the category',
      },
    ],
    perform,
    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      name: 'Development',
      color: '#3498db',
    },
  },
};

