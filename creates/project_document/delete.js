'use strict';

const perform = async (z, bundle) => {
  const response = await z.request({
    method: 'DELETE',
    url: `https://leadtime.app/api/public/projects/${bundle.inputData.projectId}/documents/${bundle.inputData.documentId}`,
  });

  return response.data || { id: bundle.inputData.documentId, deleted: true };
};

module.exports = {
  key: 'project_document_delete',
  noun: 'Project Document',
  display: {
    label: 'Delete Project Document',
    description: 'Deletes a document from a project.',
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
        key: 'documentId',
        label: 'Document ID',
        type: 'string',
        required: true,
        helpText: 'UUID of the document to delete',
      },
    ],
    perform,
    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      deleted: true,
    },
  },
};

