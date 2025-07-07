## Feature Request: Clear Button on Create Form

**Background:**
Currently the Create character form offers a "Random" button to autofill values but lacks an easy way to reset everything back to the starting state. Users must refresh the page or manually clear each field and list.

**Design Changes:**

- Add a new "Clear" button that resets the form to its default values and empties all inventory, spell, and lore lists.
- Position this button on the same row as the existing "Random" button.
- Give both buttons equal width so the row spans the full width of the form.
- Move the class drop-down picker onto its own row below the buttons, and make it span the full form width.

**Impact:**
Provides a quick way to start over during character creation, improving usability and testing workflows. Layout adjustments ensure controls remain tidy on all screen sizes.

**API Changes:**
None.

**Implementation Details:**

- Update the Create page layout so the Random and Clear buttons share a flex container with two equal columns.
- Introduce handler logic to reset all form state and clear list data when Clear is pressed.
- Ensure the class picker renders on a new full-width row below the button row.

**Assumptions:**

- Existing state hooks expose functions to reset values or can be extended easily.
- Tailwind utility classes provide the necessary responsive layout.

**Evaluation Criteria:**

- Clicking Clear restores the form to its initial state and empties inventory, spells, and lore lists.
- Random and Clear buttons display side by side and together fill the width of the form.
- The class picker occupies its own row across the full width of the form.

Status: Completed
