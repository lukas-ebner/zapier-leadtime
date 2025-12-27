'use strict';

const perform = async (z, bundle) => {
  const response = await z.request({
    url: `https://leadtime.app/api/public/overtimes/${bundle.inputData.overtimeId}`,
  });

  return [response.data];
};

module.exports = {
  key: 'overtime_get',
  noun: 'Overtime',
  display: {
    label: 'Get Overtime Record',
    description: 'Gets a single overtime record by ID.',
  },
  operation: {
    inputFields: [
      {
        key: 'overtimeId',
        label: 'Overtime ID',
        type: 'string',
        required: true,
        helpText: 'UUID of the overtime record',
      },
    ],
    perform,
    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      employeeId: '456',
      hours: 10.5,
      year: 2025,
      month: 1,
    },
  },
};

