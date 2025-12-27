'use strict';

const perform = async (z, bundle) => {
  const params = {};

  if (bundle.inputData.dateFrom) params.dateFrom = bundle.inputData.dateFrom;
  if (bundle.inputData.dateTo) params.dateTo = bundle.inputData.dateTo;
  if (bundle.inputData.projectId) params.projectId = bundle.inputData.projectId;

  const response = await z.request({
    url: 'https://leadtime.app/api/public/insights/revenue',
    params,
  });

  return [response.data];
};

module.exports = {
  key: 'insight_revenue',
  noun: 'Revenue Insight',
  display: {
    label: 'Get Revenue Report',
    description: 'Gets revenue analytics and reports.',
  },
  operation: {
    inputFields: [
      {
        key: 'dateFrom',
        label: 'Date From',
        type: 'datetime',
        required: false,
        helpText: 'Start date for report',
      },
      {
        key: 'dateTo',
        label: 'Date To',
        type: 'datetime',
        required: false,
        helpText: 'End date for report',
      },
      {
        key: 'projectId',
        label: 'Project',
        type: 'string',
        required: false,
        dynamic: 'project_list.id.name',
        helpText: 'Filter by project',
      },
    ],
    perform,
    sample: {
      totalRevenue: 125000,
      invoicedAmount: 100000,
      pendingAmount: 25000,
      period: '2025-01',
    },
  },
};

