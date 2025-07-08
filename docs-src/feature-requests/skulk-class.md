## Feature Request: Skulk Class

**Background:**
The game currently lacks a stealth-focused class that expands available spells and improvements. Introducing the **Skulk** class will provide players with new options for sneaking, deception, and hit‑and‑run tactics.

**Design Changes:**

- Add "Skulk" to the list of playable classes with Favored Improvements of **Stealth +10%** and **Agility +5%**.
- Define the following Improvements and Improvements for the class:
  - **Shadowstep** – Grants the `shadowstep` spell. Repeating this Improvement allows an additional daily use.
  - **Disappear** – Allows hiding while observed and adds +10 to Stealth when hiding in cover or concealment.
  - **Agile** – Grants +10% Agility once.
  - **Stealthy** – Grants +10% Stealth per selection, stacking up to +90% total.
  - **Sucker Punch** – Deals +2 additional hits to unsuspecting foes, stacking up to +6.
  - **Play Dead** – Temporarily slows metabolism for up to twelve hours while senses are dulled.
  - **Spellcraft** – Randomly grants one of several unique spells (listed below). The ability should display the selected spell name, e.g. "Spellcraft (Befuddle)", and add that spell to the character's spell list.
- Add two new spells exclusive to Skulks:
  - **Spreading Shadows** – Dims all light sources within 20 paces.
  - **Shadowstep** – For ten minutes, allows stepping from one shadow to another nearby once per use.
- Ensure stat tooltips keep Favored Skill bonuses separate from bonuses granted by Improvements like **Stealthy** or **Agile**.

**Impact:**
Adds a stealth class with unique spells and improvements, expanding character diversity and new gameplay strategies.

**API Changes:**

- Update class data structures to include the Skulk and its improvements.
- Extend spell data with the new Skulk‑only spells.
- Modify ability handling so repeated selections of Stealthy and Agile stack separately from Favored bonuses.

**Implementation Details:**

- Create entries in the class, ability, and spell tables for Skulk.
- Update the logic that calculates skill totals to show Favored bonuses and Improvement bonuses separately in tooltips.
- Implement the Spellcraft ability so it randomly selects one spell from its list and displays it in both the Improvements and Spells sections.
- Add tests covering the new stacking rules and Spellcraft functionality.

**Assumptions:**

- Existing systems for classes, spells, and improvements support adding new entries.
- Tooltips can display multiple bonus sources without significant redesign.

**Evaluation Criteria:**

- Players can create a Skulk and see the correct Favored bonuses.
- Selecting Stealthy or Agile updates skill totals and shows stacked bonuses in tooltips.
- Spellcraft chooses a spell at random, lists it under Improvements as "Spellcraft (Spell Name)", and adds the spell to the character's spells.
- The two new spells appear only for characters that gain them via the Skulk class.
