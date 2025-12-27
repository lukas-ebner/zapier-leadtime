'use strict';

const perform = async (z, bundle) => {
  const response = await z.request({
    method: 'DELETE',
    url: `https://leadtime.app/api/public/employees/${bundle.inputData.employeeId}/time-off/${bundle.inputData.timeOffId}`,
  });

  return response.data || { id: bundle.inputData.timeOffId, deleted: true };
};

module.exports = {
  key: 'employee_time_off_delete',
  noun: 'Employee Time Off',
  display: {
    label: 'Delete Employee Time Off',
    description: 'Deletes a time-off record.',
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
        key: 'timeOffId',
        label: 'Time Off ID',
        type: 'string',
        required: true,
        helpText: 'UUID of the time-off record to delete',
      },
    ],
    perform,
    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      deleted: true,
    },
  },
};

