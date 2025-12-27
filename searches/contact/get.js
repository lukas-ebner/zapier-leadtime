'use strict';

const api = require('../../lib/api');

/**
 * Gets a single contact by ID from Leadtime
 */
const perform = async (z, bundle) => {
  const response = await api.get(z, `/contacts/${bundle.inputData.contactId}`);

  // Zapier search expects an array, even for single results
  return [response];
};

module.exports = {
  key: 'contact_get',
  noun: 'Contact',
  
  display: {
    label: 'Get Contact',
    description: 'Gets a single contact by ID from Leadtime.',
  },

  operation: {
    inputFields: [
      {
        key: 'contactId',
        label: 'Contact ID',
        type: 'string',
        required: true,
        helpText: 'UUID of the contact',
      },
    ],
    
    perform,

    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      firstName: 'Jane',
      lastName: 'Doe',
      email: 'jane@example.com',
      phone: '+49123456789',
      mobile: '+49987654321',
      position: 'CEO',
    },

    outputFields: [
      { key: 'id', label: 'Contact ID', type: 'string' },
      { key: 'firstName', label: 'First Name', type: 'string' },
      { key: 'lastName', label: 'Last Name', type: 'string' },
      { key: 'email', label: 'Email', type: 'string' },
      { key: 'phone', label: 'Phone', type: 'string' },
      { key: 'mobile', label: 'Mobile', type: 'string' },
      { key: 'position', label: 'Position', type: 'string' },
      { key: 'department', label: 'Department', type: 'string' },
    ],
  },
};

