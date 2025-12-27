'use strict';

const perform = async (z, bundle) => {
  const response = await z.request({
    url: 'https://leadtime.app/api/public/task-pipelines',
    params: { pageSize: 200 },
  });

  const items = response.data.items || response.data || [];
  return items.map(pipeline => ({
    id: pipeline.id,
    name: pipeline.name,
  }));
};

module.exports = {
  key: 'task_pipeline_list',
  noun: 'Task Pipeline',
  display: {
    label: 'List Task Pipelines',
    description: 'Lists all Kanban boards (for dropdowns).',
    hidden: true,
  },
  operation: {
    perform,
    sample: { id: '123', name: 'Development Board' },
  },
};

