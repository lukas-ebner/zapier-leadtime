'use strict';

const perform = async (z, bundle) => {
  const body = {
    name: bundle.inputData.name,
    rate: bundle.inputData.rate,
  };

  if (bundle.inputData.isDefault !== undefined) body.isDefault = bundle.inputData.isDefault;

  const response = await z.request({
    method: 'POST',
    url: 'https://leadtime.app/api/public/vat-rates',
    body,
  });

  return response.data;
};

module.exports = {
  key: 'vat_rate_create',
  noun: 'VAT Rate',
  display: {
    label: 'Create VAT Rate',
    description: 'Creates a new VAT rate.',
  },
  operation: {
    inputFields: [
      {
        key: 'name',
        label: 'Name',
        type: 'string',
        required: true,
        helpText: 'VAT rate name (e.g., Standard, Reduced)',
      },
      {
        key: 'rate',
        label: 'Rate (%)',
        type: 'number',
        required: true,
        helpText: 'VAT percentage (e.g., 19, 7, 0)',
      },
      {
        key: 'isDefault',
        label: 'Is Default',
        type: 'boolean',
        required: false,
        default: 'false',
        helpText: 'Set as default VAT rate',
      },
    ],
    perform,
    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      name: 'Standard',
      rate: 19,
    },
  },
};

