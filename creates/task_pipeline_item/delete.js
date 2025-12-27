'use strict';

const perform = async (z, bundle) => {
  const response = await z.request({
    method: 'DELETE',
    url: `https://leadtime.app/api/public/task-pipelines/${bundle.inputData.pipelineId}/items/${bundle.inputData.itemId}`,
  });

  return response.data || { id: bundle.inputData.itemId, deleted: true };
};

module.exports = {
  key: 'task_pipeline_item_delete',
  noun: 'Pipeline Stage',
  display: {
    label: 'Delete Pipeline Stage',
    description: 'Deletes a stage/column from a Kanban board.',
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
      {
        key: 'itemId',
        label: 'Stage ID',
        type: 'string',
        required: true,
        helpText: 'UUID of the stage to delete',
      },
    ],
    perform,
    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      deleted: true,
    },
  },
};

