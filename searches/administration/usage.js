'use strict';

const perform = async (z, bundle) => {
  const params = {};

  if (bundle.inputData.dateFrom) params.dateFrom = bundle.inputData.dateFrom;
  if (bundle.inputData.dateTo) params.dateTo = bundle.inputData.dateTo;

  const response = await z.request({
    url: 'https://leadtime.app/api/public/administration/usage',
    params,
  });

  return [response.data];
};

module.exports = {
  key: 'administration_usage',
  noun: 'Usage Statistics',
  display: {
    label: 'Get Usage Statistics',
    description: 'Gets workspace usage statistics.',
  },
  operation: {
    inputFields: [
      {
        key: 'dateFrom',
        label: 'Date From',
        type: 'datetime',
        required: false,
        helpText: 'Start date for statistics',
      },
      {
        key: 'dateTo',
        label: 'Date To',
        type: 'datetime',
        required: false,
        helpText: 'End date for statistics',
      },
    ],
    perform,
    sample: {
      activeUsers: 15,
      totalProjects: 42,
      totalTasks: 1250,
      totalTimeBooked: 3500,
      storageUsedMB: 512,
    },
  },
};

