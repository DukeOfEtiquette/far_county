# Pages & Features

- **/** – create and manage characters.
- **/rules** – quick reference viewer for game PDFs stored in `frontend/public/pdfs`.
- **/spells** – shows all spells in a sortable and filterable table.
- **/classes** – lists all classes with their abilities and spell lists.
- **/abilities** – sortable table of special abilities and which classes start with them.

Character sheets let you update inventory items, spells, and lore after creation using simple Add and delete controls.
The Spells section displays a **Spell Power** value equal to 2 plus your Discipline bonus. Hovering or tapping the label shows this calculation.

The header includes a theme toggle on the logo and navigation links. Clicking "Far County" returns you to the Characters page. Character data is persisted in the browser using `localStorage`. It also offers Export and Import buttons so you can transfer characters via JSON files. After importing a file the app automatically navigates back to the Characters list so you can see the new entries immediately.

When you scroll past the navigation bar a small arrow appears in the bottom-right corner. Click it to smoothly return to the top of the page.
