'use strict';

const perform = async (z, bundle) => {
  const body = {};

  if (bundle.inputData.name) body.name = bundle.inputData.name;
  if (bundle.inputData.rate !== undefined) body.rate = bundle.inputData.rate;
  if (bundle.inputData.isDefault !== undefined) body.isDefault = bundle.inputData.isDefault;

  const response = await z.request({
    method: 'PATCH',
    url: `https://leadtime.app/api/public/vat-rates/${bundle.inputData.vatRateId}`,
    body,
  });

  return response.data;
};

module.exports = {
  key: 'vat_rate_update',
  noun: 'VAT Rate',
  display: {
    label: 'Update VAT Rate',
    description: 'Updates an existing VAT rate.',
  },
  operation: {
    inputFields: [
      {
        key: 'vatRateId',
        label: 'VAT Rate ID',
        type: 'string',
        required: true,
        helpText: 'UUID of the VAT rate to update',
      },
      {
        key: 'name',
        label: 'Name',
        type: 'string',
        required: false,
      },
      {
        key: 'rate',
        label: 'Rate (%)',
        type: 'number',
        required: false,
      },
      {
        key: 'isDefault',
        label: 'Is Default',
        type: 'boolean',
        required: false,
      },
    ],
    perform,
    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      name: 'Updated Rate',
      rate: 20,
    },
  },
};

