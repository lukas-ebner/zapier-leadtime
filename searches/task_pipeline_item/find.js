'use strict';

const perform = async (z, bundle) => {
  const response = await z.request({
    url: `https://leadtime.app/api/public/task-pipelines/${bundle.inputData.pipelineId}/items`,
  });

  const items = response.data.items || response.data || [];
  return items;
};

module.exports = {
  key: 'task_pipeline_item_find',
  noun: 'Pipeline Stage',
  display: {
    label: 'Find Pipeline Stages',
    description: 'Finds all stages/columns in a Kanban board.',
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
      name: 'In Progress',
      order: 2,
      color: '#3c6fb7',
    },
  },
};

