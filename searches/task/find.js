'use strict';

const api = require('../../lib/api');

/**
 * Finds tasks in a Leadtime project using the bigPicture endpoint
 */
const perform = async (z, bundle) => {
  const response = await api.get(z, '/tasks/bigPicture', {
    projectId: bundle.inputData.projectId,
  });

  // bigPicture returns { groups: [{ items: [...tasks] }], stats: {...} }
  // Flatten all tasks from all groups
  const groups = response.groups || [];
  let allTasks = [];

  for (const group of groups) {
    const items = group.items || [];
    allTasks.push(...items);
  }

  // Zapier expects an array of results
  return allTasks;
};

module.exports = {
  key: 'task_find',
  noun: 'Task',
  
  display: {
    label: 'Find Tasks',
    description: 'Finds tasks in a Leadtime project.',
  },

  operation: {
    inputFields: [
      {
        key: 'projectId',
        label: 'Project',
        type: 'string',
        required: true,
        dynamic: 'project_list.id.name',
        helpText: 'The project to get tasks from',
      },
    ],
    
    perform,

    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      title: 'Sample Task',
      shortNumber: 42,
      priority: 'Normal',
      status: {
        id: '456e4567-e89b-12d3-a456-426614174000',
        name: 'Open',
      },
      type: {
        id: '789e4567-e89b-12d3-a456-426614174000',
        name: 'Feature',
      },
    },

    outputFields: [
      { key: 'id', label: 'Task ID', type: 'string' },
      { key: 'title', label: 'Title', type: 'string' },
      { key: 'shortNumber', label: 'Short Number', type: 'integer' },
      { key: 'priority', label: 'Priority', type: 'string' },
      { key: 'description', label: 'Description', type: 'string' },
      { key: 'summary', label: 'Summary', type: 'string' },
      { key: 'estimatedTime', label: 'Estimated Time (Minutes)', type: 'integer' },
      { key: 'guestAccess', label: 'Guest Access', type: 'boolean' },
      { key: 'status__id', label: 'Status ID', type: 'string' },
      { key: 'status__name', label: 'Status Name', type: 'string' },
      { key: 'type__id', label: 'Type ID', type: 'string' },
      { key: 'type__name', label: 'Type Name', type: 'string' },
    ],
  },
};

