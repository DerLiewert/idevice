# Option Sets API

## RPC Functions

The following Supabase RPC functions use the response structure described below:

- `supabase.rpc("create_option_set")` — creates an option set.
- `supabase.rpc("update_option_set")` — updates an existing option set.

## Response Structure

Both functions return a JSON object with the same structure.

### Success

```json
{
  "data": {
    "id": 1,
    "name_en": "Storage",
    "name_uk": "Пам'ять",
    "name_ru": "Память"
  },
  "errors": null,
  "error": null
}
```

`data` contains the created or updated record.

### Key Errors

```json
{
  "data": null,
  "errors": [
    {
      "key": "name_en",
      "code": "DUPLICATE_VALUE"
    }
  ],
  "error": null
}
```

`errors` contains an array of errors associated with specific JSON keys.

Multiple key errors can be returned in a single response.

### General Errors

```json
{
  "data": null,
  "errors": null,
  "error": {
    "code": "NOT_FOUND"
  }
}
```

`error` contains an error that is not associated with a specific JSON key.

## Error Codes

### Key Errors (`errors`)

| Code              | Description                                                            |
| ----------------- | ---------------------------------------------------------------------- |
| `REQUIRED`        | A required value is missing, `null`, or an empty string.               |
| `INVALID_VALUE`   | The value has an incorrect type or does not meet the validation rules. |
| `DUPLICATE_VALUE` | The value is already used by another record.                           |

### General Errors (`error`)

| Code               | Description                                                                                                    |
| ------------------ | -------------------------------------------------------------------------------------------------------------- |
| `VALIDATION_ERROR` | Invalid JSON input, an empty update object, or unknown fields.                                                 |
| `NOT_FOUND`        | The record with the specified ID does not exist. Used by `update_option_set`.                                  |
| `DATABASE_ERROR`   | A database/RPC execution error handled by the application. It is not returned directly by these SQL functions. |

## Key Errors vs. General Errors

- `errors` — errors associated with specific JSON keys. These can be mapped to the corresponding form fields.
- `error` — general operation errors that are not associated with individual keys.

## Operation-Specific Behavior

### Create — `create_option_set`

- Accepts a single JSON object through `p_data`.
- All fields (`name_en`, `name_uk`, `name_ru`) are required.
- Missing fields, `null` values, and empty strings return `REQUIRED`.
- Values must be strings.
- Leading and trailing whitespace is removed before saving.
- Values must be unique, regardless of letter case and leading or trailing whitespace.
- Duplicate values are checked independently for each field.
- Unknown fields are not allowed.

### Update — `update_option_set`

- Accepts the record ID through `p_id` and changes through `p_changes`.
- `p_changes` must be a non-empty JSON object.
- Only provided fields are updated.
- Omitted fields retain their current values.
- Provided values must be non-empty strings.
- `null`, empty strings, and strings containing only whitespace are not allowed.
- Leading and trailing whitespace is removed before saving.
- Values must be unique, regardless of letter case and leading or trailing whitespace.
- Duplicate values are checked only for the fields being updated.
- Unknown fields are not allowed.
- The target record is locked using `FOR UPDATE` during the update operation.
- Returns `NOT_FOUND` if the record with the specified ID does not exist.
