## Feature Request: Sync Rules Page with far_county_rules.md

**Background:**
A comprehensive rules reference was added to the repository as `far_county_rules.md`. The existing Rules page in the application summarizes some sections and omits others. For example, under **Core Rules** the website only displays a single paragraph while the markdown file contains three. The spells section is intentionally absent from the markdown and should remain handled by the existing `SpellTable` component.

**Design Changes:**
Ensure the Rules page renders the full content from `far_county_rules.md` so that no paragraphs, tables or lists are missing. The markdown file should be parsed or otherwise transformed to React elements. The spell list must continue to come from `SpellTable` and not from the markdown.

**Impact:**
Players will have the complete rules available directly in the app, improving usability and reducing confusion.

**API Changes:**
None.

**Implementation Details:**

- Import or fetch `far_county_rules.md` in the frontend build.
- Parse the markdown (e.g. using a markdown-to-React library or custom parser).
- Integrate the parsed content into `RulesPage`, skipping the spell list section.
- Add tests verifying that all sections appear.

**Assumptions:**

- `far_county_rules.md` will be bundled with the frontend assets.
- The SpellTable component already covers spell information.

**Evaluation Criteria:**

- All paragraphs and tables from `far_county_rules.md` (except the spell list) appear on the Rules page.
- Existing tests continue to pass.

Status: Completed
