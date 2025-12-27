'use strict';

const perform = async (z, bundle) => {
  const response = await z.request({
    method: 'DELETE',
    url: `https://leadtime.app/api/public/projects/${bundle.inputData.projectId}/documentation/${bundle.inputData.documentationId}`,
  });

  return response.data || { id: bundle.inputData.documentationId, deleted: true };
};

module.exports = {
  key: 'project_documentation_delete',
  noun: 'Project Documentation',
  display: {
    label: 'Delete Project Documentation Page',
    description: 'Deletes a documentation page from a project.',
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
        helpText: 'UUID of the page to delete',
      },
    ],
    perform,
    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      deleted: true,
    },
  },
};

