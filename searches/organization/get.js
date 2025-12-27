'use strict';

const api = require('../../lib/api');

/**
 * Gets a single organization by ID from Leadtime
 */
const perform = async (z, bundle) => {
  const response = await api.get(z, `/organizations/${bundle.inputData.organizationId}`);

  // Zapier search expects an array, even for single results
  return [response];
};

module.exports = {
  key: 'organization_get',
  noun: 'Organization',
  
  display: {
    label: 'Get Organization',
    description: 'Gets a single organization by ID from Leadtime.',
  },

  operation: {
    inputFields: [
      {
        key: 'organizationId',
        label: 'Organization',
        type: 'string',
        required: true,
        dynamic: 'organization_list.id.name',
        helpText: 'Select or enter the organization ID',
      },
    ],
    
    perform,

    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      name: 'Acme Corp',
      email: 'info@acme.com',
      phone: '+49123456789',
      website: 'https://acme.com',
      color: '#3c6fb7',
      street: 'Main Street 123',
      zip: '12345',
      city: 'Berlin',
      country: 'DE',
      vatId: 'DE123456789',
    },

    outputFields: [
      { key: 'id', label: 'Organization ID', type: 'string' },
      { key: 'name', label: 'Name', type: 'string' },
      { key: 'email', label: 'Email', type: 'string' },
      { key: 'phone', label: 'Phone', type: 'string' },
      { key: 'website', label: 'Website', type: 'string' },
      { key: 'color', label: 'Color', type: 'string' },
      { key: 'street', label: 'Street', type: 'string' },
      { key: 'zip', label: 'ZIP Code', type: 'string' },
      { key: 'city', label: 'City', type: 'string' },
      { key: 'country', label: 'Country', type: 'string' },
      { key: 'vatId', label: 'VAT ID', type: 'string' },
    ],
  },
};

