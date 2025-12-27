'use strict';

// Dynamic field loader for project-specific task types
const getTaskTypes = async (z, bundle) => {
  if (!bundle.inputData.projectId) {
    return [];
  }

  const projectResponse = await z.request({
    url: `https://leadtime.app/api/public/projects/${bundle.inputData.projectId}`,
  });
  const projectTypeIds = projectResponse.data.taskTypes || [];

  if (projectTypeIds.length === 0) {
    return [];
  }

  const typesResponse = await z.request({
    url: 'https://leadtime.app/api/public/tasks/types',
  });
  const typesData = typesResponse.data.items || typesResponse.data || [];

  return typesData
    .filter(type => projectTypeIds.includes(type.id))
    .map(type => ({ id: type.id, name: type.name }));
};

// Dynamic field loader for type-specific statuses
const getTaskStatuses = async (z, bundle) => {
  if (!bundle.inputData.typeId) {
    return [];
  }

  const typesResponse = await z.request({
    url: 'https://leadtime.app/api/public/tasks/types',
  });
  const allTypes = typesResponse.data.items || typesResponse.data || [];
  const selectedType = allTypes.find(t => t.id === bundle.inputData.typeId);
  const typeStatusIds = selectedType?.statuses || [];

  if (typeStatusIds.length === 0) {
    return [];
  }

  const statusesResponse = await z.request({
    url: 'https://leadtime.app/api/public/tasks/statuses',
  });
  const allStatuses = statusesResponse.data.items || statusesResponse.data || [];

  return allStatuses
    .filter(status => typeStatusIds.includes(status.id))
    .map(status => ({ id: status.id, name: status.name }));
};

// Dynamic field loader for project users (teams + direct)
const getProjectUsers = async (z, bundle) => {
  if (!bundle.inputData.projectId) {
    return [];
  }

  const projectResponse = await z.request({
    url: `https://leadtime.app/api/public/projects/${bundle.inputData.projectId}`,
  });
  const projectUserIds = projectResponse.data.users || [];
  const projectTeamIds = projectResponse.data.teams || [];

  const usersMap = new Map();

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
  const body = {};

  // Only add fields that are set
  if (bundle.inputData.title) body.title = bundle.inputData.title;
  if (bundle.inputData.typeId) body.typeId = bundle.inputData.typeId;
  if (bundle.inputData.statusId) body.statusId = bundle.inputData.statusId;
  if (bundle.inputData.priority) body.priority = bundle.inputData.priority;
  if (bundle.inputData.description) body.description = bundle.inputData.description;
  if (bundle.inputData.summary) body.summary = bundle.inputData.summary;
  if (bundle.inputData.estimatedTime) {
    body.estimatedTime = bundle.inputData.estimatedTime * 60; // Convert hours to minutes
  }
  if (bundle.inputData.guestAccess !== undefined) {
    body.guestAccess = bundle.inputData.guestAccess;
  }
  if (bundle.inputData.assignedToId) body.assignedToId = bundle.inputData.assignedToId;
  if (bundle.inputData.accountableId) body.accountableId = bundle.inputData.accountableId;

  const response = await z.request({
    method: 'PATCH',
    url: `https://leadtime.app/api/public/tasks/${bundle.inputData.taskId}`,
    body,
  });

  return response.data;
};

module.exports = {
  key: 'task_update',
  noun: 'Task',
  
  display: {
    label: 'Update Task',
    description: 'Updates an existing task in Leadtime.',
  },

  operation: {
    inputFields: [
      {
        key: 'taskId',
        label: 'Task ID',
        type: 'string',
        required: true,
        helpText: 'UUID or short number of the task (e.g., "123" or "#123")',
      },
      // Optional: Project ID for context (enables dependent fields)
      {
        key: 'projectId',
        label: 'Project (for context)',
        type: 'string',
        required: false,
        dynamic: 'project_list.id.name',
        altersDynamicFields: true,
        helpText: 'Optionally provide project to enable filtered dropdowns',
      },
      {
        key: 'title',
        label: 'Title',
        type: 'string',
        required: false,
        helpText: 'New title for the task',
      },
      // Type (dependent on Project if provided)
      async function(z, bundle) {
        const types = bundle.inputData.projectId 
          ? await getTaskTypes(z, bundle)
          : [];
        
        return [{
          key: 'typeId',
          label: 'Type',
          type: 'string',
          required: false,
          choices: types.length > 0 
            ? types.map(t => ({ value: t.id, label: t.name }))
            : undefined,
          dynamic: types.length === 0 ? 'task_type_list.id.name' : undefined,
          altersDynamicFields: true,
          helpText: types.length > 0 
            ? 'New task type (filtered by project)'
            : 'New task type',
        }];
      },
      // Status (dependent on Type if provided)
      async function(z, bundle) {
        const statuses = bundle.inputData.typeId 
          ? await getTaskStatuses(z, bundle)
          : [];
        
        return [{
          key: 'statusId',
          label: 'Status',
          type: 'string',
          required: false,
          choices: statuses.length > 0 
            ? statuses.map(s => ({ value: s.id, label: s.name }))
            : undefined,
          dynamic: statuses.length === 0 ? 'task_status_list.id.name' : undefined,
          helpText: statuses.length > 0 
            ? 'New status (filtered by type)'
            : 'New task status',
        }];
      },
      {
        key: 'priority',
        label: 'Priority',
        type: 'string',
        choices: ['Low', 'Normal', 'High'],
        required: false,
        helpText: 'New priority level',
      },
      {
        key: 'description',
        label: 'Description',
        type: 'text',
        required: false,
        helpText: 'New description (supports HTML or Markdown)',
      },
      {
        key: 'summary',
        label: 'Summary',
        type: 'string',
        required: false,
        helpText: 'New summary',
      },
      {
        key: 'estimatedTime',
        label: 'Estimated Time (Hours)',
        type: 'number',
        required: false,
        helpText: 'New estimated time in hours',
      },
      {
        key: 'guestAccess',
        label: 'Guest Access',
        type: 'boolean',
        required: false,
        helpText: 'Update guest access setting',
      },
      // Assigned To (dependent on Project if provided)
      async function(z, bundle) {
        const users = bundle.inputData.projectId 
          ? await getProjectUsers(z, bundle)
          : [];
        
        return [{
          key: 'assignedToId',
          label: 'Assigned To',
          type: 'string',
          required: false,
          choices: users.length > 0 
            ? users.map(u => ({ value: u.id, label: u.name }))
            : undefined,
          dynamic: users.length === 0 ? 'employee_list.id.name' : undefined,
          helpText: users.length > 0 
            ? 'New assignee (from project teams)'
            : 'New assignee',
        }];
      },
      // Accountable (dependent on Project if provided)
      async function(z, bundle) {
        const users = bundle.inputData.projectId 
          ? await getProjectUsers(z, bundle)
          : [];
        
        return [{
          key: 'accountableId',
          label: 'Accountable',
          type: 'string',
          required: false,
          choices: users.length > 0 
            ? users.map(u => ({ value: u.id, label: u.name }))
            : undefined,
          dynamic: users.length === 0 ? 'employee_list.id.name' : undefined,
          helpText: users.length > 0 
            ? 'New accountable user (from project teams)'
            : 'New accountable user',
        }];
      },
    ],
    
    perform,

    sample: {
      id: '123e4567-e89b-12d3-a456-426614174000',
      title: 'Updated Task',
      shortNumber: 42,
      priority: 'High',
    },

    outputFields: [
      { key: 'id', label: 'Task ID' },
      { key: 'title', label: 'Title' },
      { key: 'shortNumber', label: 'Short Number' },
      { key: 'statusId', label: 'Status ID' },
      { key: 'priority', label: 'Priority' },
    ],
  },
};
