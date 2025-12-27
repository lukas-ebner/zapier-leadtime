'use strict';

const perform = async (z, bundle) => {
  const response = await z.request({
    url: 'https://leadtime.app/api/public/task-stacks',
  });

  const items = response.data.items || response.data || [];
  return items.map(s => ({
    id: s.id,
    name: s.name,
  }));
};

module.exports = {
  key: 'task_stack_list',
  noun: 'Task Stack',
  display: {
    label: 'List Task Stacks',
    description: 'Lists all task stacks (for dropdowns).',
    hidden: true,
  },
  operation: {
    perform,
    sample: { id: '123', name: 'Product Backlog' },
  },
};

