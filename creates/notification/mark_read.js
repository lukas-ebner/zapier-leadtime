'use strict';

const perform = async (z, bundle) => {
  const response = await z.request({
    method: 'POST',
    url: `https://leadtime.app/api/public/notifications/${bundle.inputData.notificationId}/read`,
  });

  return response.data || { id: bundle.inputData.notificationId, read: true };
};

module.exports = {
  key: 'notification_mark_read',
  noun: 'Notification',
  display: {
    label: 'Mark Notification as Read',
    description: 'Marks a notification as read.',
  },
  operation: {
    inputFields: [
      {
        key: 'notificationId',
        label: 'Notification ID',
        type: 'string',
        required: true,
        helpText: 'UUID of the notification',
      },
    ],
    perform,
    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      read: true,
    },
  },
};

