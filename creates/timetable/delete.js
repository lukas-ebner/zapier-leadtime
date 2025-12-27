'use strict';

const perform = async (z, bundle) => {
  const response = await z.request({
    method: 'DELETE',
    url: `https://leadtime.app/api/public/timetables/${bundle.inputData.timetableId}`,
  });

  return response.data || { id: bundle.inputData.timetableId, deleted: true };
};

module.exports = {
  key: 'timetable_delete',
  noun: 'Timetable',
  display: {
    label: 'Delete Timetable',
    description: 'Deletes a timetable.',
  },
  operation: {
    inputFields: [
      {
        key: 'timetableId',
        label: 'Timetable',
        type: 'string',
        required: true,
        dynamic: 'timetable_list.id.name',
        helpText: 'Select the timetable to delete',
      },
    ],
    perform,
    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      deleted: true,
    },
  },
};

