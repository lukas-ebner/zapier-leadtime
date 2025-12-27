'use strict';

const perform = async (z, bundle) => {
  const response = await z.request({
    method: 'DELETE',
    url: `https://leadtime.app/api/public/task-pipelines/${bundle.inputData.pipelineId}`,
  });

  return response.data || { id: bundle.inputData.pipelineId, deleted: true };
};

module.exports = {
  key: 'task_pipeline_delete',
  noun: 'Task Pipeline',
  display: {
    label: 'Delete Task Pipeline',
    description: 'Deletes a Kanban board.',
  },
  operation: {
    inputFields: [
      {
        key: 'pipelineId',
        label: 'Pipeline',
        type: 'string',
        required: true,
        dynamic: 'task_pipeline_list.id.name',
        helpText: 'Select the pipeline to delete',
      },
    ],
    perform,
    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      deleted: true,
    },
  },
};

