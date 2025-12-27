'use strict';

const perform = async (z, bundle) => {
  const body = {
    employeeId: bundle.inputData.employeeId,
    hours: bundle.inputData.hours,
    year: bundle.inputData.year,
    month: bundle.inputData.month,
  };

  if (bundle.inputData.notes) body.notes = bundle.inputData.notes;

  const response = await z.request({
    method: 'POST',
    url: 'https://leadtime.app/api/public/overtimes',
    body,
  });

  return response.data;
};

module.exports = {
  key: 'overtime_create',
  noun: 'Overtime',
  display: {
    label: 'Create Overtime Record',
    description: 'Creates a new overtime record.',
  },
  operation: {
    inputFields: [
      {
        key: 'employeeId',
        label: 'Employee',
        type: 'string',
        required: true,
        dynamic: 'employee_list.id.name',
        helpText: 'Employee for this overtime',
      },
      {
        key: 'hours',
        label: 'Hours',
        type: 'number',
        required: true,
        helpText: 'Overtime hours (can be negative for time off)',
      },
      {
        key: 'year',
        label: 'Year',
        type: 'integer',
        required: true,
        helpText: 'Year (e.g., 2025)',
      },
      {
        key: 'month',
        label: 'Month',
        type: 'integer',
        required: true,
        helpText: 'Month (1-12)',
      },
      {
        key: 'notes',
        label: 'Notes',
        type: 'text',
        required: false,
        helpText: 'Additional notes',
      },
    ],
    perform,
    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      hours: 10.5,
    },
  },
};

