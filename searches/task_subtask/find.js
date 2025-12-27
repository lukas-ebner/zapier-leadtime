'use strict';

const api = require('../../lib/api');

/**
 * Finds all subtasks of a task
 */
const perform = async (z, bundle) => {
  const response = await api.get(z, `/tasks/${bundle.inputData.taskId}/subtasks`);

  const items = response.items || response || [];
  return items;
};

module.exports = {
  key: 'task_subtask_find',
  noun: 'Task Subtask',
  
  display: {
    label: 'Find Task Subtasks',
    description: 'Finds all subtasks of a task.',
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
    ],
    
    perform,

    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      title: 'Subtask 1',
      completed: false,
      assignedToId: '456e7890-e89b-12d3-a456-426614174000',
      dueDate: '2025-01-20',
    },

    outputFields: [
      { key: 'id', label: 'Subtask ID', type: 'string' },
      { key: 'title', label: 'Title', type: 'string' },
      { key: 'completed', label: 'Completed', type: 'boolean' },
      { key: 'assignedToId', label: 'Assigned To ID', type: 'string' },
      { key: 'dueDate', label: 'Due Date', type: 'datetime' },
    ],
  },
};

