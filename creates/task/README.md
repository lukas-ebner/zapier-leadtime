# Task Actions

This module contains all task-related actions for the Zapier Leadtime integration.

## Implemented Actions

### 1. Create Task (`task_create`)
- **File:** `create.js`
- **Method:** POST
- **Endpoint:** `/tasks`
- **Description:** Creates a new task in a Leadtime project

#### Required Fields:
- `title` - Task title
- `projectId` - Project UUID
- `typeId` - Task type UUID
- `statusId` - Task status UUID

#### Optional Fields:
- `priority` - Low, Normal, High, Critical (default: Normal)
- `description` - HTML/Markdown description
- `summary` - Brief summary
- `estimatedTime` - Hours (converted to minutes internally)
- `assignedToId` - Assignee user UUID
- `accountableId` - Accountable user UUID
- `guestAccess` - Boolean (default: false)

#### Special Handling:
- `estimatedTime` is converted from hours to minutes before sending to API

---

### 2. Update Task (`task_update`)
- **File:** `update.js`
- **Method:** PATCH
- **Endpoint:** `/tasks/:taskId`
- **Description:** Updates an existing task

#### Required Fields:
- `taskId` - Task UUID or short number (e.g., "123" or "#123")

#### Optional Fields:
All fields from Create Task except `projectId` (tasks can't be moved between projects via update)

#### Special Handling:
- Only fields that are provided will be updated (partial update)
- Empty/null values are not sent to the API

---

### 3. Delete Task (`task_delete`)
- **File:** `delete.js`
- **Method:** DELETE
- **Endpoint:** `/tasks/:taskId`
- **Description:** Deletes a task from Leadtime

#### Required Fields:
- `taskId` - Task UUID or short number to delete

#### Response:
Returns either the deleted task object or `{ id: taskId, deleted: true }`

---

## Usage in Zapier

All actions are registered in `index.js` under the `creates` section:

```javascript
creates: {
  [taskCreate.key]: taskCreate,
  [taskUpdate.key]: taskUpdate,
  [taskDelete.key]: taskDelete,
}
```

## Dynamic Dropdowns

The following fields support dynamic dropdowns (if corresponding searches are implemented):

- `projectId` → `project_list`
- `typeId` → `task_type_list`
- `statusId` → `task_status_list`
- `assignedToId` → `employee_list`
- `accountableId` → `employee_list`

## API Reference

Based on the n8n implementation:
- Source: `~/projects/n8n-nodes-leadtime/nodes/Leadtime/Leadtime.node.ts`
- API Docs: https://leadtime.app/api/public/docs

## Testing

Run tests for task actions:
```bash
zapier test --grep "task"
```

## Notes

- Time conversion: User input in hours → API expects minutes
- Task IDs can be UUIDs or short numbers (e.g., "#123")
- All requests use Bearer Token authentication (handled by middleware)

