## Feature Request: Scroll to Top Button

**Background:**
Currently users must manually scroll all the way back to the top of a long page. Adding a button improves navigation on long lists or documents.

**Design Changes:**
- Add a fixed arrow button in the bottom-right corner above the version number.
- Button uses theme styles and the ArrowUp icon.
- It only appears after the navigation bar scrolls out of view.

**Impact:**
Improves user experience on long pages without affecting existing workflows.

**API Changes:**
None.

**Implementation Details:**
- New `ScrollToTop` component listens for scroll events to toggle visibility.
- Component rendered in `App.tsx` so it is available on all routes.
- Uses Tailwind classes and lucide-react icon.

**Assumptions:**
- The navigation bar height is stable across pages.

**Evaluation Criteria:**
- Button appears once the navigation bar is not visible.
- Clicking the button smoothly scrolls the page to the top.
