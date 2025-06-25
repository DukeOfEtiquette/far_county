## Feature Request: Docs Site Dark Mode Default

**Background:**
The documentation site currently loads with the light theme enabled. Users who prefer dark interfaces must switch themes manually on every visit.

**Design Changes:**

- Configure the docs site to initialize in dark mode when no theme preference is stored.
- Keep the existing appearance toggle so users can switch to light mode if desired.

**Impact:**
Starting in dark mode aligns the docs with the rest of the application and reduces eye strain for readers in low-light environments.

**API Changes:**
None.

**Implementation Details:**

- Update `.vitepress/config.ts` to set the default appearance option to `dark`.
- Persist the user-selected theme in local storage so their choice is honored on return visits.

**Assumptions:**

- VitePress supports a `defaultAppearance` or similar configuration for setting the initial theme.
- The appearance toggle will respect the stored preference automatically.

**Evaluation Criteria:**

- Opening the docs site with a fresh browser session loads the dark theme.
- Users can still toggle between dark and light modes, and their preference persists.
  \nStatus: Completed
