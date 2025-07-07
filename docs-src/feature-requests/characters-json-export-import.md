## Feature Request: Export and Import Characters via JSON

**Background:**
Users may create multiple characters in the application and want to move them between browsers or devices. Currently there is no way to transfer saved characters other than manually re-creating them.

**Design Changes:**

- Add "Export" and "Import" buttons to the navbar.
- "Export" downloads a JSON file containing the full character list.
- "Import" opens a file selector to choose a JSON file. Characters from that file are appended to the existing list.

**Impact:**
Provides a simple method to back up and transfer characters across browsers, improving usability for players who use multiple devices.

**API Changes:**
None. The feature operates entirely in the client by reading and writing local storage data as JSON.

**Implementation Details:**

- Serialize the characters array from local storage and trigger a file download when clicking "Export".
- Parse the selected JSON on "Import" and merge the characters into local storage.
- Handle invalid JSON with a user-friendly error message.

**Assumptions:**

- Character data can be safely serialized and restored without modification.
- Local storage capacity is sufficient for the expected number of characters.

**Evaluation Criteria:**

- Clicking "Export" downloads a JSON file with all characters.
- Choosing a JSON file with "Import" appends its characters to the current list.
- Characters successfully transfer from one browser to another using these buttons.
- After importing a file the app redirects to the Characters page.
  Status: Completed
