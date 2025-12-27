'use strict';

const perform = async (z, bundle) => {
  const response = await z.request({
    url: 'https://leadtime.app/api/public/timetables',
  });

  const items = response.data.items || response.data || [];
  return items;
};

module.exports = {
  key: 'timetable_find',
  noun: 'Timetable',
  display: {
    label: 'Find Timetables',
    description: 'Finds all work schedule templates.',
  },
  operation: {
    inputFields: [
      {
        key: 'limit',
        label: 'Limit',
        type: 'integer',
        required: false,
        helpText: 'Maximum number of timetables to return',
      },
    ],
    perform,
    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      name: 'Full-time 40h',
      hoursPerWeek: 40,
    },
  },
};

