'use strict';

const api = require('../../lib/api');

/**
 * Updates an existing time booking in Leadtime
 */
const perform = async (z, bundle) => {
  const body = {};

  // Only add fields that are provided
  if (bundle.inputData.date) body.date = bundle.inputData.date;
  if (bundle.inputData.duration) body.duration = bundle.inputData.duration;
  if (bundle.inputData.activityId) body.activityId = bundle.inputData.activityId;
  if (bundle.inputData.description) body.description = bundle.inputData.description;
  if (bundle.inputData.startTime) body.startTime = bundle.inputData.startTime;
  if (bundle.inputData.endTime) body.endTime = bundle.inputData.endTime;
  if (bundle.inputData.billable !== undefined) body.billable = bundle.inputData.billable;

  const response = await api.patch(z, `/timebookings/${bundle.inputData.timeBookingId}`, body);
  return response;
};

module.exports = {
  key: 'time_booking_update',
  noun: 'Time Booking',
  
  display: {
    label: 'Update Time Booking',
    description: 'Updates an existing time booking in Leadtime.',
  },

  operation: {
    inputFields: [
      {
        key: 'timeBookingId',
        label: 'Time Booking ID',
        type: 'string',
        required: true,
        helpText: 'UUID of the time booking to update',
      },
      {
        key: 'date',
        label: 'Date',
        type: 'datetime',
        required: false,
        helpText: 'New date for the time booking',
      },
      {
        key: 'duration',
        label: 'Duration (Minutes)',
        type: 'integer',
        required: false,
        helpText: 'New duration in minutes',
      },
      {
        key: 'activityId',
        label: 'Activity',
        type: 'string',
        required: false,
        dynamic: 'activity_list.id.name',
        helpText: 'New work activity type',
      },
      {
        key: 'description',
        label: 'Description',
        type: 'text',
        required: false,
        helpText: 'New description',
      },
      {
        key: 'startTime',
        label: 'Start Time',
        type: 'string',
        required: false,
        helpText: 'New start time (HH:MM)',
      },
      {
        key: 'endTime',
        label: 'End Time',
        type: 'string',
        required: false,
        helpText: 'New end time (HH:MM)',
      },
      {
        key: 'billable',
        label: 'Billable',
        type: 'boolean',
        required: false,
        helpText: 'Update billable status',
      },
    ],
    
    perform,

    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      date: '2025-01-15',
      duration: 180,
      billable: true,
    },

    outputFields: [
      { key: 'id', label: 'Time Booking ID' },
      { key: 'date', label: 'Date' },
      { key: 'duration', label: 'Duration (Minutes)' },
    ],
  },
};

