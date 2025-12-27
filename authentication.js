'use strict';

const test = async (z, bundle) => {
  console.log('DEBUG bundle.authData:', JSON.stringify(bundle.authData));
  
  const response = await z.request({
    url: 'https://leadtime.app/api/public/workspace/details',
  });
  
  return response.data;
};

const connectionLabel = (z, bundle) => {
  return bundle.inputData.name || 'Leadtime Account';
};

const addApiKeyToHeader = (request, z, bundle) => {
  console.log('DEBUG beforeRequest authData:', JSON.stringify(bundle.authData));
  request.headers.Authorization = `Bearer ${bundle.authData.apiKey}`;
  return request;
};

const authenticationConfig = {
  type: 'custom',
  fields: [
    {
      key: 'apiKey',
      label: 'API Key',
      type: 'string',
      required: true,
      helpText: 'Your Leadtime API Key. [Get your API key here](https://leadtime.app/settings/api)',
    },
  ],
  test: test,
  connectionLabel: connectionLabel,
};

module.exports = authenticationConfig;
module.exports.addApiKeyToHeader = addApiKeyToHeader;
