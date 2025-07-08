## Feature Request: Character Notes

Status: Completed

**Background:**
Players want to record session notes for their characters. Currently the application saves stats and improvements but has no built-in place to track what happens during play.

**Design Changes:**

- Add a new **Notes** tab or section on the character sheet.
- Provide a rich text editor supporting headings, bold, italic, underline, and strikethrough formatting.
- Allow users to create multiple notes and organize them by session or topic.

**Impact:**
This feature lets players document their characters' adventures directly within the app, keeping all relevant information together.

**API Changes:**

- Extend the character data model to store formatted note content for each character.
- Update any export or sync functions to include these notes.

**Implementation Details:**

- Use a lightweight rich text editor component (for example, a Markdown editor) in the frontend.
- Store note content in Markdown or HTML format depending on the chosen editor.
- Provide controls for adding, editing, and deleting notes.

**Assumptions:**

- Notes can be stored as plain text with simple markup; no real-time collaboration is required.
- Existing storage mechanisms can handle the additional data.

**Evaluation Criteria:**

- Users can create and edit rich text notes for each character.
- Notes persist between sessions and appear when the character is loaded.
- Formatting options (headings, bold, italic, underline, strikethrough) work as expected.

Status: Completed
