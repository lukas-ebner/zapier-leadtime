'use strict';

const perform = async (z, bundle) => {
  const body = {};

  if (bundle.inputData.name) body.name = bundle.inputData.name;
  if (bundle.inputData.description) body.description = bundle.inputData.description;

  const response = await z.request({
    method: 'PATCH',
    url: `https://leadtime.app/api/public/task-pipelines/${bundle.inputData.pipelineId}`,
    body,
  });

  return response.data;
};

module.exports = {
  key: 'task_pipeline_update',
  noun: 'Task Pipeline',
  display: {
    label: 'Update Task Pipeline',
    description: 'Updates an existing Kanban board.',
  },
  operation: {
    inputFields: [
      {
        key: 'pipelineId',
        label: 'Pipeline',
        type: 'string',
        required: true,
        dynamic: 'task_pipeline_list.id.name',
        helpText: 'Select the pipeline to update',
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
    ],
    perform,
    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      name: 'Updated Pipeline',
    },
  },
};

