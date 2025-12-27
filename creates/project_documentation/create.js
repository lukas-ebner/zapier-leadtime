'use strict';

const perform = async (z, bundle) => {
  const body = {
    title: bundle.inputData.title,
  };

  if (bundle.inputData.content) body.content = bundle.inputData.content;
  if (bundle.inputData.parentId) body.parentId = bundle.inputData.parentId;
  if (bundle.inputData.order !== undefined) body.order = bundle.inputData.order;
  if (bundle.inputData.slug) body.slug = bundle.inputData.slug;

  const response = await z.request({
    method: 'POST',
    url: `https://leadtime.app/api/public/projects/${bundle.inputData.projectId}/documentation`,
    body,
  });

  return response.data;
};

module.exports = {
  key: 'project_documentation_create',
  noun: 'Project Documentation',
  display: {
    label: 'Create Project Documentation Page',
    description: 'Creates a new documentation page in a project.',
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
        helpText: 'Page title',
      },
      {
        key: 'content',
        label: 'Content',
        type: 'text',
        required: false,
        helpText: 'Page content (Markdown supported)',
      },
      {
        key: 'parentId',
        label: 'Parent Page ID',
        type: 'string',
        required: false,
        helpText: 'UUID of parent page (for nested pages)',
      },
      {
        key: 'order',
        label: 'Order',
        type: 'integer',
        required: false,
        helpText: 'Sort order (1, 2, 3...)',
      },
      {
        key: 'slug',
        label: 'Slug',
        type: 'string',
        required: false,
        helpText: 'URL slug (auto-generated from title if not provided)',
      },
    ],
    perform,
    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      title: 'New Page',
      slug: 'new-page',
    },
  },
};

