## Feature Request: Base Stats and Improvements System

**Background:**
Players currently select boosted values for six skills by choosing the 60/50/40 options twice each. These bonuses are merged with any class-specific Favored Stat Bonuses, such as +10% Luck for Adventurers. As more classes are added with different Favored Stat bonuses, the system needs a clear separation between "base stats" (the initial rolled values including the 60/50/40 selections) and the Favored Stat Bonus granted by a class.

**Design Changes:**

- Introduce a distinct "base stats" field that stores the values chosen during character creation.
- Keep Favored Stat Bonuses as a separate modifier that stacks on top of base stats.
- Allow classes to grant multiple Favored Stat bonuses (e.g., +10% Luck, +20% Grit, +5% Might).
- Create an Improvements Table that lists all special improvements and the classes that start with them. Some classes may begin with more than one ability, and improvements may be shared across classes.
- Add a dedicated Improvements page similar to the SpellTable with sortable and filterable columns.

**Impact:**
Clarifies how class bonuses interact with rolled stats and enables new classes to define multiple favored stats. The Improvements Table improves visibility of unique class powers and lays the groundwork for features that allow improvements to teach spells, boost stats, or provide one-time benefits.

**API Changes:**
Add new data structures for base stats, favored stat bonuses, and improvements. Expose endpoints for listing improvements and retrieving which classes start with them.

**Implementation Details:**

- Update character generation logic to store rolled values as base stats before applying class modifiers.
- Display base stats and class bonuses separately on the character sheet.
- Design the Improvements Table with sortable headers and filters, mirroring the existing SpellTable implementation.
- Seed initial improvements and map them to starting classes in the database or static data files.

**Assumptions:**

- Existing stat fields can be expanded to distinguish base stats from class bonuses.
- The SpellTable component can be reused or extended for the Improvements page.

**Evaluation Criteria:**

- Players can roll and view base stats independent of class bonuses.
- Selecting a class correctly stacks Favored Stat Bonuses on top of base stats.
- The Improvements page lists all improvements with sortable columns and filters by class or effect.
- New classes with multiple Favored Stat bonuses function correctly.

Status: Completed
