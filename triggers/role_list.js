'use strict';

const perform = async (z, bundle) => {
  const response = await z.request({
    url: 'https://leadtime.app/api/public/roles',
  });

  const items = response.data.items || response.data || [];
  return items.map(role => ({
    id: role.id,
    name: role.name,
  }));
};

module.exports = {
  key: 'role_list',
  noun: 'Role',
  display: {
    label: 'List Roles',
    description: 'Lists all roles (for dropdowns).',
    hidden: true,
  },
  operation: {
    perform,
    sample: { id: '123', name: 'Admin' },
  },
};

