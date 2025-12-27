'use strict';

const api = require('../../lib/api');

/**
 * Finds contacts in Leadtime with optional filters
 */
const perform = async (z, bundle) => {
  const params = {
    page: 1,
    pageSize: 100,
  };

  if (bundle.inputData.organizationId) {
    params.organizationId = bundle.inputData.organizationId;
  }

  const response = await api.get(z, '/contacts', params);

  // API returns { items: [...], total, page, pageSize }
  const items = response.items || response || [];
  return items;
};

module.exports = {
  key: 'contact_find',
  noun: 'Contact',
  
  display: {
    label: 'Find Contacts',
    description: 'Finds contacts in Leadtime.',
  },

  operation: {
    inputFields: [
      {
        key: 'organizationId',
        label: 'Organization',
        type: 'string',
        required: false,
        dynamic: 'organization_list.id.name',
        helpText: 'Filter by organization',
      },
    ],
    
    perform,

    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      firstName: 'Jane',
      lastName: 'Doe',
      email: 'jane@example.com',
      phone: '+49123456789',
    },

    outputFields: [
      { key: 'id', label: 'Contact ID', type: 'string' },
      { key: 'firstName', label: 'First Name', type: 'string' },
      { key: 'lastName', label: 'Last Name', type: 'string' },
      { key: 'email', label: 'Email', type: 'string' },
      { key: 'phone', label: 'Phone', type: 'string' },
      { key: 'position', label: 'Position', type: 'string' },
    ],
  },
};

