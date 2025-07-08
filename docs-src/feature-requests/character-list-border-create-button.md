## Feature Request: Character List Border and Create Shortcut

**Background:**
The home screen displays all saved characters in a simple unadorned list. On larger screens the list blends into the rest of the page, and creating a new character requires navigating to the separate Create page via the navbar.

**Design Changes:**

- Wrap the entire character list in a bordered box to visually separate it from the detail pane.
- On desktop breakpoints (`md` and up), display a "Create" or "+" button as the first item of the list. This button should match the styling of other list entries and link to `/create`.
- Mobile layouts remain unchanged; the button only appears on wider screens.

**Impact:**
Adds clearer structure to the home page and offers a quick way to create a character on desktop.

**API Changes:**
None.

**Implementation Details:**

- Update `CharactersListPane` to include a surrounding `<div class="border rounded p-2 space-y-4">` for the character list.
- Add a conditional list item rendered only on desktop using `md:flex` that navigates to the Create page using React Router's `Link` component.
- Provide unit tests verifying the border container and the presence of the Create shortcut on desktop.

**Assumptions:**

- Existing list and navigation logic remain untouched.
- Theme classes for borders match those used elsewhere in the app.

**Evaluation Criteria:**

- The character list appears inside a bordered container.
- A Create/"+" button shows as the first list item on desktop and links to `/create`.

Status: Completed
