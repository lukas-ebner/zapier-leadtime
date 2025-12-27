'use strict';

const perform = async (z, bundle) => {
  const response = await z.request({
    method: 'DELETE',
    url: `https://leadtime.app/api/public/product-categories/${bundle.inputData.categoryId}`,
  });

  return response.data || { id: bundle.inputData.categoryId, deleted: true };
};

module.exports = {
  key: 'product_category_delete',
  noun: 'Product Category',
  display: {
    label: 'Delete Product Category',
    description: 'Deletes a product category.',
  },
  operation: {
    inputFields: [
      {
        key: 'categoryId',
        label: 'Category',
        type: 'string',
        required: true,
        dynamic: 'product_category_list.id.name',
        helpText: 'Select the category to delete',
      },
    ],
    perform,
    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      deleted: true,
    },
  },
};

