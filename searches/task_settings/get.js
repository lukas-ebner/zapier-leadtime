'use strict';

const perform = async (z, bundle) => {
  const response = await z.request({
    url: 'https://leadtime.app/api/public/task-settings',
  });

  return [response.data];
};

module.exports = {
  key: 'task_settings_get',
  noun: 'Task Settings',
  display: {
    label: 'Get Task Settings',
    description: 'Gets global task settings.',
  },
  operation: {
    inputFields: [
      {
        key: 'refresh',
        label: 'Refresh',
        type: 'string',
        required: false,
        helpText: 'Optional field to trigger refresh',
      },
    ],
    perform,
    sample: {
      defaultDueDays: 7,
      allowTimeOnClosedTasks: false,
      requireTaskDescription: true,
      defaultPriority: 'Medium',
    },
  },
};

