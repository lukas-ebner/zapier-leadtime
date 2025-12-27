'use strict';

const perform = async (z, bundle) => {
  const body = {
    body: bundle.inputData.body,
  };

  if (bundle.inputData.mood) body.mood = bundle.inputData.mood;

  const response = await z.request({
    method: 'POST',
    url: `https://leadtime.app/api/public/organizations/${bundle.inputData.organizationId}/members/${bundle.inputData.memberId}/journals`,
    body,
  });

  return response.data;
};

module.exports = {
  key: 'organization_member_journal_create',
  noun: 'Member Journal',
  display: {
    label: 'Create Organization Member Journal',
    description: 'Creates a journal entry for an organization member.',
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
        key: 'body',
        label: 'Content',
        type: 'text',
        required: true,
        helpText: 'Journal entry content',
      },
      {
        key: 'mood',
        label: 'Mood',
        type: 'string',
        required: false,
        choices: ['Great', 'Good', 'Neutral', 'Bad', 'Terrible'],
        helpText: 'Overall mood/sentiment',
      },
    ],
    perform,
    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      body: 'New journal entry',
    },
  },
};

