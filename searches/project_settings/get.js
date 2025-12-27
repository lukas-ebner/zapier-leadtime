'use strict';

const perform = async (z, bundle) => {
  const response = await z.request({
    url: `https://leadtime.app/api/public/projects/${bundle.inputData.projectId}/settings`,
  });

  return [response.data];
};

module.exports = {
  key: 'project_settings_get',
  noun: 'Project Settings',
  display: {
    label: 'Get Project Settings',
    description: 'Gets settings for a specific project.',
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
    ],
    perform,
    sample: {
      projectId: '123e4567-e89b-12d3-a456-426614174000',
      defaultHourlyRate: 120,
      billingType: 'Hourly',
      autoCreateInvoices: false,
    },
  },
};

