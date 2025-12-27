'use strict';

const perform = async (z, bundle) => {
  const response = await z.request({
    url: `https://leadtime.app/api/public/roles/${bundle.inputData.roleId}`,
  });

  return [response.data];
};

module.exports = {
  key: 'role_get',
  noun: 'Role',
  display: {
    label: 'Get Role',
    description: 'Gets a single role by ID.',
  },
  operation: {
    inputFields: [
      {
        key: 'roleId',
        label: 'Role',
        type: 'string',
        required: true,
        dynamic: 'role_list.id.name',
        helpText: 'Select the role',
      },
    ],
    perform,
    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      name: 'Admin',
      permissions: ['all'],
    },
  },
};

