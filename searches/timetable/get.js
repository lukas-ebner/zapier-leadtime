'use strict';

const perform = async (z, bundle) => {
  const response = await z.request({
    url: `https://leadtime.app/api/public/timetables/${bundle.inputData.timetableId}`,
  });

  return [response.data];
};

module.exports = {
  key: 'timetable_get',
  noun: 'Timetable',
  display: {
    label: 'Get Timetable',
    description: 'Gets a single timetable by ID.',
  },
  operation: {
    inputFields: [
      {
        key: 'timetableId',
        label: 'Timetable',
        type: 'string',
        required: true,
        dynamic: 'timetable_list.id.name',
        helpText: 'Select the timetable',
      },
    ],
    perform,
    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      name: 'Full-time 40h',
      hoursPerWeek: 40,
      monday: 8,
      tuesday: 8,
      wednesday: 8,
      thursday: 8,
      friday: 8,
      saturday: 0,
      sunday: 0,
    },
  },
};

