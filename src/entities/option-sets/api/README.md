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
  "fieldErrors": null,
  "error": null
}
```

`data` contains the created or updated record.

### Field Errors

```json
{
  "data": null,
  "fieldErrors": [
    {
      "field": "name_en",
      "code": "DUPLICATE_VALUE"
    }
  ],
  "error": null
}
```

`fieldErrors` contains an array of errors associated with specific form fields.

Multiple field errors can be returned in a single response.

### General Errors

```json
{
  "data": null,
  "fieldErrors": null,
  "error": {
    "code": "NOT_FOUND"
  }
}
```

`error` contains an error that is not associated with a specific form field.

## Error Codes

| Code | Description |
|---|---|
| `VALIDATION_ERROR` | Invalid input data: missing required fields, empty values, incorrect value types, an empty update object, or unknown fields. |
| `DUPLICATE_VALUE` | The field value is already used by another record. |
| `NOT_FOUND` | The record with the specified ID does not exist. Used by `update_option_set`. |
| `DATABASE_ERROR` | A database/RPC execution error handled by the application. It is not returned directly by these SQL functions. |

## Field Errors vs. General Errors

- `fieldErrors` — errors related to specific form fields. These can be displayed next to the corresponding inputs.
- `error` — general operation errors that are not associated with individual fields.

## Operation-Specific Behavior

### Create — `create_option_set`

- All fields (`name_en`, `name_uk`, `name_ru`) are required.
- Values must be non-empty strings.
- Leading and trailing whitespace is removed before saving.
- Duplicate values are checked independently for each field.

### Update — `update_option_set`

- Only provided fields are updated.
- Omitted fields retain their current values.
- An empty object is not allowed.
- Provided values must be non-empty strings.
- Leading and trailing whitespace is removed before saving.
- Duplicate values are checked only for the fields being updated.
- Returns `NOT_FOUND` if the record with the specified ID does not exist.