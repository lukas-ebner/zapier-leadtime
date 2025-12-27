'use strict';

const perform = async (z, bundle) => {
  const body = {
    name: bundle.inputData.name,
  };

  if (bundle.inputData.description) body.description = bundle.inputData.description;

  const response = await z.request({
    method: 'POST',
    url: 'https://leadtime.app/api/public/task-pipelines',
    body,
  });

  return response.data;
};

module.exports = {
  key: 'task_pipeline_create',
  noun: 'Task Pipeline',
  display: {
    label: 'Create Task Pipeline',
    description: 'Creates a new Kanban board.',
  },
  operation: {
    inputFields: [
      {
        key: 'name',
        label: 'Name',
        type: 'string',
        required: true,
        helpText: 'Pipeline name (e.g., "Development Board")',
      },
      {
        key: 'description',
        label: 'Description',
        type: 'text',
        required: false,
        helpText: 'Pipeline description',
      },
    ],
    perform,
    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      name: 'New Pipeline',
    },
  },
};

