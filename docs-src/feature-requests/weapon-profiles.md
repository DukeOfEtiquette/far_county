## Feature Request: Weapon Profiles

Status: Completed

**Background:**
Currently, characters have no standardized way to track weapon bonuses at different ranges. This request introduces Weapon Profiles so players can quickly reference the Point Blank, Close, and Distant bonuses for each weapon.

**Design Changes:**

- Add a "Weapon Bonuses" section to the bottom of each character sheet.
- Display a table listing every weapon and its Point Blank, Close, and Distant bonuses.
- Allow bonuses to be numeric values or "-" when a range is unavailable.

**Impact:**
Providing a centralized view of weapon bonuses improves usability and reduces reference lookups during play.

**API Changes:**

- Extend the weapon data schema to include range bonuses for Point Blank, Close, and Distant ranges.

**Implementation Details:**

- Update the character sheet component to render the "Weapon Bonuses" section.
- Seed the following default weapons and bonuses:
  - Pair of Pistols: +2/+1/+0
  - Rifle: -/+3/+2
  - Shotgun: +4/+0/-4
  - Improvised Weapon: +0/-2/-
- Support future weapons by reading bonus data from the API or static files.

**Assumptions:**

- Existing weapon handling logic can be extended to include range bonuses.
- Character sheets can render additional sections without major layout changes.

**Evaluation Criteria:**

- The character sheet displays a Weapon Bonuses section listing all weapons with their Point Blank, Close, and Distant bonuses.
- Bonuses correctly show numeric values or "-" when unavailable.
