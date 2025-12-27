'use strict';

const perform = async (z, bundle) => {
  const response = await z.request({
    url: `https://leadtime.app/api/public/projects/${bundle.inputData.projectId}/documents`,
  });

  const items = response.data.items || response.data || [];
  return items;
};

module.exports = {
  key: 'project_document_find',
  noun: 'Project Document',
  display: {
    label: 'Find Project Documents',
    description: 'Finds documents in a project.',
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
      title: 'Project Brief',
      content: 'Document content...',
      createdAt: '2025-01-01T10:00:00Z',
    },
  },
};

