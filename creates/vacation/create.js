'use strict';

const perform = async (z, bundle) => {
  const body = {
    employeeId: bundle.inputData.employeeId,
    days: bundle.inputData.days,
    year: bundle.inputData.year,
  };

  if (bundle.inputData.carryOver !== undefined) body.carryOver = bundle.inputData.carryOver;
  if (bundle.inputData.notes) body.notes = bundle.inputData.notes;

  const response = await z.request({
    method: 'POST',
    url: 'https://leadtime.app/api/public/vacations',
    body,
  });

  return response.data;
};

module.exports = {
  key: 'vacation_create',
  noun: 'Vacation',
  display: {
    label: 'Create Vacation Entitlement',
    description: 'Creates a new vacation entitlement record.',
  },
  operation: {
    inputFields: [
      {
        key: 'employeeId',
        label: 'Employee',
        type: 'string',
        required: true,
        dynamic: 'employee_list.id.name',
        helpText: 'Employee for this vacation entitlement',
      },
      {
        key: 'days',
        label: 'Days',
        type: 'number',
        required: true,
        helpText: 'Number of vacation days',
      },
      {
        key: 'year',
        label: 'Year',
        type: 'integer',
        required: true,
        helpText: 'Year (e.g., 2025)',
      },
      {
        key: 'carryOver',
        label: 'Carry Over Days',
        type: 'number',
        required: false,
        helpText: 'Days carried over from previous year',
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
      days: 30,
      year: 2025,
    },
  },
};

