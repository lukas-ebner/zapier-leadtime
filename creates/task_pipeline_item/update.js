'use strict';

const perform = async (z, bundle) => {
  const body = {};

  if (bundle.inputData.name) body.name = bundle.inputData.name;
  if (bundle.inputData.order !== undefined) body.order = bundle.inputData.order;
  if (bundle.inputData.color) body.color = bundle.inputData.color;

  const response = await z.request({
    method: 'PATCH',
    url: `https://leadtime.app/api/public/task-pipelines/${bundle.inputData.pipelineId}/items/${bundle.inputData.itemId}`,
    body,
  });

  return response.data;
};

module.exports = {
  key: 'task_pipeline_item_update',
  noun: 'Pipeline Stage',
  display: {
    label: 'Update Pipeline Stage',
    description: 'Updates a stage/column in a Kanban board.',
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
        helpText: 'UUID of the stage to update',
      },
      {
        key: 'name',
        label: 'Name',
        type: 'string',
        required: false,
      },
      {
        key: 'order',
        label: 'Order',
        type: 'integer',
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
      name: 'Updated Stage',
    },
  },
};

