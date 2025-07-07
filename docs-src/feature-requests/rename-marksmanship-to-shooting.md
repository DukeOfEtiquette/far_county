## Feature Request: Rename Marksmanship to Shooting

**Background:**
The rules and user interface currently refer to the ranged combat skill as "Marksmanship." To maintain consistency with other materials, it should be renamed "Shooting."

**Design Changes:**
Replace every visible reference to "Marksmanship" with "Shooting" across the application, including character sheets, tooltips, and ability descriptions. Update any database field names or constants accordingly.

**Impact:**
Improves clarity by using a more familiar term without altering mechanics.

**API Changes:**
Endpoints or data objects that expose the skill name must use `shooting` instead of `marksmanship`.

**Implementation Details:**
Rename the skill identifier, migrate existing data, and update tests to expect the new field. Search through rules text and documentation to ensure all occurrences are changed.

**Assumptions:**

- Only the name changes; underlying functionality stays the same.
- Existing characters are migrated automatically.

**Evaluation Criteria:**

- "Shooting" appears everywhere "Marksmanship" once did.
- No data is lost during migration and all tests pass.

Status: Completed
