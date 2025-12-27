'use strict';

const perform = async (z, bundle) => {
  const response = await z.request({
    method: 'DELETE',
    url: `https://leadtime.app/api/public/organizations/${bundle.inputData.organizationId}/members/${bundle.inputData.memberId}`,
  });

  return response.data || { id: bundle.inputData.memberId, deleted: true };
};

module.exports = {
  key: 'organization_member_delete',
  noun: 'Organization Member',
  display: {
    label: 'Remove Organization Member',
    description: 'Removes a member from an organization portal.',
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
        helpText: 'UUID of the member to remove',
      },
    ],
    perform,
    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      deleted: true,
    },
  },
};

