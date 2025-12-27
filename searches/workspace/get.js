'use strict';

const perform = async (z, bundle) => {
  const response = await z.request({
    url: 'https://leadtime.app/api/public/workspace',
  });

  return [response.data];
};

module.exports = {
  key: 'workspace_get',
  noun: 'Workspace',
  display: {
    label: 'Get Workspace',
    description: 'Gets current workspace/account settings.',
  },
  operation: {
    inputFields: [
      {
        key: 'dummy',
        label: 'Refresh',
        type: 'string',
        required: false,
        helpText: 'Optional field to trigger refresh',
      },
    ],
    perform,
    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      name: 'My Company',
      currency: 'EUR',
      timezone: 'Europe/Berlin',
      locale: 'de-DE',
    },
  },
};

