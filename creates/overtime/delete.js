'use strict';

const perform = async (z, bundle) => {
  const response = await z.request({
    method: 'DELETE',
    url: `https://leadtime.app/api/public/overtimes/${bundle.inputData.overtimeId}`,
  });

  return response.data || { id: bundle.inputData.overtimeId, deleted: true };
};

module.exports = {
  key: 'overtime_delete',
  noun: 'Overtime',
  display: {
    label: 'Delete Overtime Record',
    description: 'Deletes an overtime record.',
  },
  operation: {
    inputFields: [
      {
        key: 'overtimeId',
        label: 'Overtime ID',
        type: 'string',
        required: true,
        helpText: 'UUID of the overtime record to delete',
      },
    ],
    perform,
    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      deleted: true,
    },
  },
};

