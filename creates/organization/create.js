'use strict';

const api = require('../../lib/api');

/**
 * Creates a new organization in Leadtime
 */
const perform = async (z, bundle) => {
  const body = {
    name: bundle.inputData.name,
  };

  // Add optional fields if provided
  if (bundle.inputData.email) body.email = bundle.inputData.email;
  if (bundle.inputData.phone) body.phone = bundle.inputData.phone;
  if (bundle.inputData.website) body.website = bundle.inputData.website;
  if (bundle.inputData.color) body.color = bundle.inputData.color;
  if (bundle.inputData.street) body.street = bundle.inputData.street;
  if (bundle.inputData.zip) body.zip = bundle.inputData.zip;
  if (bundle.inputData.city) body.city = bundle.inputData.city;
  if (bundle.inputData.country) body.country = bundle.inputData.country;
  if (bundle.inputData.vatId) body.vatId = bundle.inputData.vatId;
  if (bundle.inputData.notes) body.notes = bundle.inputData.notes;

  const response = await api.post(z, '/organizations', body);
  return response;
};

module.exports = {
  key: 'organization_create',
  noun: 'Organization',
  
  display: {
    label: 'Create Organization',
    description: 'Creates a new organization (customer/company) in Leadtime.',
  },

  operation: {
    inputFields: [
      {
        key: 'name',
        label: 'Name',
        type: 'string',
        required: true,
        helpText: 'Organization/company name',
      },
      {
        key: 'email',
        label: 'Email',
        type: 'string',
        required: false,
        helpText: 'Primary email address',
      },
      {
        key: 'phone',
        label: 'Phone',
        type: 'string',
        required: false,
        helpText: 'Phone number',
      },
      {
        key: 'website',
        label: 'Website',
        type: 'string',
        required: false,
        helpText: 'Website URL',
      },
      {
        key: 'color',
        label: 'Color',
        type: 'string',
        required: false,
        helpText: 'Hex color code (e.g., #3c6fb7)',
      },
      {
        key: 'street',
        label: 'Street',
        type: 'string',
        required: false,
        helpText: 'Street address',
      },
      {
        key: 'zip',
        label: 'ZIP Code',
        type: 'string',
        required: false,
        helpText: 'Postal/ZIP code',
      },
      {
        key: 'city',
        label: 'City',
        type: 'string',
        required: false,
        helpText: 'City name',
      },
      {
        key: 'country',
        label: 'Country',
        type: 'string',
        required: false,
        helpText: 'ISO country code (e.g., DE, US)',
      },
      {
        key: 'vatId',
        label: 'VAT ID',
        type: 'string',
        required: false,
        helpText: 'VAT identification number',
      },
      {
        key: 'notes',
        label: 'Notes',
        type: 'text',
        required: false,
        helpText: 'Internal notes about this organization',
      },
    ],
    
    perform,

    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      name: 'New Organization',
      email: 'contact@example.com',
    },

    outputFields: [
      { key: 'id', label: 'Organization ID' },
      { key: 'name', label: 'Name' },
      { key: 'email', label: 'Email' },
      { key: 'phone', label: 'Phone' },
      { key: 'website', label: 'Website' },
    ],
  },
};

