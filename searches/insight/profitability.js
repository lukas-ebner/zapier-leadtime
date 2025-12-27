'use strict';

const perform = async (z, bundle) => {
  const params = {};

  if (bundle.inputData.dateFrom) params.dateFrom = bundle.inputData.dateFrom;
  if (bundle.inputData.dateTo) params.dateTo = bundle.inputData.dateTo;
  if (bundle.inputData.projectId) params.projectId = bundle.inputData.projectId;
  if (bundle.inputData.organizationId) params.organizationId = bundle.inputData.organizationId;

  const response = await z.request({
    url: 'https://leadtime.app/api/public/insights/profitability',
    params,
  });

  return [response.data];
};

module.exports = {
  key: 'insight_profitability',
  noun: 'Profitability Insight',
  display: {
    label: 'Get Profitability Report',
    description: 'Gets project/organization profitability analytics.',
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
      {
        key: 'organizationId',
        label: 'Organization',
        type: 'string',
        required: false,
        dynamic: 'organization_list.id.name',
        helpText: 'Filter by organization',
      },
    ],
    perform,
    sample: {
      revenue: 50000,
      costs: 35000,
      profit: 15000,
      margin: 30,
      period: '2025-01',
    },
  },
};

