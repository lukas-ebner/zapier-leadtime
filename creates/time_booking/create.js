'use strict';

const api = require('../../lib/api');

/**
 * Creates a new time booking in Leadtime
 */
const perform = async (z, bundle) => {
  const body = {
    taskId: bundle.inputData.taskId,
    date: bundle.inputData.date,
    duration: bundle.inputData.duration,
  };

  // Add optional fields if provided
  if (bundle.inputData.employeeId) body.employeeId = bundle.inputData.employeeId;
  if (bundle.inputData.activityId) body.activityId = bundle.inputData.activityId;
  if (bundle.inputData.description) body.description = bundle.inputData.description;
  if (bundle.inputData.startTime) body.startTime = bundle.inputData.startTime;
  if (bundle.inputData.endTime) body.endTime = bundle.inputData.endTime;
  if (bundle.inputData.billable !== undefined) body.billable = bundle.inputData.billable;

  const response = await api.post(z, '/timebookings', body);
  return response;
};

module.exports = {
  key: 'time_booking_create',
  noun: 'Time Booking',
  
  display: {
    label: 'Create Time Booking',
    description: 'Creates a new time booking in Leadtime.',
  },

  operation: {
    inputFields: [
      {
        key: 'taskId',
        label: 'Task ID',
        type: 'string',
        required: true,
        helpText: 'UUID of the task to book time on',
      },
      {
        key: 'date',
        label: 'Date',
        type: 'datetime',
        required: true,
        helpText: 'Date of the time booking (YYYY-MM-DD)',
      },
      {
        key: 'duration',
        label: 'Duration (Minutes)',
        type: 'integer',
        required: true,
        helpText: 'Duration in minutes',
      },
      {
        key: 'employeeId',
        label: 'Employee',
        type: 'string',
        required: false,
        dynamic: 'employee_list.id.name',
        helpText: 'Employee (defaults to API key owner)',
      },
      {
        key: 'activityId',
        label: 'Activity',
        type: 'string',
        required: false,
        dynamic: 'activity_list.id.name',
        helpText: 'Work activity type',
      },
      {
        key: 'description',
        label: 'Description',
        type: 'text',
        required: false,
        helpText: 'Description of work done',
      },
      {
        key: 'startTime',
        label: 'Start Time',
        type: 'string',
        required: false,
        helpText: 'Start time (HH:MM format, e.g., 09:00)',
      },
      {
        key: 'endTime',
        label: 'End Time',
        type: 'string',
        required: false,
        helpText: 'End time (HH:MM format, e.g., 11:00)',
      },
      {
        key: 'billable',
        label: 'Billable',
        type: 'boolean',
        required: false,
        default: 'true',
        helpText: 'Is this time billable to the customer?',
      },
    ],
    
    perform,

    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      date: '2025-01-15',
      duration: 120,
      billable: true,
    },

    outputFields: [
      { key: 'id', label: 'Time Booking ID' },
      { key: 'date', label: 'Date' },
      { key: 'duration', label: 'Duration (Minutes)' },
      { key: 'taskId', label: 'Task ID' },
    ],
  },
};

