'use strict';

const api = require('../../lib/api');

/**
 * Deletes an organization from Leadtime
 */
const perform = async (z, bundle) => {
  const response = await api.delete(z, `/organizations/${bundle.inputData.organizationId}`);
  
  // Return the response or a confirmation object
  return response || { id: bundle.inputData.organizationId, deleted: true };
};

module.exports = {
  key: 'organization_delete',
  noun: 'Organization',
  
  display: {
    label: 'Delete Organization',
    description: 'Deletes an organization from Leadtime.',
  },

  operation: {
    inputFields: [
      {
        key: 'organizationId',
        label: 'Organization',
        type: 'string',
        required: true,
        dynamic: 'organization_list.id.name',
        helpText: 'Select the organization to delete',
      },
    ],
    
    perform,

    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      deleted: true,
    },

    outputFields: [
      { key: 'id', label: 'Organization ID' },
      { key: 'deleted', label: 'Deleted', type: 'boolean' },
    ],
  },
};

