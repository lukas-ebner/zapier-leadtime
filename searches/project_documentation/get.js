'use strict';

const perform = async (z, bundle) => {
  const response = await z.request({
    url: `https://leadtime.app/api/public/projects/${bundle.inputData.projectId}/documentation/${bundle.inputData.documentationId}`,
  });

  return [response.data];
};

module.exports = {
  key: 'project_documentation_get',
  noun: 'Project Documentation',
  display: {
    label: 'Get Project Documentation Page',
    description: 'Gets a single documentation page by ID.',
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
        key: 'documentationId',
        label: 'Documentation ID',
        type: 'string',
        required: true,
        helpText: 'UUID of the documentation page',
      },
    ],
    perform,
    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      title: 'Getting Started',
      content: '# Getting Started\n\nWelcome to the project...',
      slug: 'getting-started',
    },
  },
};

