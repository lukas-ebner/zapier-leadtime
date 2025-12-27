'use strict';

const perform = async (z, bundle) => {
  const response = await z.request({
    method: 'DELETE',
    url: `https://leadtime.app/api/public/projects/${bundle.inputData.projectId}/uploads/${bundle.inputData.uploadId}`,
  });

  return response.data || { id: bundle.inputData.uploadId, deleted: true };
};

module.exports = {
  key: 'project_upload_delete',
  noun: 'Project Upload',
  display: {
    label: 'Delete Project Upload',
    description: 'Deletes an uploaded file from a project.',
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
        key: 'uploadId',
        label: 'Upload ID',
        type: 'string',
        required: true,
        helpText: 'UUID of the upload to delete',
      },
    ],
    perform,
    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      deleted: true,
    },
  },
};

