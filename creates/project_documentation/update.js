'use strict';

const perform = async (z, bundle) => {
  const body = {};

  if (bundle.inputData.title) body.title = bundle.inputData.title;
  if (bundle.inputData.content) body.content = bundle.inputData.content;
  if (bundle.inputData.parentId) body.parentId = bundle.inputData.parentId;
  if (bundle.inputData.order !== undefined) body.order = bundle.inputData.order;
  if (bundle.inputData.slug) body.slug = bundle.inputData.slug;

  const response = await z.request({
    method: 'PATCH',
    url: `https://leadtime.app/api/public/projects/${bundle.inputData.projectId}/documentation/${bundle.inputData.documentationId}`,
    body,
  });

  return response.data;
};

module.exports = {
  key: 'project_documentation_update',
  noun: 'Project Documentation',
  display: {
    label: 'Update Project Documentation Page',
    description: 'Updates an existing documentation page.',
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
        helpText: 'UUID of the page to update',
      },
      {
        key: 'title',
        label: 'Title',
        type: 'string',
        required: false,
      },
      {
        key: 'content',
        label: 'Content',
        type: 'text',
        required: false,
      },
      {
        key: 'parentId',
        label: 'Parent Page ID',
        type: 'string',
        required: false,
      },
      {
        key: 'order',
        label: 'Order',
        type: 'integer',
        required: false,
      },
      {
        key: 'slug',
        label: 'Slug',
        type: 'string',
        required: false,
      },
    ],
    perform,
    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      title: 'Updated Page',
    },
  },
};

