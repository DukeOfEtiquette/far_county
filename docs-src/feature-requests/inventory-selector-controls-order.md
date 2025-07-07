## Feature Request: Inventory Selector Control Order

**Background:**
The `InventorySelector` component currently renders existing `InventoryItems` above the `AddItemControls`. Users expect to add new items before scrolling through the list, so the controls should appear first.

**Design Changes:**
Rearrange the JSX in `InventorySelector.tsx` so that `AddItemControls` is rendered above `InventoryItems`. The layout and styling remain the same.

**Impact:**
Improves usability by surfacing the add interface without scrolling. No functional changes to how items are managed.

**API Changes:**
None.

**Implementation Details:**
Update `InventorySelector.tsx` to move the `AddItemControls` block before `InventoryItems`. Adjust associated tests to reflect the new DOM order.

**Assumptions:**

- Only the render order changes; `AddItemControls` retains existing props and behavior.

**Evaluation Criteria:**

- `AddItemControls` renders above the list of `InventoryItems`.
- All existing tests pass after reordering.
  Status: Completed
