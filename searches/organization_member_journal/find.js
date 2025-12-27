'use strict';

const perform = async (z, bundle) => {
  const response = await z.request({
    url: `https://leadtime.app/api/public/organizations/${bundle.inputData.organizationId}/members/${bundle.inputData.memberId}/journals`,
  });

  const items = response.data.items || response.data || [];
  return items;
};

module.exports = {
  key: 'organization_member_journal_find',
  noun: 'Member Journal',
  display: {
    label: 'Find Organization Member Journals',
    description: 'Finds journal entries for an organization member.',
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
    ],
    perform,
    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      body: 'Had a great meeting about the project scope.',
      createdAt: '2025-01-01T10:00:00Z',
      createdBy: 'John Doe',
    },
  },
};

