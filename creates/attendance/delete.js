'use strict';

const api = require('../../lib/api');

/**
 * Deletes an attendance record from Leadtime
 */
const perform = async (z, bundle) => {
  const response = await api.delete(z, `/attendances/${bundle.inputData.attendanceId}`);
  
  // Return the response or a confirmation object
  return response || { id: bundle.inputData.attendanceId, deleted: true };
};

module.exports = {
  key: 'attendance_delete',
  noun: 'Attendance',
  
  display: {
    label: 'Delete Attendance',
    description: 'Deletes an attendance record from Leadtime.',
  },

  operation: {
    inputFields: [
      {
        key: 'attendanceId',
        label: 'Attendance ID',
        type: 'string',
        required: true,
        helpText: 'UUID of the attendance record to delete',
      },
    ],
    
    perform,

    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      deleted: true,
    },

    outputFields: [
      { key: 'id', label: 'Attendance ID' },
      { key: 'deleted', label: 'Deleted', type: 'boolean' },
    ],
  },
};

