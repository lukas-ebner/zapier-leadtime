'use strict';

const perform = async (z, bundle) => {
  const body = {
    name: bundle.inputData.name,
  };

  if (bundle.inputData.projectId) body.projectId = bundle.inputData.projectId;
  if (bundle.inputData.description) body.description = bundle.inputData.description;
  if (bundle.inputData.color) body.color = bundle.inputData.color;

  const response = await z.request({
    method: 'POST',
    url: 'https://leadtime.app/api/public/task-stacks',
    body,
  });

  return response.data;
};

module.exports = {
  key: 'task_stack_create',
  noun: 'Task Stack',
  display: {
    label: 'Create Task Stack',
    description: 'Creates a new task stack/backlog.',
  },
  operation: {
    inputFields: [
      {
        key: 'name',
        label: 'Name',
        type: 'string',
        required: true,
        helpText: 'Stack name',
      },
      {
        key: 'projectId',
        label: 'Project',
        type: 'string',
        required: false,
        dynamic: 'project_list.id.name',
        helpText: 'Link to project (optional)',
      },
      {
        key: 'description',
        label: 'Description',
        type: 'text',
        required: false,
        helpText: 'Stack description',
      },
      {
        key: 'color',
        label: 'Color',
        type: 'string',
        required: false,
        helpText: 'Hex color code',
      },
    ],
    perform,
    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      name: 'New Stack',
    },
  },
};

