# Dynamic (Dependent) Dropdowns

This document explains the dependent dropdown implementation in Task Create/Update actions.

## Overview

Dynamic fields provide context-aware dropdowns that filter options based on previously selected values. This creates a better UX by only showing relevant choices.

## Cascade Flow

```
Project Selection
    ↓
    ├─→ Task Types (filtered by project)
    │       ↓
    │       └─→ Task Statuses (filtered by type)
    │
    └─→ Users (filtered by project teams + direct users)
            ↓
            ├─→ Assigned To
            └─→ Accountable
```

## Implementation Pattern

### 1. Helper Functions

Three async functions fetch and filter data:

```javascript
const getTaskTypes = async (z, bundle) => {
  // 1. Get project to find enabled type IDs
  // 2. Get all types
  // 3. Filter types by project.taskTypes
  return filteredTypes;
};

const getTaskStatuses = async (z, bundle) => {
  // 1. Get all types to find selected type's statuses
  // 2. Get all statuses
  // 3. Filter statuses by type.statuses
  return filteredStatuses;
};

const getProjectUsers = async (z, bundle) => {
  // 1. Get project to find team IDs and user IDs
  // 2. Get users from each team
  // 3. Get direct project users
  // 4. Merge and deduplicate
  return sortedUsers;
};
```

### 2. Input Fields Structure

Mix of static fields and async functions:

```javascript
inputFields: [
  // Static field with altersDynamicFields
  {
    key: 'projectId',
    dynamic: 'project_list.id.name',
    altersDynamicFields: true,  // Triggers reload
  },
  
  // Dynamic field as async function
  async function(z, bundle) {
    const choices = await getTaskTypes(z, bundle);
    return [{
      key: 'typeId',
      choices: choices.map(t => ({ value: t.id, label: t.name })),
      altersDynamicFields: true,  // Triggers next level
    }];
  },
  
  // Another level of dependency
  async function(z, bundle) {
    const choices = await getTaskStatuses(z, bundle);
    return [{
      key: 'statusId',
      choices: choices.map(s => ({ value: s.id, label: s.name })),
    }];
  },
]
```

## API Endpoints Used

| Purpose | Endpoint | Returns |
|---------|----------|---------|
| Project Info | GET /projects/:id | taskTypes, teams, users |
| Team Users | GET /teams/:id | users array |
| Workspace Users | GET /workspace/users | all users |
| All Types | GET /tasks/types | all task types |
| All Statuses | GET /tasks/statuses | all statuses |

## Key Features

### 1. Filtering Logic

**Task Types:**
- API returns: Project with `taskTypes: ["uuid1", "uuid2"]`
- Filter: Show only types whose ID is in project.taskTypes

**Task Statuses:**
- API returns: Type with `statuses: ["uuid1", "uuid2"]`
- Filter: Show only statuses whose ID is in type.statuses

**Users:**
- Collect from two sources:
  - Project teams (via team.users)
  - Direct project users (via project.users)
- Deduplicate by ID
- Sort alphabetically by name

### 2. Fallback Behavior

In `update.js`, fields support both dynamic and static modes:

```javascript
async function(z, bundle) {
  const types = bundle.inputData.projectId 
    ? await getTaskTypes(z, bundle)  // Dynamic if project provided
    : [];
  
  return [{
    key: 'typeId',
    choices: types.length > 0 ? types.map(...) : undefined,
    dynamic: types.length === 0 ? 'task_type_list.id.name' : undefined,
    // Falls back to static trigger if no project
  }];
}
```

### 3. Error Handling

- Empty arrays returned if dependencies missing
- Try-catch for team requests (team might not exist)
- Null-safe operators (`?.`) throughout
- Graceful degradation to empty choices

## Performance Considerations

### Caching
- Zapier caches dropdown results per user session
- Helper functions called only when dependencies change
- Multiple fields can reuse same API call (e.g., assignedTo + accountable)

### API Calls
Each dropdown level triggers API calls:
- **Level 1 (Project):** 1 call (project list trigger)
- **Level 2 (Type):** 2 calls (project + types)
- **Level 3 (Status):** 2 calls (types + statuses)
- **Users:** 2-5+ calls (project + teams + workspace)

## Testing

### Manual Test Flow

1. **Create Task:**
   - Select Project → wait for dropdowns to load
   - Verify Type shows < 10 options (project-specific)
   - Select Type → wait for Status to load
   - Verify Status shows < 10 options (type-specific)
   - Verify Users show project team members only

2. **Update Task:**
   - WITH projectId:
     - Verify filtered dropdowns like Create
   - WITHOUT projectId:
     - Verify fallback to global dropdowns (all types/statuses/users)

## Debugging

### Common Issues

**Empty Dropdowns:**
- Check if project has taskTypes configured
- Verify API returns expected structure (items array)
- Check console for API errors

**All Options Showing:**
- Verify `altersDynamicFields: true` is set
- Check if helper function is being called (add logs)
- Ensure projectId/typeId is in bundle.inputData

**Slow Loading:**
- Normal for first load (multiple API calls)
- Check if API responses are paginated correctly
- Consider caching optimization

## Future Improvements

1. **Client-side Caching:**
   - Cache project/type/status data in bundle storage
   - Reduce redundant API calls

2. **Batch Requests:**
   - Fetch multiple teams in parallel
   - Use Promise.all for team user requests

3. **Search Support:**
   - Add quickSearch for large user lists
   - Implement type-ahead for types/statuses

4. **Fallback Messages:**
   - Show helpful text when dropdowns are empty
   - Guide user to configure project settings

## References

- [Zapier Dynamic Fields Docs](https://github.com/zapier/zapier-platform/blob/main/packages/cli/README.md#dynamic-dropdowns)
- [altersDynamicFields](https://github.com/zapier/zapier-platform/blob/main/packages/schema/docs/build/schema.md#fieldschema)
- Leadtime API Docs: https://leadtime.app/api/public/docs

