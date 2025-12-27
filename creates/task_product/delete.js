'use strict';

const api = require('../../lib/api');

/**
 * Deletes a product/line item from a task
 */
const perform = async (z, bundle) => {
  const response = await api.delete(
    z,
    `/tasks/${bundle.inputData.taskId}/products/${bundle.inputData.productId}`
  );
  
  return response || { id: bundle.inputData.productId, deleted: true };
};

module.exports = {
  key: 'task_product_delete',
  noun: 'Task Product',
  
  display: {
    label: 'Delete Task Product',
    description: 'Deletes a product/line item from a task.',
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
        helpText: 'UUID of the product to delete',
      },
    ],
    
    perform,

    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      deleted: true,
    },

    outputFields: [
      { key: 'id', label: 'Product ID' },
      { key: 'deleted', label: 'Deleted', type: 'boolean' },
    ],
  },
};

