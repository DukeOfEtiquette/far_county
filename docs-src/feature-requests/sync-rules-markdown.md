## Feature Request: Sync Rules Page with far_county_rules.md

Status: Completed

**Background:**
A comprehensive rules reference was added to the repository as `far_county_rules.md`. The existing Rules page in the application summarizes some sections and omits others. For example, under **Core Rules** the website only displays a single paragraph while the markdown file contains three. The spells section is intentionally absent from the markdown and should remain handled by the existing `SpellTable` component.

**Design Changes:**
The Rules page should include the entire text from `far_county_rules.md`, but the page layout and components must remain the same. Use the markdown file purely as a content source and convert its sections into the existing React implementation. Do **not** render the markdown directly. The spell list must continue to come from `SpellTable` and not from the markdown.

**Impact:**
Players will have the complete rules available directly in the app, improving usability and reducing confusion.

**API Changes:**
None.

**Implementation Details:**

- Import or fetch `far_county_rules.md` during the build.
- Scrape the markdown text and map each section to the corresponding JSX elements in `RulesPage`.
- Keep the current component structure; only the text content changes.
- Skip the spell list section so that `SpellTable` continues to handle it.
- Add tests verifying that all sections appear.

**Assumptions:**

- `far_county_rules.md` will be bundled with the frontend assets.
- The SpellTable component already covers spell information.

**Evaluation Criteria:**

- All paragraphs and tables from `far_county_rules.md` (except the spell list) appear on the Rules page.
- Existing tests continue to pass.
