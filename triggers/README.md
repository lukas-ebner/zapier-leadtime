# Hidden Triggers for Dynamic Dropdowns

This folder contains hidden triggers that power dynamic dropdowns in Zapier actions and searches.

## Overview

Hidden triggers are special operations that:
- Are not visible in the Zapier UI as regular triggers
- Provide data for dropdown selections in actions/searches
- Are automatically called when users interact with dynamic fields
- Must return an array of `{id, name}` objects

## Implemented Triggers

### 1. Project List (`project_list`)
- **File:** `project_list.js`
- **Endpoint:** `GET /projects`
- **Purpose:** Powers `projectId` dropdowns
- **Returns:** Array of `{id, name}` for each project

**Used in:**
- Task Create: `projectId` field
- Task Find: `projectId` field

---

### 2. Task Type List (`task_type_list`)
- **File:** `task_type_list.js`
- **Endpoint:** `GET /tasks/types`
- **Purpose:** Powers `typeId` dropdowns
- **Returns:** Array of `{id, name}` for each task type (Feature, Bug, etc.)

**Used in:**
- Task Create: `typeId` field
- Task Update: `typeId` field

---

### 3. Task Status List (`task_status_list`)
- **File:** `task_status_list.js`
- **Endpoint:** `GET /tasks/statuses`
- **Purpose:** Powers `statusId` dropdowns
- **Returns:** Array of `{id, name}` for each status (Open, In Progress, Done, etc.)

**Used in:**
- Task Create: `statusId` field
- Task Update: `statusId` field

---

### 4. Employee List (`employee_list`)
- **File:** `employee_list.js`
- **Endpoint:** `GET /employees`
- **Purpose:** Powers `assignedToId` and `accountableId` dropdowns
- **Returns:** Array of `{id, name}` for each employee

**Used in:**
- Task Create: `assignedToId`, `accountableId` fields
- Task Update: `assignedToId`, `accountableId` fields

---

## Structure

All hidden triggers follow this pattern:

```javascript
module.exports = {
  key: 'resource_list',
  noun: 'Resource',
  
  display: {
    label: 'List Resources',
    description: 'Lists all resources (for dropdowns).',
    hidden: true,  // Critical: hides from Zapier UI
  },
  
  operation: {
    perform: async (z, bundle) => {
      const response = await api.get(z, '/endpoint');
      return response.map(item => ({
        id: item.id,
        name: item.name,
      }));
    },
    
    sample: {
      id: 'uuid-example',
      name: 'Sample Name',
    },
  },
};
```

## Usage in Actions/Searches

To use a hidden trigger in a field, add the `dynamic` property:

```javascript
{
  key: 'projectId',
  label: 'Project',
  type: 'string',
  required: true,
  dynamic: 'project_list.id.name',  // References the trigger
}
```

The format is: `triggerKey.valueField.labelField`

## Registration

Hidden triggers must be registered in `index.js`:

```javascript
triggers: {
  [projectList.key]: projectList,
  [taskTypeList.key]: taskTypeList,
  [taskStatusList.key]: taskStatusList,
  [employeeList.key]: employeeList,
}
```

## API Endpoints

| Trigger | Endpoint | Response Format |
|---------|----------|-----------------|
| project_list | GET /projects | Array of projects |
| task_type_list | GET /tasks/types | Array of task types |
| task_status_list | GET /tasks/statuses | Array of statuses |
| employee_list | GET /employees | Array of employees |

## Testing

Hidden triggers can be tested like regular operations:

```bash
zapier test --grep "trigger"
```

## Notes

- **Hidden Flag:** Always set `display.hidden: true` to prevent showing as a trigger in Zapier
- **Return Format:** Must return array of objects with at least `id` and `name` properties
- **Caching:** Zapier caches dropdown results for performance
- **Error Handling:** API helper automatically handles authentication and errors
- **Name Field:** Employee list constructs name from `firstName` and `lastName` if `name` is not provided

## Troubleshooting

**D005 Error:** "field connects to trigger X, which doesn't exist"
- Ensure trigger is registered in `index.js` under `triggers`
- Verify the trigger key matches the `dynamic` field reference
- Check that the trigger file exports the correct key

**Empty Dropdowns:**
- Verify API endpoint returns data
- Check authentication is working
- Ensure response is mapped to `{id, name}` format

