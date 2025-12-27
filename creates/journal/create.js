'use strict';

const api = require('../../lib/api');

/**
 * Creates a new journal entry for a project
 */
const perform = async (z, bundle) => {
  const body = {
    body: bundle.inputData.body,
  };

  if (bundle.inputData.mood) body.mood = bundle.inputData.mood;
  if (bundle.inputData.reminder) body.reminder = bundle.inputData.reminder;

  const response = await api.post(z, `/projects/${bundle.inputData.projectId}/journals`, body);
  return response;
};

module.exports = {
  key: 'journal_create',
  noun: 'Journal',
  
  display: {
    label: 'Create Project Journal',
    description: 'Creates a new journal entry for a project.',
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
      {
        key: 'body',
        label: 'Content',
        type: 'text',
        required: true,
        helpText: 'Journal entry content (supports HTML/Markdown)',
      },
      {
        key: 'mood',
        label: 'Mood',
        type: 'string',
        required: false,
        choices: ['Great', 'Good', 'Neutral', 'Bad', 'Terrible'],
        helpText: 'Project mood/status indicator',
      },
      {
        key: 'reminder',
        label: 'Reminder Date',
        type: 'datetime',
        required: false,
        helpText: 'Set a reminder for follow-up',
      },
    ],
    
    perform,

    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      body: 'New journal entry created',
      mood: 'Good',
      createdAt: '2025-01-15T10:30:00Z',
    },

    outputFields: [
      { key: 'id', label: 'Journal ID' },
      { key: 'body', label: 'Content' },
      { key: 'mood', label: 'Mood' },
      { key: 'createdAt', label: 'Created At' },
    ],
  },
};

