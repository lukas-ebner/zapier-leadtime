'use strict';

const perform = async (z, bundle) => {
  const body = {
    email: bundle.inputData.email,
  };

  if (bundle.inputData.firstName) body.firstName = bundle.inputData.firstName;
  if (bundle.inputData.lastName) body.lastName = bundle.inputData.lastName;
  if (bundle.inputData.contactId) body.contactId = bundle.inputData.contactId;
  if (bundle.inputData.sendInvite !== undefined) body.sendInvite = bundle.inputData.sendInvite;

  const response = await z.request({
    method: 'POST',
    url: `https://leadtime.app/api/public/organizations/${bundle.inputData.organizationId}/members`,
    body,
  });

  return response.data;
};

module.exports = {
  key: 'organization_member_create',
  noun: 'Organization Member',
  display: {
    label: 'Invite Organization Member',
    description: 'Invites a new member to an organization portal.',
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
        key: 'email',
        label: 'Email',
        type: 'string',
        required: true,
        helpText: 'Email address for the invitation',
      },
      {
        key: 'firstName',
        label: 'First Name',
        type: 'string',
        required: false,
        helpText: 'Member first name',
      },
      {
        key: 'lastName',
        label: 'Last Name',
        type: 'string',
        required: false,
        helpText: 'Member last name',
      },
      {
        key: 'contactId',
        label: 'Link to Contact',
        type: 'string',
        required: false,
        helpText: 'UUID of existing contact to link',
      },
      {
        key: 'sendInvite',
        label: 'Send Invitation Email',
        type: 'boolean',
        required: false,
        default: 'true',
        helpText: 'Send invitation email immediately',
      },
    ],
    perform,
    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      email: 'newmember@example.com',
      status: 'Invited',
    },
  },
};

