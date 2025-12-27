'use strict';

const api = require('../../lib/api');

/**
 * Deletes a journal entry from a project
 */
const perform = async (z, bundle) => {
  const response = await api.delete(
    z,
    `/projects/${bundle.inputData.projectId}/journals/${bundle.inputData.journalId}`
  );
  
  return response || { id: bundle.inputData.journalId, deleted: true };
};

module.exports = {
  key: 'journal_delete',
  noun: 'Journal',
  
  display: {
    label: 'Delete Project Journal',
    description: 'Deletes a journal entry from a project.',
  },

  operation: {
    inputFields: [
      {
        key: 'projectId',
        label: 'Project',
        type: 'string',
        required: true,
        dynamic: 'project_list.id.name',
        helpText: 'Select the project',
      },
      {
        key: 'journalId',
        label: 'Journal ID',
        type: 'string',
        required: true,
        helpText: 'UUID of the journal entry to delete',
      },
    ],
    
    perform,

    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      deleted: true,
    },

    outputFields: [
      { key: 'id', label: 'Journal ID' },
      { key: 'deleted', label: 'Deleted', type: 'boolean' },
    ],
  },
};

