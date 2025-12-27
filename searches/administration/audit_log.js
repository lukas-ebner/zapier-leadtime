'use strict';

const perform = async (z, bundle) => {
  const params = {
    page: 1,
    pageSize: 100,
  };

  if (bundle.inputData.dateFrom) params.dateFrom = bundle.inputData.dateFrom;
  if (bundle.inputData.dateTo) params.dateTo = bundle.inputData.dateTo;
  if (bundle.inputData.userId) params.userId = bundle.inputData.userId;
  if (bundle.inputData.action) params.action = bundle.inputData.action;

  const response = await z.request({
    url: 'https://leadtime.app/api/public/administration/audit-log',
    params,
  });

  const items = response.data.items || response.data || [];
  return items;
};

module.exports = {
  key: 'administration_audit_log',
  noun: 'Audit Log',
  display: {
    label: 'Get Audit Log',
    description: 'Gets audit log entries for compliance and tracking.',
  },
  operation: {
    inputFields: [
      {
        key: 'dateFrom',
        label: 'Date From',
        type: 'datetime',
        required: false,
        helpText: 'Start date for log entries',
      },
      {
        key: 'dateTo',
        label: 'Date To',
        type: 'datetime',
        required: false,
        helpText: 'End date for log entries',
      },
      {
        key: 'userId',
        label: 'User',
        type: 'string',
        required: false,
        dynamic: 'employee_list.id.name',
        helpText: 'Filter by user',
      },
      {
        key: 'action',
        label: 'Action Type',
        type: 'string',
        required: false,
        choices: ['Create', 'Update', 'Delete', 'Login', 'Export'],
        helpText: 'Filter by action type',
      },
    ],
    perform,
    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      action: 'Create',
      resource: 'Task',
      resourceId: '456',
      userId: '789',
      timestamp: '2025-01-01T10:00:00Z',
      details: 'Created task "New Feature"',
    },
  },
};

