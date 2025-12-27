'use strict';

const perform = async (z, bundle) => {
  const body = {};

  if (bundle.inputData.name) body.name = bundle.inputData.name;
  if (bundle.inputData.monday !== undefined) body.monday = bundle.inputData.monday;
  if (bundle.inputData.tuesday !== undefined) body.tuesday = bundle.inputData.tuesday;
  if (bundle.inputData.wednesday !== undefined) body.wednesday = bundle.inputData.wednesday;
  if (bundle.inputData.thursday !== undefined) body.thursday = bundle.inputData.thursday;
  if (bundle.inputData.friday !== undefined) body.friday = bundle.inputData.friday;
  if (bundle.inputData.saturday !== undefined) body.saturday = bundle.inputData.saturday;
  if (bundle.inputData.sunday !== undefined) body.sunday = bundle.inputData.sunday;

  const response = await z.request({
    method: 'PATCH',
    url: `https://leadtime.app/api/public/timetables/${bundle.inputData.timetableId}`,
    body,
  });

  return response.data;
};

module.exports = {
  key: 'timetable_update',
  noun: 'Timetable',
  display: {
    label: 'Update Timetable',
    description: 'Updates an existing timetable.',
  },
  operation: {
    inputFields: [
      {
        key: 'timetableId',
        label: 'Timetable',
        type: 'string',
        required: true,
        dynamic: 'timetable_list.id.name',
        helpText: 'Select the timetable to update',
      },
      {
        key: 'name',
        label: 'Name',
        type: 'string',
        required: false,
      },
      {
        key: 'monday',
        label: 'Monday Hours',
        type: 'number',
        required: false,
      },
      {
        key: 'tuesday',
        label: 'Tuesday Hours',
        type: 'number',
        required: false,
      },
      {
        key: 'wednesday',
        label: 'Wednesday Hours',
        type: 'number',
        required: false,
      },
      {
        key: 'thursday',
        label: 'Thursday Hours',
        type: 'number',
        required: false,
      },
      {
        key: 'friday',
        label: 'Friday Hours',
        type: 'number',
        required: false,
      },
      {
        key: 'saturday',
        label: 'Saturday Hours',
        type: 'number',
        required: false,
      },
      {
        key: 'sunday',
        label: 'Sunday Hours',
        type: 'number',
        required: false,
      },
    ],
    perform,
    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      name: 'Updated Timetable',
    },
  },
};

