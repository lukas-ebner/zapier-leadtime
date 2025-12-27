'use strict';

const perform = async (z, bundle) => {
  const params = {};

  if (bundle.inputData.dateFrom) params.dateFrom = bundle.inputData.dateFrom;
  if (bundle.inputData.dateTo) params.dateTo = bundle.inputData.dateTo;
  if (bundle.inputData.employeeId) params.employeeId = bundle.inputData.employeeId;
  if (bundle.inputData.teamId) params.teamId = bundle.inputData.teamId;

  const response = await z.request({
    url: 'https://leadtime.app/api/public/insights/utilization',
    params,
  });

  return [response.data];
};

module.exports = {
  key: 'insight_utilization',
  noun: 'Utilization Insight',
  display: {
    label: 'Get Utilization Report',
    description: 'Gets employee/team utilization analytics.',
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
        key: 'employeeId',
        label: 'Employee',
        type: 'string',
        required: false,
        dynamic: 'employee_list.id.name',
        helpText: 'Filter by employee',
      },
      {
        key: 'teamId',
        label: 'Team',
        type: 'string',
        required: false,
        dynamic: 'team_list.id.name',
        helpText: 'Filter by team',
      },
    ],
    perform,
    sample: {
      utilizationRate: 85.5,
      billableHours: 120,
      totalHours: 140,
      period: '2025-01',
    },
  },
};

