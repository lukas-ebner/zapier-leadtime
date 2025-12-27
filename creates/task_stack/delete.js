'use strict';

const perform = async (z, bundle) => {
  const response = await z.request({
    method: 'DELETE',
    url: `https://leadtime.app/api/public/task-stacks/${bundle.inputData.stackId}`,
  });

  return response.data || { id: bundle.inputData.stackId, deleted: true };
};

module.exports = {
  key: 'task_stack_delete',
  noun: 'Task Stack',
  display: {
    label: 'Delete Task Stack',
    description: 'Deletes a task stack.',
  },
  operation: {
    inputFields: [
      {
        key: 'stackId',
        label: 'Task Stack',
        type: 'string',
        required: true,
        dynamic: 'task_stack_list.id.name',
        helpText: 'Select the stack to delete',
      },
    ],
    perform,
    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      deleted: true,
    },
  },
};

