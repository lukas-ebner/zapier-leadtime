'use strict';

const perform = async (z, bundle) => {
  const response = await z.request({
    url: `https://leadtime.app/api/public/organizations/${bundle.inputData.organizationId}/members`,
  });

  const items = response.data.items || response.data || [];
  return items;
};

module.exports = {
  key: 'organization_member_find',
  noun: 'Organization Member',
  display: {
    label: 'Find Organization Members',
    description: 'Finds all members (portal users) of an organization.',
  },
  operation: {
    inputFields: [
      {
        key: 'organizationId',
        label: 'Organization',
        type: 'string',
        required: true,
        dynamic: 'organization_list.id.name',
        helpText: 'Select the organization',
      },
    ],
    perform,
    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      email: 'member@example.com',
      firstName: 'John',
      lastName: 'Doe',
      status: 'Active',
    },
  },
};

