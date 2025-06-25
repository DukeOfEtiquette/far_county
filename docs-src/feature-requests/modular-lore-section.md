## Feature Request: Modular Lore Section

**Background:**
The `LoreSection` component currently manages input and display in a single file, unlike `InventorySelector` and `SpellSelector` which compose smaller pieces. This makes the lore UI harder to extend and test.

**Design Changes:**

- Break `LoreSection` into dedicated components such as `LoreInput`, `LoreHeading`, and reuse the existing `LoreList`.
- Introduce a small state hook (e.g., `useLoreState`) to handle the input text and add/remove logic.
- Keep `LoreSection` as a wrapper that composes these parts, mirroring the pattern in `InventorySelector` and `SpellSelector`.

**Impact:**
Improves maintainability and consistency across selectors. It also allows for future features like editing or deleting lore items without bloating a single component.

**API Changes:**
None. `LoreSection` will still accept `lore`, `loreInput`, and callback props so existing code remains compatible.

**Implementation Details:**

- Create `useLoreState` that returns `loreInput`, `setLoreInput`, `addLore`, and `removeLore` if needed.
- Build `LoreInput` to render the text input and Add button.
- Compose `LoreSection` using `LoreHeading`, `LoreList`, and `LoreInput` similar to how `InventorySelector` composes subcomponents.
- Add unit tests for each new component.

**Assumptions:**

- Theme utilities (`textClasses`, `bgClasses`) are sufficient for the new components.
- `LoreList` already covers list display, so only the input and heading require new components.

**Evaluation Criteria:**

- Refactored components render the same UI and behavior as before.
- New unit tests cover the hook and individual components.
- Existing tests continue to pass.
  \nStatus: Completed
