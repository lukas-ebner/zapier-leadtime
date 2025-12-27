'use strict';

const perform = async (z, bundle) => {
  const body = {};

  if (bundle.inputData.days !== undefined) body.days = bundle.inputData.days;
  if (bundle.inputData.carryOver !== undefined) body.carryOver = bundle.inputData.carryOver;
  if (bundle.inputData.notes) body.notes = bundle.inputData.notes;

  const response = await z.request({
    method: 'PATCH',
    url: `https://leadtime.app/api/public/vacations/${bundle.inputData.vacationId}`,
    body,
  });

  return response.data;
};

module.exports = {
  key: 'vacation_update',
  noun: 'Vacation',
  display: {
    label: 'Update Vacation Entitlement',
    description: 'Updates an existing vacation entitlement.',
  },
  operation: {
    inputFields: [
      {
        key: 'vacationId',
        label: 'Vacation ID',
        type: 'string',
        required: true,
        helpText: 'UUID of the vacation entitlement to update',
      },
      {
        key: 'days',
        label: 'Days',
        type: 'number',
        required: false,
      },
      {
        key: 'carryOver',
        label: 'Carry Over Days',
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
      days: 32,
    },
  },
};

