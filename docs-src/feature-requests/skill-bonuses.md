## Feature Request: Skill Bonuses

Status: Completed

**Background:**
Current skills are stored as percentages, but there is no concept of a "bonus" value derived from those percentages. Derived stats such as HP, Dodge, and Guard would benefit from a standardized bonus based on the tens digit of each skill.

**Design Changes:**

- Define a skill bonus as the value of the tens place for any skill (e.g., 76% yields a bonus of 7).
- Display HP as a base value of 8 plus the character's Grit Bonus.
- Display Dodge as a base value of 0 plus the Agility Bonus.
- Display Guard as a base value of 0 plus the Brawling Bonus.
- Whenever a skill is updated, recalculate affected bonuses and stats.
- Allow users to hover or tap HP, Dodge, and Guard to view their calculation breakdowns just like existing skill tooltips.

**Impact:**
This feature clarifies how derived stats scale as skills improve and gives players immediate feedback on the benefits of increasing a skill.

**API Changes:**
None expected. Bonuses can be calculated on the client using existing skill data.

**Implementation Details:**

- Add utility functions for computing skill bonuses and derived stats.
- Update character sheets to display the bonus values and show hover/tap breakdowns for HP, Dodge, and Guard.
- Ensure changes propagate when skills increase during play sessions.

**Assumptions:**

- Skills continue to be stored as percentages.
- Existing tooltip components can be reused for the new hover/tap breakdowns.

**Evaluation Criteria:**

- Derived stats update automatically as skills change.
- Hovering or tapping HP, Dodge, or Guard shows the base value plus the associated skill bonus.
- Documentation and automated tests cover bonus calculations and UI updates.
