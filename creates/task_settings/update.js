'use strict';

const perform = async (z, bundle) => {
  const body = {};

  if (bundle.inputData.defaultDueDays !== undefined) body.defaultDueDays = bundle.inputData.defaultDueDays;
  if (bundle.inputData.allowTimeOnClosedTasks !== undefined) body.allowTimeOnClosedTasks = bundle.inputData.allowTimeOnClosedTasks;
  if (bundle.inputData.requireTaskDescription !== undefined) body.requireTaskDescription = bundle.inputData.requireTaskDescription;
  if (bundle.inputData.defaultPriority) body.defaultPriority = bundle.inputData.defaultPriority;
  if (bundle.inputData.autoAssignCreator !== undefined) body.autoAssignCreator = bundle.inputData.autoAssignCreator;

  const response = await z.request({
    method: 'PATCH',
    url: 'https://leadtime.app/api/public/task-settings',
    body,
  });

  return response.data;
};

module.exports = {
  key: 'task_settings_update',
  noun: 'Task Settings',
  display: {
    label: 'Update Task Settings',
    description: 'Updates global task settings.',
  },
  operation: {
    inputFields: [
      {
        key: 'defaultDueDays',
        label: 'Default Due Days',
        type: 'integer',
        required: false,
        helpText: 'Default days until task is due',
      },
      {
        key: 'allowTimeOnClosedTasks',
        label: 'Allow Time on Closed Tasks',
        type: 'boolean',
        required: false,
        helpText: 'Allow booking time on closed tasks',
      },
      {
        key: 'requireTaskDescription',
        label: 'Require Task Description',
        type: 'boolean',
        required: false,
        helpText: 'Require description when creating tasks',
      },
      {
        key: 'defaultPriority',
        label: 'Default Priority',
        type: 'string',
        required: false,
        choices: ['Low', 'Medium', 'High', 'Urgent'],
        helpText: 'Default priority for new tasks',
      },
      {
        key: 'autoAssignCreator',
        label: 'Auto-Assign Creator',
        type: 'boolean',
        required: false,
        helpText: 'Automatically assign task to creator',
      },
    ],
    perform,
    sample: {
      defaultDueDays: 14,
      defaultPriority: 'Medium',
    },
  },
};

