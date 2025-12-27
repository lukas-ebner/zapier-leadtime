'use strict';

const perform = async (z, bundle) => {
  const body = {
    name: bundle.inputData.name,
  };

  if (bundle.inputData.order !== undefined) body.order = bundle.inputData.order;
  if (bundle.inputData.color) body.color = bundle.inputData.color;

  const response = await z.request({
    method: 'POST',
    url: `https://leadtime.app/api/public/task-pipelines/${bundle.inputData.pipelineId}/items`,
    body,
  });

  return response.data;
};

module.exports = {
  key: 'task_pipeline_item_create',
  noun: 'Pipeline Stage',
  display: {
    label: 'Create Pipeline Stage',
    description: 'Creates a new stage/column in a Kanban board.',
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
        key: 'name',
        label: 'Name',
        type: 'string',
        required: true,
        helpText: 'Stage name (e.g., "In Progress", "Review")',
      },
      {
        key: 'order',
        label: 'Order',
        type: 'integer',
        required: false,
        helpText: 'Display order (lower numbers appear first)',
      },
      {
        key: 'color',
        label: 'Color',
        type: 'string',
        required: false,
        helpText: 'Hex color code (e.g., #3c6fb7)',
      },
    ],
    perform,
    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      name: 'New Stage',
      order: 1,
    },
  },
};

