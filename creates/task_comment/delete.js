'use strict';

const api = require('../../lib/api');

/**
 * Deletes a comment from a task
 */
const perform = async (z, bundle) => {
  const response = await api.delete(
    z,
    `/tasks/${bundle.inputData.taskId}/comments/${bundle.inputData.commentId}`
  );
  
  return response || { id: bundle.inputData.commentId, deleted: true };
};

module.exports = {
  key: 'task_comment_delete',
  noun: 'Task Comment',
  
  display: {
    label: 'Delete Task Comment',
    description: 'Deletes a comment from a task.',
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
        helpText: 'UUID of the comment to delete',
      },
    ],
    
    perform,

    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      deleted: true,
    },

    outputFields: [
      { key: 'id', label: 'Comment ID' },
      { key: 'deleted', label: 'Deleted', type: 'boolean' },
    ],
  },
};

