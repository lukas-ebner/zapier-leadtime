'use strict';

const perform = async (z, bundle) => {
  const params = {
    page: 1,
    pageSize: 100,
  };

  if (bundle.inputData.projectId) {
    params.filters = JSON.stringify([{
      type: 'set',
      fieldName: 'projectId',
      value: { comparison: 'in', value: [bundle.inputData.projectId] },
    }]);
  }

  if (bundle.inputData.mood) {
    const filters = params.filters ? JSON.parse(params.filters) : [];
    filters.push({
      type: 'set',
      fieldName: 'mood',
      value: { comparison: 'in', value: [bundle.inputData.mood] },
    });
    params.filters = JSON.stringify(filters);
  }

  const response = await z.request({
    url: 'https://leadtime.app/api/public/projects/journal',
    params,
  });

  const items = response.data.items || response.data || [];
  return items;
};

module.exports = {
  key: 'project_journal_find',
  noun: 'Project Journal',
  display: {
    label: 'Find Project Journal Entries',
    description: 'Finds journal entries across projects.',
  },
  operation: {
    inputFields: [
      {
        key: 'projectId',
        label: 'Project',
        type: 'string',
        required: false,
        dynamic: 'project_list.id.name',
        helpText: 'Filter by project (optional)',
      },
      {
        key: 'mood',
        label: 'Mood',
        type: 'string',
        required: false,
        choices: ['Great', 'Good', 'Neutral', 'Bad', 'Terrible'],
        helpText: 'Filter by mood (optional)',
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
      createdBy: 'John Doe',
    },
  },
};

