## Feature Request: Mobile Hamburger Menu

**Background:**
The navigation bar currently displays full menu options on all screen sizes. On small screens this layout consumes significant space and can feel cluttered.

**Design Changes:**
Introduce a hamburger menu icon in the top-right corner of the header for mobile widths. Tapping the icon slides a menu in from the right side of the screen that shows the same navigation options. Selecting a link or tapping outside the menu hides it.

**Impact:**
Improves usability on mobile devices by providing more screen space for content. The desktop experience remains unchanged.

**API Changes:**
No new APIs are required. Navigation state can be managed within React components.

**Implementation Details:**
- Add a hamburger menu component using shadcn/ui primitives.
- Use Tailwind CSS for responsive layout and slide-in animation.
- Manage open/close state with React hooks and close on route change or outside clicks.

**Assumptions:**
- Mobile breakpoint is defined by the existing Tailwind configuration.
- Navigation links already exist and can be reused in the slide-in menu.

**Evaluation Criteria:**
- Menu opens and closes smoothly on mobile screens.
- Selecting a menu item or clicking outside closes the menu.
- All automated tests pass.
