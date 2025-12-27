'use strict';

const perform = async (z, bundle) => {
  const response = await z.request({
    url: 'https://leadtime.app/api/public/vat-rates',
  });

  const items = response.data.items || response.data || [];
  return items;
};

module.exports = {
  key: 'vat_rate_find',
  noun: 'VAT Rate',
  display: {
    label: 'Find VAT Rates',
    description: 'Finds all VAT rates configured in Leadtime.',
  },
  operation: {
    inputFields: [
      {
        key: 'limit',
        label: 'Limit',
        type: 'integer',
        required: false,
        helpText: 'Maximum number of VAT rates to return',
      },
    ],
    perform,
    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      name: 'Standard',
      rate: 19,
      isDefault: true,
    },
  },
};

