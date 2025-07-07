## Feature Request: Skill Row Background Groups

**Background:**
The character sheet lists skills in a single dark background style for every row. To visually group related skills, add a lighter background option that alternates with the existing dark row styling.

**Design Changes:**

- Apply a lighter, theme-aware background to the following skills: **Brawling** and **Shooting**.
- Keep the current dark background for **Grit**, **Might**, **Agility**, **Discipline**, **Vigilance**, and **Luck**.
- Use the same lighter background for **Stealth**, **Bushcraft**, **Medicine**, and **Tinkering**.
- Ensure light and dark backgrounds adapt appropriately to each theme.

**Impact:**
Improves readability of the skills list and makes combat‑ and adventuring‑oriented skills stand out as grouped pairs.

**API Changes:**
None.

**Implementation Details:**

- Update the component that renders skill rows to include a flag or style hook for light backgrounds.
- Add Tailwind classes or theme variables to handle light versus dark backgrounds for each theme.
- Write tests verifying that the correct rows receive light backgrounds under different themes.

**Assumptions:**

- Skill order remains as currently displayed in the character sheet.
- Theme color variables can supply both light and dark background shades.

**Evaluation Criteria:**

- Brawling and Shooting display a lighter background than the save-related skills.
- Stealth, Bushcraft, Medicine, and Tinkering also use the light background.
- Styles are theme‑aware and tests confirm the grouping under all themes.

Status: Completed
