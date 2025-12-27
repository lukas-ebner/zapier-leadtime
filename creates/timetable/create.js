'use strict';

const perform = async (z, bundle) => {
  const body = {
    name: bundle.inputData.name,
  };

  if (bundle.inputData.monday !== undefined) body.monday = bundle.inputData.monday;
  if (bundle.inputData.tuesday !== undefined) body.tuesday = bundle.inputData.tuesday;
  if (bundle.inputData.wednesday !== undefined) body.wednesday = bundle.inputData.wednesday;
  if (bundle.inputData.thursday !== undefined) body.thursday = bundle.inputData.thursday;
  if (bundle.inputData.friday !== undefined) body.friday = bundle.inputData.friday;
  if (bundle.inputData.saturday !== undefined) body.saturday = bundle.inputData.saturday;
  if (bundle.inputData.sunday !== undefined) body.sunday = bundle.inputData.sunday;

  const response = await z.request({
    method: 'POST',
    url: 'https://leadtime.app/api/public/timetables',
    body,
  });

  return response.data;
};

module.exports = {
  key: 'timetable_create',
  noun: 'Timetable',
  display: {
    label: 'Create Timetable',
    description: 'Creates a new work schedule template.',
  },
  operation: {
    inputFields: [
      {
        key: 'name',
        label: 'Name',
        type: 'string',
        required: true,
        helpText: 'Timetable name (e.g., "Full-time 40h")',
      },
      {
        key: 'monday',
        label: 'Monday Hours',
        type: 'number',
        required: false,
        default: '8',
        helpText: 'Work hours on Monday',
      },
      {
        key: 'tuesday',
        label: 'Tuesday Hours',
        type: 'number',
        required: false,
        default: '8',
        helpText: 'Work hours on Tuesday',
      },
      {
        key: 'wednesday',
        label: 'Wednesday Hours',
        type: 'number',
        required: false,
        default: '8',
        helpText: 'Work hours on Wednesday',
      },
      {
        key: 'thursday',
        label: 'Thursday Hours',
        type: 'number',
        required: false,
        default: '8',
        helpText: 'Work hours on Thursday',
      },
      {
        key: 'friday',
        label: 'Friday Hours',
        type: 'number',
        required: false,
        default: '8',
        helpText: 'Work hours on Friday',
      },
      {
        key: 'saturday',
        label: 'Saturday Hours',
        type: 'number',
        required: false,
        default: '0',
        helpText: 'Work hours on Saturday',
      },
      {
        key: 'sunday',
        label: 'Sunday Hours',
        type: 'number',
        required: false,
        default: '0',
        helpText: 'Work hours on Sunday',
      },
    ],
    perform,
    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      name: 'New Timetable',
      hoursPerWeek: 40,
    },
  },
};

