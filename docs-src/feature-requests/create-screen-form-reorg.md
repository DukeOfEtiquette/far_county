## Feature Request: Create Screen Form Reorganization

**Background:**
The current Create screen presents form fields in a vertical stack. Controls like the class selector and "Random" button occupy separate rows, and the Stats block appears before Inventory, Spells, and Lore. This layout feels disjointed when creating a character.

**Design Changes:**

- Place the "Random" button and class drop-down on the same row. Keep the button's width unchanged and shrink the drop-down just enough to fit alongside it.
- Move the Stats block to the bottom of the screen so Inventory, Spells, and Lore are grouped above it.
- For Inventory, Spells, and Lore, arrange their add controls together in one area with their respective lists stacked underneath.

**Impact:**
A streamlined layout should make the creation process faster and more intuitive for users.

**API Changes:**
None.

**Implementation Details:**

- Update the Create screen layout to use a flexible grid or flexbox arrangement for the class selector and Random button.
- Reorder components so the Stats block renders last.
- Group the add components for Inventory, Spells, and Lore into a shared container with each list displayed below its add section.

**Assumptions:**

- Existing components remain intact; only their positions in the layout change.
- Tailwind utility classes provide the necessary spacing and alignment.

**Evaluation Criteria:**

- The Random button appears next to the class selector without altering its width.
- Inventory, Spells, and Lore display their add controls together with lists underneath.
- The Stats block is positioned at the bottom.

Status: Completed
