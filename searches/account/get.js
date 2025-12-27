'use strict';

const perform = async (z, bundle) => {
  const response = await z.request({
    url: 'https://leadtime.app/api/public/account',
  });

  return [response.data];
};

module.exports = {
  key: 'account_get',
  noun: 'Account',
  display: {
    label: 'Get Current Account',
    description: 'Gets the current user account information.',
  },
  operation: {
    inputFields: [
      {
        key: 'refresh',
        label: 'Refresh',
        type: 'string',
        required: false,
        helpText: 'Optional field to trigger refresh',
      },
    ],
    perform,
    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      email: 'user@example.com',
      firstName: 'John',
      lastName: 'Doe',
      role: 'Admin',
    },
  },
};

