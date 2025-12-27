'use strict';

const api = require('../../lib/api');

/**
 * Gets a single task by ID from Leadtime
 */
const perform = async (z, bundle) => {
  const response = await api.get(z, `/tasks/${bundle.inputData.taskId}`);

  // Zapier search expects an array, even for single results
  return [response];
};

module.exports = {
  key: 'task_get',
  noun: 'Task',
  
  display: {
    label: 'Get Task',
    description: 'Gets a single task by ID from Leadtime.',
  },

  operation: {
    inputFields: [
      {
        key: 'taskId',
        label: 'Task ID',
        type: 'string',
        required: true,
        helpText: 'UUID or short number of the task (e.g., "123" or "#123")',
      },
    ],
    
    perform,

    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      title: 'Sample Task',
      shortNumber: 42,
      priority: 'Normal',
      description: 'Task description here',
      summary: 'Brief summary',
      estimatedTime: 60,
      guestAccess: false,
      deadline: '2024-12-31T23:59:59Z',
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
      { key: 'deadline', label: 'Deadline', type: 'datetime' },
      { key: 'status__id', label: 'Status ID', type: 'string' },
      { key: 'status__name', label: 'Status Name', type: 'string' },
      { key: 'type__id', label: 'Type ID', type: 'string' },
      { key: 'type__name', label: 'Type Name', type: 'string' },
    ],
  },
};

