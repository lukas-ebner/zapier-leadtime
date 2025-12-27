'use strict';

const perform = async (z, bundle) => {
  const response = await z.request({
    url: `https://leadtime.app/api/public/task-stacks/${bundle.inputData.stackId}`,
  });

  return [response.data];
};

module.exports = {
  key: 'task_stack_get',
  noun: 'Task Stack',
  display: {
    label: 'Get Task Stack',
    description: 'Gets a single task stack by ID.',
  },
  operation: {
    inputFields: [
      {
        key: 'stackId',
        label: 'Task Stack',
        type: 'string',
        required: true,
        dynamic: 'task_stack_list.id.name',
        helpText: 'Select the task stack',
      },
    ],
    perform,
    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      name: 'Product Backlog',
      tasks: [],
    },
  },
};

