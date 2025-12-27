'use strict';

const perform = async (z, bundle) => {
  const response = await z.request({
    method: 'DELETE',
    url: `https://leadtime.app/api/public/organizations/${bundle.inputData.organizationId}/members/${bundle.inputData.memberId}/journals/${bundle.inputData.journalId}`,
  });

  return response.data || { id: bundle.inputData.journalId, deleted: true };
};

module.exports = {
  key: 'organization_member_journal_delete',
  noun: 'Member Journal',
  display: {
    label: 'Delete Organization Member Journal',
    description: 'Deletes a journal entry from an organization member.',
  },
  operation: {
    inputFields: [
      {
        key: 'organizationId',
        label: 'Organization',
        type: 'string',
        required: true,
        dynamic: 'organization_list.id.name',
        helpText: 'Select the organization',
      },
      {
        key: 'memberId',
        label: 'Member ID',
        type: 'string',
        required: true,
        helpText: 'UUID of the organization member',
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
  },
};

