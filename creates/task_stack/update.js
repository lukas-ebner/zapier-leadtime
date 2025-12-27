'use strict';

const perform = async (z, bundle) => {
  const body = {};

  if (bundle.inputData.name) body.name = bundle.inputData.name;
  if (bundle.inputData.description) body.description = bundle.inputData.description;
  if (bundle.inputData.color) body.color = bundle.inputData.color;

  const response = await z.request({
    method: 'PATCH',
    url: `https://leadtime.app/api/public/task-stacks/${bundle.inputData.stackId}`,
    body,
  });

  return response.data;
};

module.exports = {
  key: 'task_stack_update',
  noun: 'Task Stack',
  display: {
    label: 'Update Task Stack',
    description: 'Updates an existing task stack.',
  },
  operation: {
    inputFields: [
      {
        key: 'stackId',
        label: 'Task Stack',
        type: 'string',
        required: true,
        dynamic: 'task_stack_list.id.name',
        helpText: 'Select the stack to update',
      },
      {
        key: 'name',
        label: 'Name',
        type: 'string',
        required: false,
      },
      {
        key: 'description',
        label: 'Description',
        type: 'text',
        required: false,
      },
      {
        key: 'color',
        label: 'Color',
        type: 'string',
        required: false,
      },
    ],
    perform,
    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      name: 'Updated Stack',
    },
  },
};

