# Task Searches

This module contains task search operations for the Zapier Leadtime integration.

## Implemented Searches

### 1. Find Tasks (`task_find`)
- **File:** `find.js`
- **Method:** GET
- **Endpoint:** `/tasks/bigPicture`
- **Description:** Finds multiple tasks in a Leadtime project

#### Required Fields:
- `projectId` - Project UUID (with dynamic dropdown)

#### Response Handling:
The API returns a complex structure:
```json
{
  "groups": [
    {
      "items": [
        { "id": "...", "title": "Task 1" },
        { "id": "...", "title": "Task 2" }
      ]
    }
  ],
  "stats": { ... }
}
```

The search flattens all tasks from all groups into a single array for Zapier.

#### Use Cases:
- Find all tasks in a project
- List tasks for dropdown selections
- Bulk task operations

---

### 2. Get Task (`task_get`)
- **File:** `get.js`
- **Method:** GET
- **Endpoint:** `/tasks/:taskId`
- **Description:** Gets a single task by ID

#### Required Fields:
- `taskId` - Task UUID or short number (e.g., "123" or "#123")

#### Response Handling:
Returns a single task wrapped in an array (Zapier search requirement).

#### Use Cases:
- Retrieve specific task details
- Verify task exists
- Get task for update operations

---

## Output Fields

Both searches return similar output fields:

| Field | Type | Description |
|-------|------|-------------|
| `id` | string | Task UUID |
| `title` | string | Task title |
| `shortNumber` | integer | Task number (e.g., 42 for #42) |
| `priority` | string | Low, Normal, High, Critical |
| `description` | string | Detailed description (HTML/Markdown) |
| `summary` | string | Brief summary |
| `estimatedTime` | integer | Estimated time in minutes |
| `guestAccess` | boolean | Whether guests can access |
| `deadline` | datetime | Task deadline (ISO 8601) |
| `status__id` | string | Status UUID |
| `status__name` | string | Status name |
| `type__id` | string | Type UUID |
| `type__name` | string | Type name |

Note: Nested fields use `__` (double underscore) separator for Zapier compatibility.

---

## Usage in Zapier

Searches are registered in `index.js` under the `searches` section:

```javascript
searches: {
  [taskFind.key]: taskFind,
  [taskGet.key]: taskGet,
  [projectList.key]: projectList,
}
```

---

## Dynamic Dropdown Support

`task_find` supports dynamic dropdown for:
- `projectId` → Links to `project_list` search

This allows users to select projects from a dropdown in the Zapier UI.

---

## API Reference

Based on the n8n implementation:
- Source: `~/projects/n8n-nodes-leadtime/nodes/Leadtime/Leadtime.node.ts`
- API Docs: https://leadtime.app/api/public/docs
- Endpoint: GET `/tasks/bigPicture` - Returns tasks grouped by status
- Endpoint: GET `/tasks/:taskId` - Returns single task

---

## Testing

Run tests for task searches:
```bash
zapier test --grep "task"
```

---

## Notes

- **bigPicture Endpoint:** Returns tasks organized in groups (by status/type). We flatten this structure.
- **Task IDs:** Can be UUIDs or short numbers. Short numbers can include "#" prefix (e.g., "#123").
- **Array Response:** Both searches return arrays, even `task_get` (single result wrapped in array).
- **Nested Objects:** Status and Type are nested objects. Output fields use `__` separator for Zapier field mapping.

