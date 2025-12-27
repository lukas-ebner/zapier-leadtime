'use strict';

const perform = async (z, bundle) => {
  const params = {
    page: 1,
    pageSize: 100,
  };

  if (bundle.inputData.employeeId) {
    params.employeeId = bundle.inputData.employeeId;
  }
  if (bundle.inputData.year) {
    params.year = bundle.inputData.year;
  }

  const response = await z.request({
    url: 'https://leadtime.app/api/public/vacations',
    params,
  });

  const items = response.data.items || response.data || [];
  return items;
};

module.exports = {
  key: 'vacation_find',
  noun: 'Vacation',
  display: {
    label: 'Find Vacation Entitlements',
    description: 'Finds vacation entitlement records.',
  },
  operation: {
    inputFields: [
      {
        key: 'employeeId',
        label: 'Employee',
        type: 'string',
        required: false,
        dynamic: 'employee_list.id.name',
        helpText: 'Filter by employee',
      },
      {
        key: 'year',
        label: 'Year',
        type: 'integer',
        required: false,
        helpText: 'Filter by year',
      },
    ],
    perform,
    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      employeeId: '456',
      days: 30,
      year: 2025,
    },
  },
};

