'use strict';

const api = require('../../lib/api');

/**
 * Updates an existing journal entry
 */
const perform = async (z, bundle) => {
  const body = {};

  if (bundle.inputData.body) body.body = bundle.inputData.body;
  if (bundle.inputData.mood) body.mood = bundle.inputData.mood;
  if (bundle.inputData.reminder) body.reminder = bundle.inputData.reminder;

  const response = await api.patch(
    z,
    `/projects/${bundle.inputData.projectId}/journals/${bundle.inputData.journalId}`,
    body
  );
  return response;
};

module.exports = {
  key: 'journal_update',
  noun: 'Journal',
  
  display: {
    label: 'Update Project Journal',
    description: 'Updates an existing journal entry.',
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
        key: 'journalId',
        label: 'Journal ID',
        type: 'string',
        required: true,
        helpText: 'UUID of the journal entry to update',
      },
      {
        key: 'body',
        label: 'Content',
        type: 'text',
        required: false,
        helpText: 'Updated content',
      },
      {
        key: 'mood',
        label: 'Mood',
        type: 'string',
        required: false,
        choices: ['Great', 'Good', 'Neutral', 'Bad', 'Terrible'],
        helpText: 'Updated mood',
      },
      {
        key: 'reminder',
        label: 'Reminder Date',
        type: 'datetime',
        required: false,
        helpText: 'Updated reminder date',
      },
    ],
    
    perform,

    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      body: 'Updated journal entry',
      mood: 'Great',
    },

    outputFields: [
      { key: 'id', label: 'Journal ID' },
      { key: 'body', label: 'Content' },
      { key: 'mood', label: 'Mood' },
    ],
  },
};

