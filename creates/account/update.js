'use strict';

const perform = async (z, bundle) => {
  const body = {};

  if (bundle.inputData.firstName) body.firstName = bundle.inputData.firstName;
  if (bundle.inputData.lastName) body.lastName = bundle.inputData.lastName;
  if (bundle.inputData.email) body.email = bundle.inputData.email;
  if (bundle.inputData.phone) body.phone = bundle.inputData.phone;
  if (bundle.inputData.language) body.language = bundle.inputData.language;
  if (bundle.inputData.timezone) body.timezone = bundle.inputData.timezone;

  const response = await z.request({
    method: 'PATCH',
    url: 'https://leadtime.app/api/public/account',
    body,
  });

  return response.data;
};

module.exports = {
  key: 'account_update',
  noun: 'Account',
  display: {
    label: 'Update Account',
    description: 'Updates the current user account.',
  },
  operation: {
    inputFields: [
      {
        key: 'firstName',
        label: 'First Name',
        type: 'string',
        required: false,
      },
      {
        key: 'lastName',
        label: 'Last Name',
        type: 'string',
        required: false,
      },
      {
        key: 'email',
        label: 'Email',
        type: 'string',
        required: false,
      },
      {
        key: 'phone',
        label: 'Phone',
        type: 'string',
        required: false,
      },
      {
        key: 'language',
        label: 'Language',
        type: 'string',
        required: false,
        choices: ['de', 'en'],
        helpText: 'Preferred language',
      },
      {
        key: 'timezone',
        label: 'Timezone',
        type: 'string',
        required: false,
        helpText: 'Timezone (e.g., Europe/Berlin)',
      },
    ],
    perform,
    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      firstName: 'John',
      lastName: 'Doe',
    },
  },
};

