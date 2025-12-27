'use strict';

const perform = async (z, bundle) => {
  const params = {};

  if (bundle.inputData.projectId) {
    params.projectId = bundle.inputData.projectId;
  }

  const response = await z.request({
    url: 'https://leadtime.app/api/public/task-stacks',
    params,
  });

  const items = response.data.items || response.data || [];
  return items;
};

module.exports = {
  key: 'task_stack_find',
  noun: 'Task Stack',
  display: {
    label: 'Find Task Stacks',
    description: 'Finds task stacks/backlogs.',
  },
  operation: {
    inputFields: [
      {
        key: 'projectId',
        label: 'Project',
        type: 'string',
        required: false,
        dynamic: 'project_list.id.name',
        helpText: 'Filter by project',
      },
    ],
    perform,
    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      name: 'Product Backlog',
      taskCount: 25,
    },
  },
};

