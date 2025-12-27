'use strict';

const api = require('../../lib/api');

/**
 * Creates a new subtask on a task
 */
const perform = async (z, bundle) => {
  const body = {
    title: bundle.inputData.title,
  };

  if (bundle.inputData.completed !== undefined) body.completed = bundle.inputData.completed;
  if (bundle.inputData.assignedToId) body.assignedToId = bundle.inputData.assignedToId;
  if (bundle.inputData.dueDate) body.dueDate = bundle.inputData.dueDate;

  const response = await api.post(z, `/tasks/${bundle.inputData.taskId}/subtasks`, body);
  return response;
};

module.exports = {
  key: 'task_subtask_create',
  noun: 'Task Subtask',
  
  display: {
    label: 'Create Task Subtask',
    description: 'Creates a new subtask on a task.',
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
        key: 'title',
        label: 'Title',
        type: 'string',
        required: true,
        helpText: 'Subtask title/description',
      },
      {
        key: 'completed',
        label: 'Completed',
        type: 'boolean',
        required: false,
        default: 'false',
        helpText: 'Is the subtask completed?',
      },
      {
        key: 'assignedToId',
        label: 'Assigned To',
        type: 'string',
        required: false,
        dynamic: 'employee_list.id.name',
        helpText: 'Employee to assign this subtask to',
      },
      {
        key: 'dueDate',
        label: 'Due Date',
        type: 'datetime',
        required: false,
        helpText: 'Subtask due date',
      },
    ],
    
    perform,

    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      title: 'New subtask',
      completed: false,
    },

    outputFields: [
      { key: 'id', label: 'Subtask ID' },
      { key: 'title', label: 'Title' },
      { key: 'completed', label: 'Completed' },
      { key: 'assignedToId', label: 'Assigned To ID' },
    ],
  },
};

