## Feature Request: Experienced Adventurer Class

**Background:**
The game currently offers several starting classes, each with predefined favored stats and improvements. This request introduces a new class called the **Experienced Adventurer** that grants unique bonuses and improvements geared toward seasoned characters.

**Design Changes:**

- Add "Experienced Adventurer" to the list of selectable classes.
- At character creation, allow the player to choose one Favored Skill for this class. This selection grants +5% to that skill in addition to +15% Luck.
- Include the following improvements on the class card:
  - **Cheat Death**: When you would die, cross off this ability then flip a coin. On heads, you survive.
  - **Cheat Danger**: When you fail a save, you may cross off this ability then flip a coin. On heads, you succeed instead.
  - **Resilience**: Gain 1 HP (maximum 30).
  - **Expertise**: The first time you take this special, choose a Skill. Gain +10% to that skill (maximum +30%).

**Impact:**
Provides an advanced class option for players seeking greater survivability and customization. It introduces one-time improvements that require tracking and a Favored Skill choice during creation.

**API Changes:**

- Extend the classes data schema to include the Experienced Adventurer entry and its improvements.
- Ensure the API supports specifying a Favored Skill choice when creating a character with this class.

**Implementation Details:**

- Update the character creation form to present a Favored Skill selector when this class is chosen.
- Add logic for tracking crossed-off improvements such as Cheat Death and Cheat Danger.
- Seed the new class and improvements in the database or static data files.

**Assumptions:**

- The existing systems for Favored Stat bonuses and improvements can handle selecting a custom skill and one-time improvements.
- Maximum bonuses for skills and HP are enforced elsewhere in the application.

**Evaluation Criteria:**

- Players can create a character with the Experienced Adventurer class and select a Favored Skill.
- The class correctly applies +15% Luck and +5% to the chosen skill on creation.
- Cheat Death and Cheat Danger may be marked off and function as coin flips when triggered.
- Resilience and Expertise apply their bonuses only within the specified limits.
