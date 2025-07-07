## Feature Request: Right-Justified Navbar Logo

**Background:**
On desktop screens the navigation bar displays a series of text buttons followed by the logo button. The current layout keeps all buttons together, so the logo sits directly next to the last text item.

**Design Changes:**

- Keep all text navigation buttons left-aligned.
- Push the logo button to the far right edge of the bar on desktop using responsive utility classes.
- Maintain existing layout for mobile breakpoints where the navigation collapses or stacks.

**Impact:**
Provides a cleaner visual balance on large screens without affecting functionality.

**API Changes:**
None.

**Implementation Details:**

- Update the Navbar component to give the logo button an `ml-auto` class or equivalent in its container.
- Apply the alignment only at the `md` breakpoint and above so mobile remains unchanged.

**Assumptions:**

- The logo button already exists as the final navigation item.
- Tailwind CSS utilities are available for responsive flexbox alignment.

**Evaluation Criteria:**

- On desktop, text items are left-aligned while the logo sits flush against the right edge.
- Mobile layout behaves exactly as before.
  Status: Completed
