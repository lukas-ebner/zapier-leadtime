'use strict';

const api = require('../../lib/api');

/**
 * Creates a new attendance record in Leadtime
 */
const perform = async (z, bundle) => {
  const body = {
    employeeId: bundle.inputData.employeeId,
    date: bundle.inputData.date,
    type: bundle.inputData.type,
  };

  // Add optional fields if provided
  if (bundle.inputData.endDate) body.endDate = bundle.inputData.endDate;
  if (bundle.inputData.halfDay !== undefined) body.halfDay = bundle.inputData.halfDay;
  if (bundle.inputData.halfDayPeriod) body.halfDayPeriod = bundle.inputData.halfDayPeriod;
  if (bundle.inputData.notes) body.notes = bundle.inputData.notes;

  const response = await api.post(z, '/attendances', body);
  return response;
};

module.exports = {
  key: 'attendance_create',
  noun: 'Attendance',
  
  display: {
    label: 'Create Attendance',
    description: 'Creates a new attendance record (vacation, sick leave, etc.) in Leadtime.',
  },

  operation: {
    inputFields: [
      {
        key: 'employeeId',
        label: 'Employee',
        type: 'string',
        required: true,
        dynamic: 'employee_list.id.name',
        helpText: 'Employee for this attendance',
      },
      {
        key: 'date',
        label: 'Start Date',
        type: 'datetime',
        required: true,
        helpText: 'Start date (YYYY-MM-DD)',
      },
      {
        key: 'endDate',
        label: 'End Date',
        type: 'datetime',
        required: false,
        helpText: 'End date for multi-day absences (YYYY-MM-DD)',
      },
      {
        key: 'type',
        label: 'Type',
        type: 'string',
        required: true,
        choices: ['Vacation', 'Sick', 'HomeOffice', 'BusinessTrip', 'Training', 'Other'],
        helpText: 'Type of attendance/absence',
      },
      {
        key: 'halfDay',
        label: 'Half Day',
        type: 'boolean',
        required: false,
        default: 'false',
        helpText: 'Is this a half day?',
      },
      {
        key: 'halfDayPeriod',
        label: 'Half Day Period',
        type: 'string',
        required: false,
        choices: ['Morning', 'Afternoon'],
        helpText: 'Which half of the day (if half day)',
      },
      {
        key: 'notes',
        label: 'Notes',
        type: 'text',
        required: false,
        helpText: 'Additional notes about this attendance',
      },
    ],
    
    perform,

    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      date: '2025-01-15',
      type: 'Vacation',
      status: 'Pending',
    },

    outputFields: [
      { key: 'id', label: 'Attendance ID' },
      { key: 'date', label: 'Start Date' },
      { key: 'type', label: 'Type' },
      { key: 'status', label: 'Status' },
    ],
  },
};

