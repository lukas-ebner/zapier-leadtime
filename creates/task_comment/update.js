'use strict';

const api = require('../../lib/api');

/**
 * Updates an existing comment on a task
 */
const perform = async (z, bundle) => {
  const body = {};

  if (bundle.inputData.body) body.body = bundle.inputData.body;
  if (bundle.inputData.isInternal !== undefined) body.isInternal = bundle.inputData.isInternal;

  const response = await api.patch(
    z,
    `/tasks/${bundle.inputData.taskId}/comments/${bundle.inputData.commentId}`,
    body
  );
  return response;
};

module.exports = {
  key: 'task_comment_update',
  noun: 'Task Comment',
  
  display: {
    label: 'Update Task Comment',
    description: 'Updates an existing comment on a task.',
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
        key: 'commentId',
        label: 'Comment ID',
        type: 'string',
        required: true,
        helpText: 'UUID of the comment to update',
      },
      {
        key: 'body',
        label: 'Comment',
        type: 'text',
        required: false,
        helpText: 'Updated comment text',
      },
      {
        key: 'isInternal',
        label: 'Internal Only',
        type: 'boolean',
        required: false,
        helpText: 'Update internal visibility',
      },
    ],
    
    perform,

    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      body: 'Updated comment text',
      isInternal: false,
    },

    outputFields: [
      { key: 'id', label: 'Comment ID' },
      { key: 'body', label: 'Comment Text' },
      { key: 'isInternal', label: 'Internal Only' },
    ],
  },
};

