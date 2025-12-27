'use strict';

const api = require('../../lib/api');

/**
 * Deletes a contact from Leadtime
 */
const perform = async (z, bundle) => {
  const response = await api.delete(z, `/contacts/${bundle.inputData.contactId}`);
  
  // Return the response or a confirmation object
  return response || { id: bundle.inputData.contactId, deleted: true };
};

module.exports = {
  key: 'contact_delete',
  noun: 'Contact',
  
  display: {
    label: 'Delete Contact',
    description: 'Deletes a contact from Leadtime.',
  },

  operation: {
    inputFields: [
      {
        key: 'contactId',
        label: 'Contact ID',
        type: 'string',
        required: true,
        helpText: 'UUID of the contact to delete',
      },
    ],
    
    perform,

    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      deleted: true,
    },

    outputFields: [
      { key: 'id', label: 'Contact ID' },
      { key: 'deleted', label: 'Deleted', type: 'boolean' },
    ],
  },
};

