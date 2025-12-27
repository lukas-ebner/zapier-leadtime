'use strict';

const api = require('../../lib/api');

/**
 * Deletes a time booking from Leadtime
 */
const perform = async (z, bundle) => {
  const response = await api.delete(z, `/timebookings/${bundle.inputData.timeBookingId}`);
  
  // Return the response or a confirmation object
  return response || { id: bundle.inputData.timeBookingId, deleted: true };
};

module.exports = {
  key: 'time_booking_delete',
  noun: 'Time Booking',
  
  display: {
    label: 'Delete Time Booking',
    description: 'Deletes a time booking from Leadtime.',
  },

  operation: {
    inputFields: [
      {
        key: 'timeBookingId',
        label: 'Time Booking ID',
        type: 'string',
        required: true,
        helpText: 'UUID of the time booking to delete',
      },
    ],
    
    perform,

    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      deleted: true,
    },

    outputFields: [
      { key: 'id', label: 'Time Booking ID' },
      { key: 'deleted', label: 'Deleted', type: 'boolean' },
    ],
  },
};

