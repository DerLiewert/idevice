# Options API

## RPC Functions

The following Supabase RPC functions use the response structure described below:

- `supabase.rpc("create_option")` — creates an option.
- `supabase.rpc("update_option")` — updates an existing option.

## Response Structure

Both functions return a JSON object with the same structure.

### Success

```json
{
  "data": {
    "id": 1,
    "option_set_id": 1,
    "name_en": "Black",
    "name_uk": "Чорний",
    "name_ru": "Черный",
    "value": "black",
    "sort_order": 0,
    "hex": "#000000"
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

| Code | Description |
|---|---|
| `REQUIRED` | A required value is missing, `null`, or an empty string. |
| `INVALID_VALUE` | The value has an incorrect type, format, or does not meet the validation rules. |
| `DUPLICATE_VALUE` | The value is already used by another record within the target option set. |
| `NOT_FOUND` | The specified `option_set_id` does not correspond to an existing option set. |

### General Errors (`error`)

| Code | Description |
|---|---|
| `VALIDATION_ERROR` | Invalid JSON input, an empty update object, unknown fields, or an invalid operation parameter. |
| `NOT_FOUND` | The record with the specified ID does not exist. Used by `update_option`. |
| `DATABASE_ERROR` | A database/RPC execution error handled by the application. It is not returned directly by these SQL functions. |

## Key Errors vs. General Errors

- `errors` — errors associated with specific JSON keys. These can be mapped to the corresponding form fields.
- `error` — general operation errors that are not associated with individual keys.

Key errors and general errors are returned independently.

## Operation-Specific Behavior

### Create — `create_option`

- Accepts the option set ID through `p_option_set_id` and the option data through `p_data`.
- `p_option_set_id` must be a positive integer corresponding to an existing option set.
- Required fields: `name_en`, `name_uk`, `name_ru`, and `value`.
- Missing fields, `null` values, and empty strings in required fields return `REQUIRED`.
- Required field values must be strings.
- Leading and trailing whitespace is removed before saving.
- `name_en`, `name_uk`, `name_ru`, and `value` must be unique within the specified option set, regardless of letter case and leading or trailing whitespace.
- Identical values are allowed across different option sets.
- `sort_order` is optional and defaults to `0` when omitted. If provided, it must be an integer.
- If `p_option_set_id = 1`, `hex` is required and must match the `#RRGGBB` format.
- If `p_option_set_id <> 1`, `hex` must be omitted or set to `null`.
- HEX values do not need to be unique.
- Unknown fields are not allowed.

### Update — `update_option`

- Accepts the record ID through `p_id` and changes through `p_changes`.
- `p_changes` must be a non-empty JSON object.
- At least one field must be provided for updating.
- Supported fields: `option_set_id`, `name_en`, `name_uk`, `name_ru`, `value`, `sort_order`, and `hex`.
- Only provided fields are updated.
- Omitted fields retain their current values.
- Required string fields cannot be `null`, empty, or contain only whitespace.
- Leading and trailing whitespace is removed before saving.
- `option_set_id` must be a positive integer corresponding to an existing option set.
- `name_en`, `name_uk`, `name_ru`, and `value` must be unique within the target option set, regardless of letter case and leading or trailing whitespace.
- If `option_set_id` remains unchanged, duplicate checks are performed only for the fields being updated.
- If `option_set_id` changes, all four fields are checked for duplicates within the target option set.
- `sort_order` must be an integer within the PostgreSQL `integer` range.
- If the target `option_set_id = 1`, `hex` is required and must match the `#RRGGBB` format.
- When moving an option to the color option set (`option_set_id = 1`), a new `hex` value must be provided if the option does not already have one.
- If the target `option_set_id <> 1`, `hex` must be `null`.
- When moving an option out of the color option set, `hex: null` must be explicitly provided.
- HEX values do not need to be unique.
- Unknown fields are not allowed.
- Returns `NOT_FOUND` if the record with the specified `p_id` does not exist.
- The target record is locked using `FOR UPDATE` during the update operation.