'use strict';

const perform = async (z, bundle) => {
  const body = {
    body: bundle.inputData.body,
  };

  if (bundle.inputData.mood) body.mood = bundle.inputData.mood;

  const response = await z.request({
    method: 'POST',
    url: `https://leadtime.app/api/public/projects/${bundle.inputData.projectId}/journal`,
    body,
  });

  return response.data;
};

module.exports = {
  key: 'project_journal_create',
  noun: 'Project Journal',
  display: {
    label: 'Create Project Journal Entry',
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
        helpText: 'Journal entry content',
      },
      {
        key: 'mood',
        label: 'Mood',
        type: 'string',
        required: false,
        choices: ['Great', 'Good', 'Neutral', 'Bad', 'Terrible'],
        helpText: 'Overall mood/sentiment for this entry',
      },
    ],
    perform,
    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      body: 'New journal entry',
      mood: 'Good',
    },
  },
};

