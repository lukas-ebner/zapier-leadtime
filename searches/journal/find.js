'use strict';

const api = require('../../lib/api');

/**
 * Finds all journal entries for a project
 */
const perform = async (z, bundle) => {
  const response = await api.get(z, `/projects/${bundle.inputData.projectId}/journals`);

  const items = response.items || response || [];
  return items;
};

module.exports = {
  key: 'journal_find',
  noun: 'Journal',
  
  display: {
    label: 'Find Project Journals',
    description: 'Finds all journal entries for a project.',
  },

  operation: {
    inputFields: [
      {
        key: 'projectId',
        label: 'Project',
        type: 'string',
        required: true,
        dynamic: 'project_list.id.name',
        helpText: 'Select the project',
      },
    ],
    
    perform,

    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      body: 'Project status update: All tasks on track',
      mood: 'Good',
      createdAt: '2025-01-15T10:30:00Z',
      reminder: '2025-01-22T10:00:00Z',
    },

    outputFields: [
      { key: 'id', label: 'Journal ID', type: 'string' },
      { key: 'body', label: 'Content', type: 'string' },
      { key: 'mood', label: 'Mood', type: 'string' },
      { key: 'createdAt', label: 'Created At', type: 'datetime' },
      { key: 'reminder', label: 'Reminder', type: 'datetime' },
    ],
  },
};

