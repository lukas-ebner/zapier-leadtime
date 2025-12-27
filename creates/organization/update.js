'use strict';

const api = require('../../lib/api');

/**
 * Updates an existing organization in Leadtime
 */
const perform = async (z, bundle) => {
  const body = {};

  // Only add fields that are provided
  if (bundle.inputData.name) body.name = bundle.inputData.name;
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

  const response = await api.patch(z, `/organizations/${bundle.inputData.organizationId}`, body);
  return response;
};

module.exports = {
  key: 'organization_update',
  noun: 'Organization',
  
  display: {
    label: 'Update Organization',
    description: 'Updates an existing organization in Leadtime.',
  },

  operation: {
    inputFields: [
      {
        key: 'organizationId',
        label: 'Organization',
        type: 'string',
        required: true,
        dynamic: 'organization_list.id.name',
        helpText: 'Select the organization to update',
      },
      {
        key: 'name',
        label: 'Name',
        type: 'string',
        required: false,
        helpText: 'New organization name',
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
        key: 'website',
        label: 'Website',
        type: 'string',
        required: false,
        helpText: 'New website URL',
      },
      {
        key: 'color',
        label: 'Color',
        type: 'string',
        required: false,
        helpText: 'New hex color code',
      },
      {
        key: 'street',
        label: 'Street',
        type: 'string',
        required: false,
        helpText: 'New street address',
      },
      {
        key: 'zip',
        label: 'ZIP Code',
        type: 'string',
        required: false,
        helpText: 'New postal/ZIP code',
      },
      {
        key: 'city',
        label: 'City',
        type: 'string',
        required: false,
        helpText: 'New city name',
      },
      {
        key: 'country',
        label: 'Country',
        type: 'string',
        required: false,
        helpText: 'New ISO country code',
      },
      {
        key: 'vatId',
        label: 'VAT ID',
        type: 'string',
        required: false,
        helpText: 'New VAT identification number',
      },
      {
        key: 'notes',
        label: 'Notes',
        type: 'text',
        required: false,
        helpText: 'New internal notes',
      },
    ],
    
    perform,

    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      name: 'Updated Organization',
      email: 'updated@example.com',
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

