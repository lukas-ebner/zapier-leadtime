'use strict';

const perform = async (z, bundle) => {
  const response = await z.request({
    url: 'https://leadtime.app/api/public/timetables',
  });

  const items = response.data.items || response.data || [];
  return items.map(tt => ({
    id: tt.id,
    name: tt.name,
  }));
};

module.exports = {
  key: 'timetable_list',
  noun: 'Timetable',
  display: {
    label: 'List Timetables',
    description: 'Lists all timetables (for dropdowns).',
    hidden: true,
  },
  operation: {
    perform,
    sample: { id: '123', name: 'Full-time 40h' },
  },
};

