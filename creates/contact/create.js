'use strict';

const api = require('../../lib/api');

/**
 * Creates a new contact in Leadtime
 */
const perform = async (z, bundle) => {
  const body = {
    firstName: bundle.inputData.firstName,
    lastName: bundle.inputData.lastName,
  };

  // Add optional fields if provided
  if (bundle.inputData.organizationId) body.organizationId = bundle.inputData.organizationId;
  if (bundle.inputData.email) body.email = bundle.inputData.email;
  if (bundle.inputData.phone) body.phone = bundle.inputData.phone;
  if (bundle.inputData.mobile) body.mobile = bundle.inputData.mobile;
  if (bundle.inputData.position) body.position = bundle.inputData.position;
  if (bundle.inputData.department) body.department = bundle.inputData.department;
  if (bundle.inputData.salutation) body.salutation = bundle.inputData.salutation;
  if (bundle.inputData.notes) body.notes = bundle.inputData.notes;

  const response = await api.post(z, '/contacts', body);
  return response;
};

module.exports = {
  key: 'contact_create',
  noun: 'Contact',
  
  display: {
    label: 'Create Contact',
    description: 'Creates a new contact in Leadtime.',
  },

  operation: {
    inputFields: [
      {
        key: 'firstName',
        label: 'First Name',
        type: 'string',
        required: true,
        helpText: 'Contact first name',
      },
      {
        key: 'lastName',
        label: 'Last Name',
        type: 'string',
        required: true,
        helpText: 'Contact last name',
      },
      {
        key: 'organizationId',
        label: 'Organization',
        type: 'string',
        required: false,
        dynamic: 'organization_list.id.name',
        helpText: 'Organization this contact belongs to',
      },
      {
        key: 'email',
        label: 'Email',
        type: 'string',
        required: false,
        helpText: 'Email address',
      },
      {
        key: 'phone',
        label: 'Phone',
        type: 'string',
        required: false,
        helpText: 'Phone number',
      },
      {
        key: 'mobile',
        label: 'Mobile',
        type: 'string',
        required: false,
        helpText: 'Mobile phone number',
      },
      {
        key: 'position',
        label: 'Position',
        type: 'string',
        required: false,
        helpText: 'Job title/position',
      },
      {
        key: 'department',
        label: 'Department',
        type: 'string',
        required: false,
        helpText: 'Department within organization',
      },
      {
        key: 'salutation',
        label: 'Salutation',
        type: 'string',
        required: false,
        choices: ['Mr', 'Ms', 'Mrs', 'Dr', 'Prof'],
        helpText: 'Salutation/title',
      },
      {
        key: 'notes',
        label: 'Notes',
        type: 'text',
        required: false,
        helpText: 'Internal notes about this contact',
      },
    ],
    
    perform,

    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      firstName: 'Jane',
      lastName: 'Doe',
      email: 'jane@example.com',
    },

    outputFields: [
      { key: 'id', label: 'Contact ID' },
      { key: 'firstName', label: 'First Name' },
      { key: 'lastName', label: 'Last Name' },
      { key: 'email', label: 'Email' },
    ],
  },
};

