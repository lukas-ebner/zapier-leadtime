'use strict';

const api = require('../../lib/api');

/**
 * Creates a new comment on a task
 */
const perform = async (z, bundle) => {
  const body = {
    body: bundle.inputData.body,
  };

  if (bundle.inputData.isInternal !== undefined) {
    body.isInternal = bundle.inputData.isInternal;
  }

  const response = await api.post(z, `/tasks/${bundle.inputData.taskId}/comments`, body);
  return response;
};

module.exports = {
  key: 'task_comment_create',
  noun: 'Task Comment',
  
  display: {
    label: 'Create Task Comment',
    description: 'Creates a new comment on a task.',
  },

  operation: {
    inputFields: [
      {
        key: 'taskId',
        label: 'Task ID',
        type: 'string',
        required: true,
        helpText: 'UUID of the task to comment on',
      },
      {
        key: 'body',
        label: 'Comment',
        type: 'text',
        required: true,
        helpText: 'Comment text (supports HTML/Markdown)',
      },
      {
        key: 'isInternal',
        label: 'Internal Only',
        type: 'boolean',
        required: false,
        default: 'false',
        helpText: 'Hide comment from external guests',
      },
    ],
    
    perform,

    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      body: 'New comment added',
      createdAt: '2025-01-15T10:30:00Z',
      isInternal: false,
    },

    outputFields: [
      { key: 'id', label: 'Comment ID' },
      { key: 'body', label: 'Comment Text' },
      { key: 'createdAt', label: 'Created At' },
      { key: 'isInternal', label: 'Internal Only' },
    ],
  },
};

