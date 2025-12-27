'use strict';

const perform = async (z, bundle) => {
  const response = await z.request({
    method: 'POST',
    url: 'https://leadtime.app/api/public/notifications/read-all',
  });

  return response.data || { success: true, message: 'All notifications marked as read' };
};

module.exports = {
  key: 'notification_mark_all_read',
  noun: 'Notification',
  display: {
    label: 'Mark All Notifications as Read',
    description: 'Marks all notifications as read.',
  },
  operation: {
    inputFields: [
      {
        key: 'confirm',
        label: 'Confirm',
        type: 'boolean',
        required: false,
        default: 'true',
        helpText: 'Confirm marking all notifications as read',
      },
    ],
    perform,
    sample: {
      success: true,
      message: 'All notifications marked as read',
    },
  },
};

