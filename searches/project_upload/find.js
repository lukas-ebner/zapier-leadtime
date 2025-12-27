'use strict';

const perform = async (z, bundle) => {
  const response = await z.request({
    url: `https://leadtime.app/api/public/projects/${bundle.inputData.projectId}/uploads`,
  });

  const items = response.data.items || response.data || [];
  return items;
};

module.exports = {
  key: 'project_upload_find',
  noun: 'Project Upload',
  display: {
    label: 'Find Project Uploads',
    description: 'Finds uploaded files in a project.',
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
      fileName: 'design.pdf',
      fileSize: 1024000,
      mimeType: 'application/pdf',
      url: 'https://...',
    },
  },
};

