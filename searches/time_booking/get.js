'use strict';

const api = require('../../lib/api');

/**
 * Gets a single time booking by ID from Leadtime
 */
const perform = async (z, bundle) => {
  const response = await api.get(z, `/timebookings/${bundle.inputData.timeBookingId}`);

  // Zapier search expects an array, even for single results
  return [response];
};

module.exports = {
  key: 'time_booking_get',
  noun: 'Time Booking',
  
  display: {
    label: 'Get Time Booking',
    description: 'Gets a single time booking by ID from Leadtime.',
  },

  operation: {
    inputFields: [
      {
        key: 'timeBookingId',
        label: 'Time Booking ID',
        type: 'string',
        required: true,
        helpText: 'UUID of the time booking',
      },
    ],
    
    perform,

    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      date: '2025-01-15',
      duration: 120,
      description: 'Development work',
      billable: true,
      startTime: '09:00',
      endTime: '11:00',
    },

    outputFields: [
      { key: 'id', label: 'Time Booking ID', type: 'string' },
      { key: 'date', label: 'Date', type: 'datetime' },
      { key: 'duration', label: 'Duration (Minutes)', type: 'integer' },
      { key: 'description', label: 'Description', type: 'string' },
      { key: 'billable', label: 'Billable', type: 'boolean' },
      { key: 'startTime', label: 'Start Time', type: 'string' },
      { key: 'endTime', label: 'End Time', type: 'string' },
      { key: 'employeeId', label: 'Employee ID', type: 'string' },
      { key: 'taskId', label: 'Task ID', type: 'string' },
    ],
  },
};

