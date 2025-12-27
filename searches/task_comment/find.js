'use strict';

const api = require('../../lib/api');

/**
 * Finds all comments on a task
 */
const perform = async (z, bundle) => {
  const response = await api.get(z, `/tasks/${bundle.inputData.taskId}/comments`);

  // API returns { items: [...], total, page, pageSize } or direct array
  const items = response.items || response || [];
  return items;
};

module.exports = {
  key: 'task_comment_find',
  noun: 'Task Comment',
  
  display: {
    label: 'Find Task Comments',
    description: 'Finds all comments on a task.',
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
      body: 'This is a comment on the task',
      createdAt: '2025-01-15T10:30:00Z',
      authorId: '456e7890-e89b-12d3-a456-426614174000',
      isInternal: false,
    },

    outputFields: [
      { key: 'id', label: 'Comment ID', type: 'string' },
      { key: 'body', label: 'Comment Text', type: 'string' },
      { key: 'createdAt', label: 'Created At', type: 'datetime' },
      { key: 'authorId', label: 'Author ID', type: 'string' },
      { key: 'isInternal', label: 'Internal Only', type: 'boolean' },
    ],
  },
};

