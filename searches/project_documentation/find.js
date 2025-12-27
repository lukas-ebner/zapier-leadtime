'use strict';

const perform = async (z, bundle) => {
  const response = await z.request({
    url: `https://leadtime.app/api/public/projects/${bundle.inputData.projectId}/documentation`,
  });

  const items = response.data.items || response.data || [];
  return items;
};

module.exports = {
  key: 'project_documentation_find',
  noun: 'Project Documentation',
  display: {
    label: 'Find Project Documentation',
    description: 'Finds all documentation pages in a project.',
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
      title: 'Getting Started',
      slug: 'getting-started',
      order: 1,
      hasChildren: true,
    },
  },
};

