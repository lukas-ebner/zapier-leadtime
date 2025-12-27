'use strict';

const api = require('../../lib/api');

/**
 * Finds time bookings in Leadtime with optional filters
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
  if (bundle.inputData.projectId) {
    params.projectId = bundle.inputData.projectId;
  }
  if (bundle.inputData.taskId) {
    params.taskId = bundle.inputData.taskId;
  }
  if (bundle.inputData.dateFrom) {
    params.dateFrom = bundle.inputData.dateFrom;
  }
  if (bundle.inputData.dateTo) {
    params.dateTo = bundle.inputData.dateTo;
  }

  const response = await api.get(z, '/timebookings', params);

  // API returns { items: [...], total, page, pageSize }
  const items = response.items || response || [];
  return items;
};

module.exports = {
  key: 'time_booking_find',
  noun: 'Time Booking',
  
  display: {
    label: 'Find Time Bookings',
    description: 'Finds time bookings in Leadtime with optional filters.',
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
        key: 'projectId',
        label: 'Project',
        type: 'string',
        required: false,
        dynamic: 'project_list.id.name',
        helpText: 'Filter by project',
      },
      {
        key: 'taskId',
        label: 'Task ID',
        type: 'string',
        required: false,
        helpText: 'Filter by task UUID',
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
    ],
    
    perform,

    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      date: '2025-01-15',
      duration: 120,
      description: 'Development work',
      billable: true,
    },

    outputFields: [
      { key: 'id', label: 'Time Booking ID', type: 'string' },
      { key: 'date', label: 'Date', type: 'datetime' },
      { key: 'duration', label: 'Duration (Minutes)', type: 'integer' },
      { key: 'description', label: 'Description', type: 'string' },
      { key: 'billable', label: 'Billable', type: 'boolean' },
      { key: 'employeeId', label: 'Employee ID', type: 'string' },
      { key: 'taskId', label: 'Task ID', type: 'string' },
    ],
  },
};

