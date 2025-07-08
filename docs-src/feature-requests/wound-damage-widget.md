## Feature Request: Wound and Damage Widgets

**Background:**
The current `WoundDamageControls` component displays four separate buttons (`-1 Wound`, `+1 Wound`, `-1 Damage`, `+1 Damage`) in a single row. This layout mixes the controls together and makes it less clear which buttons affect wounds versus damage.

**Design Changes:**

- Replace the four-button row with two small widgets: one for **Wound** and one for **Damage**.
- Each widget shows a title label along with `+` and `-` buttons to increment or decrement the respective value.
- Arrange the widgets side-by-side on wide screens or stacked vertically on narrow screens to maintain responsiveness.

**Impact:**
Grouping the controls improves clarity when adjusting a character's status and better matches common UI patterns.

**API Changes:**
None.

**Implementation Details:**

- Refactor `WoundDamageControls.tsx` to render two grouped controls instead of four individual buttons.
- Apply styling so each group is visually distinct and responsive.
- Update unit tests in `WoundDamageControls.test.tsx` and `CharacterSheet.test.tsx` to use the new buttons and headings.

**Assumptions:**

- Button callbacks (`onAddWound`, `onHealWound`, `onAddDamage`, `onHealDamage`) remain unchanged.
- Theme classes continue to provide consistent styles.

**Evaluation Criteria:**

- Two widgets labeled "Wound" and "Damage" each provide `+` and `-` controls.
- Tests confirm that clicking these controls invokes the correct callbacks.
  Status: Completed
