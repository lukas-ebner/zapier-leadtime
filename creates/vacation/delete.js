'use strict';

const perform = async (z, bundle) => {
  const response = await z.request({
    method: 'DELETE',
    url: `https://leadtime.app/api/public/vacations/${bundle.inputData.vacationId}`,
  });

  return response.data || { id: bundle.inputData.vacationId, deleted: true };
};

module.exports = {
  key: 'vacation_delete',
  noun: 'Vacation',
  display: {
    label: 'Delete Vacation Entitlement',
    description: 'Deletes a vacation entitlement.',
  },
  operation: {
    inputFields: [
      {
        key: 'vacationId',
        label: 'Vacation ID',
        type: 'string',
        required: true,
        helpText: 'UUID of the vacation entitlement to delete',
      },
    ],
    perform,
    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      deleted: true,
    },
  },
};

