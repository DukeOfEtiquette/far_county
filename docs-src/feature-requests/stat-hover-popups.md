## Feature Request: Hover Stat Breakdown

**Background:**
Currently the character sheet lists "Base Stats" in a bullet list. Players would like to see how each stat value is calculated when hovering over a stat name. The breakdown should be dynamic so only relevant modifiers appear.

**Design Changes:**

- Replace the bullet list display with stat names that show a tooltip or pop up when hovered.
- The pop up should show a formula such as `{base_stat} + {favored_stat} = {stat}`.
- If a stat only uses a base value, the pop up should simply show that value without extra `+ 0` parts.

**Impact:**
Improves clarity about how final stats are derived without cluttering the interface. Users can quickly verify which bonuses apply.

**API Changes:**
None.

**Implementation Details:**

- Update the stat display component to show a tooltip on hover.
- Calculate the displayed formula dynamically based on which bonuses are present.
- Write unit tests to ensure the tooltip renders correctly for stats with and without modifiers.

**Assumptions:**

- Base stats and favored stat bonuses are already stored separately.

**Evaluation Criteria:**

- Hovering over a stat reveals a breakdown of its calculation.
- The formula only displays the parts actually used (e.g., just `{stat}` if no modifiers apply).
- All tests pass.

Status: Completed
