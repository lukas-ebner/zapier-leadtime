'use strict';

const perform = async (z, bundle) => {
  const body = {};

  if (bundle.inputData.hours !== undefined) body.hours = bundle.inputData.hours;
  if (bundle.inputData.notes) body.notes = bundle.inputData.notes;

  const response = await z.request({
    method: 'PATCH',
    url: `https://leadtime.app/api/public/overtimes/${bundle.inputData.overtimeId}`,
    body,
  });

  return response.data;
};

module.exports = {
  key: 'overtime_update',
  noun: 'Overtime',
  display: {
    label: 'Update Overtime Record',
    description: 'Updates an existing overtime record.',
  },
  operation: {
    inputFields: [
      {
        key: 'overtimeId',
        label: 'Overtime ID',
        type: 'string',
        required: true,
        helpText: 'UUID of the overtime record to update',
      },
      {
        key: 'hours',
        label: 'Hours',
        type: 'number',
        required: false,
      },
      {
        key: 'notes',
        label: 'Notes',
        type: 'text',
        required: false,
      },
    ],
    perform,
    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      hours: 15,
    },
  },
};

