'use strict';

const perform = async (z, bundle) => {
  const params = {
    page: 1,
    pageSize: 100,
  };

  const response = await z.request({
    url: 'https://leadtime.app/api/public/task-pipelines',
    params,
  });

  const items = response.data.items || response.data || [];
  return items;
};

module.exports = {
  key: 'task_pipeline_find',
  noun: 'Task Pipeline',
  display: {
    label: 'Find Task Pipelines',
    description: 'Finds all Kanban boards.',
  },
  operation: {
    inputFields: [
      {
        key: 'limit',
        label: 'Limit',
        type: 'integer',
        required: false,
        helpText: 'Maximum number of pipelines to return',
      },
    ],
    perform,
    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      name: 'Development Board',
      description: 'Main development workflow',
    },
  },
};

