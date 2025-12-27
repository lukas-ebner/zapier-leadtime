'use strict';

const perform = async (z, bundle) => {
  const response = await z.request({
    url: `https://leadtime.app/api/public/projects/journal/${bundle.inputData.journalId}`,
  });

  return [response.data];
};

module.exports = {
  key: 'project_journal_get',
  noun: 'Project Journal',
  display: {
    label: 'Get Project Journal Entry',
    description: 'Gets a single project journal entry by ID.',
  },
  operation: {
    inputFields: [
      {
        key: 'journalId',
        label: 'Journal Entry ID',
        type: 'string',
        required: true,
        helpText: 'UUID of the journal entry',
      },
    ],
    perform,
    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      body: 'Project kickoff went great!',
      mood: 'Great',
      projectId: '456',
      projectName: 'Website Redesign',
      createdAt: '2025-01-01T10:00:00Z',
    },
  },
};

