'use strict';

const api = require('../../lib/api');

/**
 * Deletes a task from Leadtime
 */
const perform = async (z, bundle) => {
  const response = await api.delete(z, `/tasks/${bundle.inputData.taskId}`);
  
  // DELETE returns the deleted task or empty
  return response || { id: bundle.inputData.taskId, deleted: true };
};

module.exports = {
  key: 'task_delete',
  noun: 'Task',
  
  display: {
    label: 'Delete Task',
    description: 'Deletes a task from Leadtime.',
  },

  operation: {
    inputFields: [
      {
        key: 'taskId',
        label: 'Task ID',
        type: 'string',
        required: true,
        helpText: 'UUID or short number of the task to delete (e.g., "123" or "#123")',
      },
    ],
    
    perform,

    // Sample data for testing
    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      deleted: true,
    },

    outputFields: [
      { key: 'id', label: 'Task ID' },
      { key: 'deleted', label: 'Deleted' },
    ],
  },
};

