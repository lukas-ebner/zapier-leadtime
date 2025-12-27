'use strict';

const api = require('../../lib/api');

/**
 * Finds invoices in Leadtime with optional filters
 */
const perform = async (z, bundle) => {
  const params = {
    page: 1,
    pageSize: 100,
  };

  // Add optional filters
  if (bundle.inputData.projectId) {
    params.projectId = bundle.inputData.projectId;
  }
  if (bundle.inputData.organizationId) {
    params.organizationId = bundle.inputData.organizationId;
  }
  if (bundle.inputData.status) {
    params.status = bundle.inputData.status;
  }
  if (bundle.inputData.dateFrom) {
    params.dateFrom = bundle.inputData.dateFrom;
  }
  if (bundle.inputData.dateTo) {
    params.dateTo = bundle.inputData.dateTo;
  }

  const response = await api.get(z, '/invoices', params);

  // API returns { items: [...], total, page, pageSize }
  const items = response.items || response || [];
  return items;
};

module.exports = {
  key: 'invoice_find',
  noun: 'Invoice',
  
  display: {
    label: 'Find Invoices',
    description: 'Finds invoices in Leadtime with optional filters.',
  },

  operation: {
    inputFields: [
      {
        key: 'projectId',
        label: 'Project',
        type: 'string',
        required: false,
        dynamic: 'project_list.id.name',
        helpText: 'Filter by project',
      },
      {
        key: 'organizationId',
        label: 'Organization',
        type: 'string',
        required: false,
        dynamic: 'organization_list.id.name',
        helpText: 'Filter by customer organization',
      },
      {
        key: 'status',
        label: 'Status',
        type: 'string',
        required: false,
        choices: ['Draft', 'Sent', 'Paid', 'Overdue', 'Cancelled'],
        helpText: 'Filter by invoice status',
      },
      {
        key: 'dateFrom',
        label: 'Date From',
        type: 'datetime',
        required: false,
        helpText: 'Invoice date from (ISO 8601)',
      },
      {
        key: 'dateTo',
        label: 'Date To',
        type: 'datetime',
        required: false,
        helpText: 'Invoice date to (ISO 8601)',
      },
    ],
    
    perform,

    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      invoiceNumber: 'INV-2025-001',
      status: 'Draft',
      totalNet: 1000,
      totalGross: 1190,
      invoiceDate: '2025-01-15',
    },

    outputFields: [
      { key: 'id', label: 'Invoice ID', type: 'string' },
      { key: 'invoiceNumber', label: 'Invoice Number', type: 'string' },
      { key: 'status', label: 'Status', type: 'string' },
      { key: 'totalNet', label: 'Total Net', type: 'number' },
      { key: 'totalGross', label: 'Total Gross', type: 'number' },
      { key: 'invoiceDate', label: 'Invoice Date', type: 'datetime' },
      { key: 'dueDate', label: 'Due Date', type: 'datetime' },
    ],
  },
};

