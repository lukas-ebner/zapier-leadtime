'use strict';

const perform = async (z, bundle) => {
  const body = {
    startDate: bundle.inputData.startDate,
    endDate: bundle.inputData.endDate,
    type: bundle.inputData.type,
  };

  if (bundle.inputData.reason) body.reason = bundle.inputData.reason;
  if (bundle.inputData.status) body.status = bundle.inputData.status;

  const response = await z.request({
    method: 'POST',
    url: `https://leadtime.app/api/public/employees/${bundle.inputData.employeeId}/time-off`,
    body,
  });

  return response.data;
};

module.exports = {
  key: 'employee_time_off_create',
  noun: 'Employee Time Off',
  display: {
    label: 'Create Employee Time Off',
    description: 'Creates a new time-off record for an employee.',
  },
  operation: {
    inputFields: [
      {
        key: 'employeeId',
        label: 'Employee',
        type: 'string',
        required: true,
        dynamic: 'employee_list.id.name',
        helpText: 'Select the employee',
      },
      {
        key: 'startDate',
        label: 'Start Date',
        type: 'datetime',
        required: true,
        helpText: 'First day of absence',
      },
      {
        key: 'endDate',
        label: 'End Date',
        type: 'datetime',
        required: true,
        helpText: 'Last day of absence',
      },
      {
        key: 'type',
        label: 'Type',
        type: 'string',
        required: true,
        choices: ['Vacation', 'Sick', 'Personal', 'Unpaid', 'Other'],
        helpText: 'Type of time off',
      },
      {
        key: 'reason',
        label: 'Reason',
        type: 'text',
        required: false,
        helpText: 'Optional reason for time off',
      },
      {
        key: 'status',
        label: 'Status',
        type: 'string',
        required: false,
        choices: ['Pending', 'Approved', 'Rejected'],
        default: 'Pending',
        helpText: 'Approval status',
      },
    ],
    perform,
    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      startDate: '2025-06-01',
      endDate: '2025-06-15',
      type: 'Vacation',
      status: 'Pending',
    },
  },
};

