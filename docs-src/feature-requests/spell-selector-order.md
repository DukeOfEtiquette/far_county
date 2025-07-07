## Feature Request: Spell Selector Order

**Background:**
The SpellSelector currently renders the selected spells list above the controls used to add new spells. This ordering can be unintuitive because players typically choose spells before reviewing the list.

**Design Changes:**
Render the SpellPicker component before the SelectedSpells list. Styling and spacing should remain consistent with the existing layout.

**Impact:**
This minor adjustment improves the flow of selecting spells without affecting other functionality.

**API Changes:**
None.

**Implementation Details:**
Update `SpellSelector.tsx` so `SpellPicker` appears above `SelectedSpells`. Adjust unit tests to reflect the new layout.

**Assumptions:**

- The individual SpellPicker and SelectedSpells components do not change.

**Evaluation Criteria:**

- SpellPicker is displayed first in the SpellSelector.
- Existing tests continue to pass.
  Status: Completed
