'use strict';

const perform = async (z, bundle) => {
  const response = await z.request({
    url: `https://leadtime.app/api/public/task-pipelines/${bundle.inputData.pipelineId}`,
  });

  return [response.data];
};

module.exports = {
  key: 'task_pipeline_get',
  noun: 'Task Pipeline',
  display: {
    label: 'Get Task Pipeline',
    description: 'Gets a single Kanban board by ID.',
  },
  operation: {
    inputFields: [
      {
        key: 'pipelineId',
        label: 'Pipeline',
        type: 'string',
        required: true,
        dynamic: 'task_pipeline_list.id.name',
        helpText: 'Select the pipeline',
      },
    ],
    perform,
    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      name: 'Development Board',
      description: 'Main development workflow',
      items: [],
    },
  },
};

