'use strict';

const api = require('../../lib/api');

/**
 * Deletes a subtask from a task
 */
const perform = async (z, bundle) => {
  const response = await api.delete(
    z,
    `/tasks/${bundle.inputData.taskId}/subtasks/${bundle.inputData.subtaskId}`
  );
  
  return response || { id: bundle.inputData.subtaskId, deleted: true };
};

module.exports = {
  key: 'task_subtask_delete',
  noun: 'Task Subtask',
  
  display: {
    label: 'Delete Task Subtask',
    description: 'Deletes a subtask from a task.',
  },

  operation: {
    inputFields: [
      {
        key: 'taskId',
        label: 'Task ID',
        type: 'string',
        required: true,
        helpText: 'UUID of the parent task',
      },
      {
        key: 'subtaskId',
        label: 'Subtask ID',
        type: 'string',
        required: true,
        helpText: 'UUID of the subtask to delete',
      },
    ],
    
    perform,

    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      deleted: true,
    },

    outputFields: [
      { key: 'id', label: 'Subtask ID' },
      { key: 'deleted', label: 'Deleted', type: 'boolean' },
    ],
  },
};

