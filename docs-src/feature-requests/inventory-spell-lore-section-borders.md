## Feature Request: Inventory, Spell, and Lore Section Borders

**Background:**
The Create character form currently wraps the add controls for inventory items, spells, and lore in a bordered container. However, the corresponding headers and lists display with no surrounding border, making the page feel visually unbalanced.

**Design Changes:**
Wrap each of the following header and list pairs in their own bordered box matching the style of the existing Add controls:

- `InventoryHeading` and `InventoryItems`
- `Spells` heading and `SelectedSpells`
- `LoreHeading` and `LoreList`

**Impact:**
Adds clear separation between sections on the Create screen, improving readability without changing functionality.

**API Changes:**
None.

**Implementation Details:**
Update `CreateCharacterOptions.tsx` so each pair of header and list elements is contained inside a `<div class="space-y-2 border rounded p-2">`. Adjust tests to expect these new wrapper elements.

**Assumptions:**
The border and padding classes are identical to those used for the Add controls container.

**Evaluation Criteria:**

- Inventory, Spells, and Lore sections each appear in a bordered box.
- All unit tests continue to pass after the layout changes.
  Status: Completed
