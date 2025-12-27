'use strict';

const api = require('../../lib/api');

/**
 * Finds attendance records in Leadtime with optional filters
 */
const perform = async (z, bundle) => {
  const params = {
    page: 1,
    pageSize: 100,
  };

  // Add optional filters
  if (bundle.inputData.employeeId) {
    params.employeeId = bundle.inputData.employeeId;
  }
  if (bundle.inputData.dateFrom) {
    params.dateFrom = bundle.inputData.dateFrom;
  }
  if (bundle.inputData.dateTo) {
    params.dateTo = bundle.inputData.dateTo;
  }
  if (bundle.inputData.type) {
    params.type = bundle.inputData.type;
  }

  const response = await api.get(z, '/attendances', params);

  // API returns { items: [...], total, page, pageSize }
  const items = response.items || response || [];
  return items;
};

module.exports = {
  key: 'attendance_find',
  noun: 'Attendance',
  
  display: {
    label: 'Find Attendances',
    description: 'Finds attendance records in Leadtime (vacation, sick leave, etc.).',
  },

  operation: {
    inputFields: [
      {
        key: 'employeeId',
        label: 'Employee',
        type: 'string',
        required: false,
        dynamic: 'employee_list.id.name',
        helpText: 'Filter by employee',
      },
      {
        key: 'dateFrom',
        label: 'Date From',
        type: 'datetime',
        required: false,
        helpText: 'Start date for filter (ISO 8601)',
      },
      {
        key: 'dateTo',
        label: 'Date To',
        type: 'datetime',
        required: false,
        helpText: 'End date for filter (ISO 8601)',
      },
      {
        key: 'type',
        label: 'Type',
        type: 'string',
        required: false,
        choices: ['Vacation', 'Sick', 'HomeOffice', 'BusinessTrip', 'Training', 'Other'],
        helpText: 'Filter by attendance type',
      },
    ],
    
    perform,

    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      date: '2025-01-15',
      endDate: '2025-01-19',
      type: 'Vacation',
      status: 'Approved',
    },

    outputFields: [
      { key: 'id', label: 'Attendance ID', type: 'string' },
      { key: 'date', label: 'Start Date', type: 'datetime' },
      { key: 'endDate', label: 'End Date', type: 'datetime' },
      { key: 'type', label: 'Type', type: 'string' },
      { key: 'status', label: 'Status', type: 'string' },
      { key: 'employeeId', label: 'Employee ID', type: 'string' },
    ],
  },
};

