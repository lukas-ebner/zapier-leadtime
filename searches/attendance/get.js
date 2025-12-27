'use strict';

const api = require('../../lib/api');

/**
 * Gets a single attendance record by ID from Leadtime
 */
const perform = async (z, bundle) => {
  const response = await api.get(z, `/attendances/${bundle.inputData.attendanceId}`);

  // Zapier search expects an array, even for single results
  return [response];
};

module.exports = {
  key: 'attendance_get',
  noun: 'Attendance',
  
  display: {
    label: 'Get Attendance',
    description: 'Gets a single attendance record by ID from Leadtime.',
  },

  operation: {
    inputFields: [
      {
        key: 'attendanceId',
        label: 'Attendance ID',
        type: 'string',
        required: true,
        helpText: 'UUID of the attendance record',
      },
    ],
    
    perform,

    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      date: '2025-01-15',
      endDate: '2025-01-19',
      type: 'Vacation',
      status: 'Approved',
      halfDay: false,
    },

    outputFields: [
      { key: 'id', label: 'Attendance ID', type: 'string' },
      { key: 'date', label: 'Start Date', type: 'datetime' },
      { key: 'endDate', label: 'End Date', type: 'datetime' },
      { key: 'type', label: 'Type', type: 'string' },
      { key: 'status', label: 'Status', type: 'string' },
      { key: 'halfDay', label: 'Half Day', type: 'boolean' },
      { key: 'notes', label: 'Notes', type: 'string' },
    ],
  },
};

