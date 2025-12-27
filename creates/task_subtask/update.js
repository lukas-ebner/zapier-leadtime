'use strict';

const api = require('../../lib/api');

/**
 * Updates an existing subtask
 */
const perform = async (z, bundle) => {
  const body = {};

  if (bundle.inputData.title) body.title = bundle.inputData.title;
  if (bundle.inputData.completed !== undefined) body.completed = bundle.inputData.completed;
  if (bundle.inputData.assignedToId) body.assignedToId = bundle.inputData.assignedToId;
  if (bundle.inputData.dueDate) body.dueDate = bundle.inputData.dueDate;

  const response = await api.patch(
    z,
    `/tasks/${bundle.inputData.taskId}/subtasks/${bundle.inputData.subtaskId}`,
    body
  );
  return response;
};

module.exports = {
  key: 'task_subtask_update',
  noun: 'Task Subtask',
  
  display: {
    label: 'Update Task Subtask',
    description: 'Updates an existing subtask on a task.',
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
        helpText: 'UUID of the subtask to update',
      },
      {
        key: 'title',
        label: 'Title',
        type: 'string',
        required: false,
        helpText: 'New title',
      },
      {
        key: 'completed',
        label: 'Completed',
        type: 'boolean',
        required: false,
        helpText: 'Mark as completed/uncompleted',
      },
      {
        key: 'assignedToId',
        label: 'Assigned To',
        type: 'string',
        required: false,
        dynamic: 'employee_list.id.name',
        helpText: 'Reassign subtask',
      },
      {
        key: 'dueDate',
        label: 'Due Date',
        type: 'datetime',
        required: false,
        helpText: 'New due date',
      },
    ],
    
    perform,

    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      title: 'Updated subtask',
      completed: true,
    },

    outputFields: [
      { key: 'id', label: 'Subtask ID' },
      { key: 'title', label: 'Title' },
      { key: 'completed', label: 'Completed' },
    ],
  },
};

