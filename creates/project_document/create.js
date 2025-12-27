'use strict';

const perform = async (z, bundle) => {
  const body = {
    title: bundle.inputData.title,
  };

  if (bundle.inputData.content) body.content = bundle.inputData.content;
  if (bundle.inputData.parentId) body.parentId = bundle.inputData.parentId;

  const response = await z.request({
    method: 'POST',
    url: `https://leadtime.app/api/public/projects/${bundle.inputData.projectId}/documents`,
    body,
  });

  return response.data;
};

module.exports = {
  key: 'project_document_create',
  noun: 'Project Document',
  display: {
    label: 'Create Project Document',
    description: 'Creates a new document in a project.',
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
        key: 'title',
        label: 'Title',
        type: 'string',
        required: true,
        helpText: 'Document title',
      },
      {
        key: 'content',
        label: 'Content',
        type: 'text',
        required: false,
        helpText: 'Document content (Markdown supported)',
      },
      {
        key: 'parentId',
        label: 'Parent Document ID',
        type: 'string',
        required: false,
        helpText: 'UUID of parent document (for nested documents)',
      },
    ],
    perform,
    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      title: 'New Document',
    },
  },
};

