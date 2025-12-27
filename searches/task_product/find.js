'use strict';

const api = require('../../lib/api');

/**
 * Finds all products/line items on a task
 */
const perform = async (z, bundle) => {
  const response = await api.get(z, `/tasks/${bundle.inputData.taskId}/products`);

  const items = response.items || response || [];
  return items;
};

module.exports = {
  key: 'task_product_find',
  noun: 'Task Product',
  
  display: {
    label: 'Find Task Products',
    description: 'Finds all products/line items on a task.',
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
    ],
    
    perform,

    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      name: 'Development Services',
      quantity: 10,
      unitPrice: 150,
      unit: 'Hour',
      totalNet: 1500,
    },

    outputFields: [
      { key: 'id', label: 'Product ID', type: 'string' },
      { key: 'name', label: 'Name', type: 'string' },
      { key: 'quantity', label: 'Quantity', type: 'number' },
      { key: 'unitPrice', label: 'Unit Price', type: 'number' },
      { key: 'unit', label: 'Unit', type: 'string' },
      { key: 'totalNet', label: 'Total Net', type: 'number' },
    ],
  },
};

