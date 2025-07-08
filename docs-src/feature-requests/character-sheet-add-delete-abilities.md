## Feature Request: Character Sheet Improvement Management

**Background:**
After a character has been created, players may gain new improvements or lose existing ones during play. The current Character Sheet only displays starting improvements with no way to modify them afterward.

**Design Changes:**

- Add controls on the Character Sheet to add and remove improvements, matching the interface used for Inventory, Spells, and Lore.
- Display the list of current improvements in a bordered section with an add form and delete buttons for each entry.

**Impact:**
Allows characters to evolve over time by keeping their ability list accurate. Aligns ability management with other character sheet sections for a consistent user experience.

**API Changes:**
None, assuming improvements are stored alongside other character fields.

**Implementation Details:**

- Create an `ImprovementSelector` component similar to `InventorySelector` that manages an array of improvements in state.
- Update the Character Sheet to render this component and persist ability changes to local storage or the backend.

**Assumptions:**

- Improvements are simple string entries without additional metadata.
- Existing storage utilities can persist the updated ability list.

**Evaluation Criteria:**

- Players can add new improvements and delete existing ones on the Character Sheet.
- Improvement changes persist when reloading the Character Sheet.

Status: Completed
