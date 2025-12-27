'use strict';

const perform = async (z, bundle) => {
  const body = {};

  if (bundle.inputData.name) body.name = bundle.inputData.name;
  if (bundle.inputData.currency) body.currency = bundle.inputData.currency;
  if (bundle.inputData.timezone) body.timezone = bundle.inputData.timezone;
  if (bundle.inputData.locale) body.locale = bundle.inputData.locale;
  if (bundle.inputData.invoicePrefix) body.invoicePrefix = bundle.inputData.invoicePrefix;
  if (bundle.inputData.invoiceNextNumber !== undefined) body.invoiceNextNumber = bundle.inputData.invoiceNextNumber;
  if (bundle.inputData.defaultPaymentTermDays !== undefined) body.defaultPaymentTermDays = bundle.inputData.defaultPaymentTermDays;

  const response = await z.request({
    method: 'PATCH',
    url: 'https://leadtime.app/api/public/workspace',
    body,
  });

  return response.data;
};

module.exports = {
  key: 'workspace_update',
  noun: 'Workspace',
  display: {
    label: 'Update Workspace',
    description: 'Updates workspace/account settings.',
  },
  operation: {
    inputFields: [
      {
        key: 'name',
        label: 'Company Name',
        type: 'string',
        required: false,
        helpText: 'Workspace/company name',
      },
      {
        key: 'currency',
        label: 'Currency',
        type: 'string',
        required: false,
        choices: ['EUR', 'USD', 'GBP', 'CHF'],
        helpText: 'Default currency',
      },
      {
        key: 'timezone',
        label: 'Timezone',
        type: 'string',
        required: false,
        helpText: 'Timezone (e.g., Europe/Berlin)',
      },
      {
        key: 'locale',
        label: 'Locale',
        type: 'string',
        required: false,
        choices: ['de-DE', 'en-US', 'en-GB', 'fr-FR'],
        helpText: 'Default locale for formatting',
      },
      {
        key: 'invoicePrefix',
        label: 'Invoice Prefix',
        type: 'string',
        required: false,
        helpText: 'Prefix for invoice numbers (e.g., INV-)',
      },
      {
        key: 'invoiceNextNumber',
        label: 'Next Invoice Number',
        type: 'integer',
        required: false,
        helpText: 'Next invoice number to use',
      },
      {
        key: 'defaultPaymentTermDays',
        label: 'Default Payment Terms (Days)',
        type: 'integer',
        required: false,
        helpText: 'Default days until payment due',
      },
    ],
    perform,
    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      name: 'Updated Company',
    },
  },
};

