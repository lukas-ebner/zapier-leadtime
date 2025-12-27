'use strict';

// Dynamic field loader for project-specific task types
const getTaskTypes = async (z, bundle) => {
  if (!bundle.inputData.projectId) {
    return [];
  }

  // 1. Get project to find enabled task type IDs
  const projectResponse = await z.request({
    url: `https://leadtime.app/api/public/projects/${bundle.inputData.projectId}`,
  });
  const projectTypeIds = projectResponse.data.taskTypes || [];

  if (projectTypeIds.length === 0) {
    return [];
  }

  // 2. Get all task types
  const typesResponse = await z.request({
    url: 'https://leadtime.app/api/public/tasks/types',
  });
  const typesData = typesResponse.data.items || typesResponse.data || [];

  // 3. Filter to project-specific types
  return typesData
    .filter(type => projectTypeIds.includes(type.id))
    .map(type => ({ id: type.id, name: type.name }));
};

// Dynamic field loader for type-specific statuses
const getTaskStatuses = async (z, bundle) => {
  if (!bundle.inputData.typeId) {
    return [];
  }

  // 1. Get all task types to find status IDs for selected type
  const typesResponse = await z.request({
    url: 'https://leadtime.app/api/public/tasks/types',
  });
  const allTypes = typesResponse.data.items || typesResponse.data || [];
  const selectedType = allTypes.find(t => t.id === bundle.inputData.typeId);
  const typeStatusIds = selectedType?.statuses || [];

  if (typeStatusIds.length === 0) {
    return [];
  }

  // 2. Get all statuses
  const statusesResponse = await z.request({
    url: 'https://leadtime.app/api/public/tasks/statuses',
  });
  const allStatuses = statusesResponse.data.items || statusesResponse.data || [];

  // 3. Filter to type-specific statuses
  return allStatuses
    .filter(status => typeStatusIds.includes(status.id))
    .map(status => ({ id: status.id, name: status.name }));
};

// Dynamic field loader for project users (teams + direct)
const getProjectUsers = async (z, bundle) => {
  if (!bundle.inputData.projectId) {
    return [];
  }

  // 1. Get project to find team IDs and direct user IDs
  const projectResponse = await z.request({
    url: `https://leadtime.app/api/public/projects/${bundle.inputData.projectId}`,
  });
  const projectUserIds = projectResponse.data.users || [];
  const projectTeamIds = projectResponse.data.teams || [];

  const usersMap = new Map();

  // 2. Get users from each team
  for (const teamId of projectTeamIds) {
    try {
      const teamResponse = await z.request({
        url: `https://leadtime.app/api/public/teams/${teamId}`,
      });
      const teamUsers = teamResponse.data.users || [];
      for (const user of teamUsers) {
        usersMap.set(user.id, {
          id: user.id,
          name: `${user.firstName} ${user.lastName}`.trim(),
        });
      }
    } catch (e) {
      // Team might not exist, continue
    }
  }

  // 3. Get workspace users and filter by direct project users
  if (projectUserIds.length > 0) {
    const workspaceResponse = await z.request({
      url: 'https://leadtime.app/api/public/workspace/users',
    });
    const allUsers = workspaceResponse.data.items || workspaceResponse.data || [];
    
    for (const user of allUsers) {
      if (projectUserIds.includes(user.id) && !usersMap.has(user.id)) {
        usersMap.set(user.id, {
          id: user.id,
          name: user.name || `${user.firstName || ''} ${user.lastName || ''}`.trim(),
        });
      }
    }
  }

  return Array.from(usersMap.values()).sort((a, b) => a.name.localeCompare(b.name));
};

const perform = async (z, bundle) => {
  const estimatedTimeMinutes = (bundle.inputData.estimatedTime || 1) * 60;

  const body = {
    title: bundle.inputData.title,
    projectId: bundle.inputData.projectId,
    typeId: bundle.inputData.typeId,
    statusId: bundle.inputData.statusId,
    priority: bundle.inputData.priority || 'Normal',
    description: bundle.inputData.description || '',
    summary: bundle.inputData.summary || '',
    estimatedTime: estimatedTimeMinutes,
    guestAccess: bundle.inputData.guestAccess || false,
  };

  if (bundle.inputData.assignedToId) {
    body.assignedToId = bundle.inputData.assignedToId;
  }
  if (bundle.inputData.accountableId) {
    body.accountableId = bundle.inputData.accountableId;
  }
  if (bundle.inputData.deadline) {
    body.deadline = bundle.inputData.deadline;
  }
  if (bundle.inputData.icon) {
    body.icon = bundle.inputData.icon;
  }
  if (bundle.inputData.isChangeRequest !== undefined) {
    body.isChangeRequest = bundle.inputData.isChangeRequest;
  }

  const response = await z.request({
    method: 'POST',
    url: 'https://leadtime.app/api/public/tasks',
    body,
  });

  return response.data;
};

module.exports = {
  key: 'task_create',
  noun: 'Task',
  
  display: {
    label: 'Create Task',
    description: 'Creates a new task in a Leadtime project.',
  },

  operation: {
    inputFields: [
      // 1. Project (triggers reload of dependent fields)
      {
        key: 'projectId',
        label: 'Project',
        type: 'string',
        required: true,
        dynamic: 'project_list.id.name',
        altersDynamicFields: true,
        helpText: 'Select the project for this task',
      },
      {
        key: 'title',
        label: 'Title',
        type: 'string',
        required: true,
        helpText: 'Task title or name',
      },
      // 2. Type (dependent on Project, triggers reload of Status)
      async function(z, bundle) {
        const types = await getTaskTypes(z, bundle);
        return [{
          key: 'typeId',
          label: 'Type',
          type: 'string',
          required: true,
          choices: types.map(t => ({ value: t.id, label: t.name })),
          altersDynamicFields: true,
          helpText: 'Task type (filtered by project)',
        }];
      },
      // 3. Status (dependent on Type)
      async function(z, bundle) {
        const statuses = await getTaskStatuses(z, bundle);
        return [{
          key: 'statusId',
          label: 'Status',
          type: 'string',
          required: true,
          choices: statuses.map(s => ({ value: s.id, label: s.name })),
          helpText: 'Task status (filtered by type)',
        }];
      },
      {
        key: 'priority',
        label: 'Priority',
        type: 'string',
        choices: ['Low', 'Normal', 'High'],
        default: 'Normal',
        required: true,
        helpText: 'Task priority level',
      },
      {
        key: 'description',
        label: 'Description',
        type: 'text',
        required: false,
        helpText: 'Detailed task description (supports HTML or Markdown)',
      },
      {
        key: 'summary',
        label: 'Summary',
        type: 'string',
        required: false,
        helpText: 'Brief summary of the task',
      },
      {
        key: 'estimatedTime',
        label: 'Estimated Time (Hours)',
        type: 'number',
        default: '1',
        required: false,
        helpText: 'Estimated time to complete in hours',
      },
      {
        key: 'guestAccess',
        label: 'Guest Access',
        type: 'boolean',
        default: 'false',
        required: false,
        helpText: 'Whether organization members can access this task',
      },
      // 4. Assigned To (dependent on Project)
      async function(z, bundle) {
        const users = await getProjectUsers(z, bundle);
        return [{
          key: 'assignedToId',
          label: 'Assigned To',
          type: 'string',
          required: false,
          choices: users.map(u => ({ value: u.id, label: u.name })),
          helpText: 'User to assign this task to (from project teams)',
        }];
      },
      // 5. Accountable (dependent on Project, same users as Assigned To)
      async function(z, bundle) {
        const users = await getProjectUsers(z, bundle);
        return [{
          key: 'accountableId',
          label: 'Accountable',
          type: 'string',
          required: false,
          choices: users.map(u => ({ value: u.id, label: u.name })),
          helpText: 'User accountable for this task (from project teams)',
        }];
      },
      {
        key: 'deadline',
        label: 'Deadline',
        type: 'datetime',
        required: false,
        helpText: 'Task deadline (ISO 8601 format)',
      },
      {
        key: 'icon',
        label: 'Icon',
        type: 'string',
        required: false,
        helpText: 'Task icon identifier (e.g., :rocket:, :bug:)',
      },
      {
        key: 'isChangeRequest',
        label: 'Is Change Request',
        type: 'boolean',
        default: 'false',
        required: false,
        helpText: 'Whether this task is a change request',
      },
    ],
    
    perform,

    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      title: 'Sample Task',
      shortNumber: 42,
      priority: 'Normal',
    },

    outputFields: [
      { key: 'id', label: 'Task ID' },
      { key: 'title', label: 'Title' },
      { key: 'projectId', label: 'Project ID' },
      { key: 'statusId', label: 'Status ID' },
      { key: 'priority', label: 'Priority' },
    ],
  },
};
