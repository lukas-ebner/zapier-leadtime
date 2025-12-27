'use strict';

const perform = async (z, bundle) => {
  const response = await z.request({
    url: `https://leadtime.app/api/public/employees/${bundle.inputData.employeeId}/time-off`,
  });

  const items = response.data.items || response.data || [];
  return items;
};

module.exports = {
  key: 'employee_time_off_find',
  noun: 'Employee Time Off',
  display: {
    label: 'Find Employee Time Off',
    description: 'Finds all time-off records for an employee.',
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
    ],
    perform,
    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      startDate: '2025-06-01',
      endDate: '2025-06-15',
      type: 'Vacation',
      status: 'Approved',
    },
  },
};

