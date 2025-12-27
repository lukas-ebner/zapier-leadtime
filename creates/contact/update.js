'use strict';

const api = require('../../lib/api');

/**
 * Updates an existing contact in Leadtime
 */
const perform = async (z, bundle) => {
  const body = {};

  // Only add fields that are provided
  if (bundle.inputData.firstName) body.firstName = bundle.inputData.firstName;
  if (bundle.inputData.lastName) body.lastName = bundle.inputData.lastName;
  if (bundle.inputData.organizationId) body.organizationId = bundle.inputData.organizationId;
  if (bundle.inputData.email) body.email = bundle.inputData.email;
  if (bundle.inputData.phone) body.phone = bundle.inputData.phone;
  if (bundle.inputData.mobile) body.mobile = bundle.inputData.mobile;
  if (bundle.inputData.position) body.position = bundle.inputData.position;
  if (bundle.inputData.department) body.department = bundle.inputData.department;
  if (bundle.inputData.salutation) body.salutation = bundle.inputData.salutation;
  if (bundle.inputData.notes) body.notes = bundle.inputData.notes;

  const response = await api.patch(z, `/contacts/${bundle.inputData.contactId}`, body);
  return response;
};

module.exports = {
  key: 'contact_update',
  noun: 'Contact',
  
  display: {
    label: 'Update Contact',
    description: 'Updates an existing contact in Leadtime.',
  },

  operation: {
    inputFields: [
      {
        key: 'contactId',
        label: 'Contact ID',
        type: 'string',
        required: true,
        helpText: 'UUID of the contact to update',
      },
      {
        key: 'firstName',
        label: 'First Name',
        type: 'string',
        required: false,
        helpText: 'New first name',
      },
      {
        key: 'lastName',
        label: 'Last Name',
        type: 'string',
        required: false,
        helpText: 'New last name',
      },
      {
        key: 'organizationId',
        label: 'Organization',
        type: 'string',
        required: false,
        dynamic: 'organization_list.id.name',
        helpText: 'New organization',
      },
      {
        key: 'email',
        label: 'Email',
        type: 'string',
        required: false,
        helpText: 'New email address',
      },
      {
        key: 'phone',
        label: 'Phone',
        type: 'string',
        required: false,
        helpText: 'New phone number',
      },
      {
        key: 'mobile',
        label: 'Mobile',
        type: 'string',
        required: false,
        helpText: 'New mobile number',
      },
      {
        key: 'position',
        label: 'Position',
        type: 'string',
        required: false,
        helpText: 'New position',
      },
      {
        key: 'department',
        label: 'Department',
        type: 'string',
        required: false,
        helpText: 'New department',
      },
      {
        key: 'salutation',
        label: 'Salutation',
        type: 'string',
        required: false,
        choices: ['Mr', 'Ms', 'Mrs', 'Dr', 'Prof'],
        helpText: 'New salutation',
      },
      {
        key: 'notes',
        label: 'Notes',
        type: 'text',
        required: false,
        helpText: 'New notes',
      },
    ],
    
    perform,

    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      firstName: 'Jane',
      lastName: 'Smith',
      email: 'jane.smith@example.com',
    },

    outputFields: [
      { key: 'id', label: 'Contact ID' },
      { key: 'firstName', label: 'First Name' },
      { key: 'lastName', label: 'Last Name' },
      { key: 'email', label: 'Email' },
    ],
  },
};

