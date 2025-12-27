'use strict';

const perform = async (z, bundle) => {
  const response = await z.request({
    method: 'DELETE',
    url: `https://leadtime.app/api/public/vat-rates/${bundle.inputData.vatRateId}`,
  });

  return response.data || { id: bundle.inputData.vatRateId, deleted: true };
};

module.exports = {
  key: 'vat_rate_delete',
  noun: 'VAT Rate',
  display: {
    label: 'Delete VAT Rate',
    description: 'Deletes a VAT rate.',
  },
  operation: {
    inputFields: [
      {
        key: 'vatRateId',
        label: 'VAT Rate ID',
        type: 'string',
        required: true,
        helpText: 'UUID of the VAT rate to delete',
      },
    ],
    perform,
    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      deleted: true,
    },
  },
};

