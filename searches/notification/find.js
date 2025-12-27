'use strict';

const perform = async (z, bundle) => {
  const params = {
    page: 1,
    pageSize: 100,
  };

  if (bundle.inputData.unreadOnly) {
    params.unreadOnly = bundle.inputData.unreadOnly;
  }

  const response = await z.request({
    url: 'https://leadtime.app/api/public/notifications',
    params,
  });

  const items = response.data.items || response.data || [];
  return items;
};

module.exports = {
  key: 'notification_find',
  noun: 'Notification',
  display: {
    label: 'Find Notifications',
    description: 'Finds notifications for the current user.',
  },
  operation: {
    inputFields: [
      {
        key: 'unreadOnly',
        label: 'Unread Only',
        type: 'boolean',
        required: false,
        default: 'false',
        helpText: 'Only return unread notifications',
      },
    ],
    perform,
    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      type: 'task_assigned',
      message: 'You have been assigned to a task',
      read: false,
      createdAt: '2025-01-01T10:00:00Z',
    },
  },
};

