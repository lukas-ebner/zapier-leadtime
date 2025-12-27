'use strict';

const perform = async (z, bundle) => {
  const response = await z.request({
    url: 'https://leadtime.app/api/public/roles',
  });

  const items = response.data.items || response.data || [];
  return items;
};

module.exports = {
  key: 'role_find',
  noun: 'Role',
  display: {
    label: 'Find Roles',
    description: 'Finds all user roles in Leadtime.',
  },
  operation: {
    inputFields: [
      {
        key: 'limit',
        label: 'Limit',
        type: 'integer',
        required: false,
        helpText: 'Maximum number of roles to return',
      },
    ],
    perform,
    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      name: 'Admin',
      permissions: [],
    },
  },
};

