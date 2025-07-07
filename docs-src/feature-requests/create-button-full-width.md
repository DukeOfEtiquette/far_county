## Feature Request: Full-Width Create Button

**Background:**
The bottom section of the Create form contains a "Create" button that currently only fits its content width. On mobile screens especially, this makes the button less noticeable and harder to tap.

**Design Changes:**

- Expand the bottom "Create" button to span the entire width of the form.
- Maintain existing spacing and rounded corners so the button still matches the design theme.

**Impact:**
A full-width button gives clearer focus to the final action and improves usability on smaller screens.

**API Changes:**
None.

**Implementation Details:**

- Update the `Randomizer` component so that when only the Create button is shown, it uses a `w-full` width class.
- Ensure the button occupies the full width regardless of the active theme.

**Assumptions:**

- Only the bottom Create button should expand; other Randomizer instances remain unchanged.

**Evaluation Criteria:**

- The Create button spans the entire width on the Create form across screen sizes.
- No other buttons are affected.
  Status: Completed
