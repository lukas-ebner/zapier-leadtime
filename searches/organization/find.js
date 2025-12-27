'use strict';

const api = require('../../lib/api');

/**
 * Finds organizations in Leadtime
 */
const perform = async (z, bundle) => {
  const response = await api.get(z, '/organizations', {
    page: 1,
    pageSize: bundle.inputData.limit || 100,
  });

  // API returns { items: [...], total, page, pageSize }
  const items = response.items || response || [];
  
  return items.map(org => ({
    id: org.id,
    name: org.name,
    email: org.email,
    phone: org.phone,
    website: org.website,
    color: org.color,
    street: org.street,
    zip: org.zip,
    city: org.city,
    country: org.country,
    vatId: org.vatId,
  }));
};

module.exports = {
  key: 'organization_find',
  noun: 'Organization',
  
  display: {
    label: 'Find Organizations',
    description: 'Finds organizations (customers/companies) in Leadtime.',
  },

  operation: {
    inputFields: [
      {
        key: 'limit',
        label: 'Limit',
        type: 'integer',
        required: false,
        default: '100',
        helpText: 'Maximum number of organizations to return (max 100)',
      },
    ],
    
    perform,

    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      name: 'Acme Corp',
      email: 'info@acme.com',
      phone: '+49123456789',
      website: 'https://acme.com',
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

