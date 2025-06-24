## Feature Request: Scroll To Top Button

**Background:**
A quick way for users to return to the top of the page improves navigation on long pages. The project currently lacks this convenience.

**Design Changes:**
Add an up-arrow button fixed to the bottom-right of the viewport, above the version number. It appears only after the navigation bar scrolls out of view.

**Impact:**
Enhances usability on long pages without affecting existing workflows.

**API Changes:**
None.

**Implementation Details:**
Implement a new `ScrollToTopButton` React component using `IntersectionObserver` to toggle visibility. Insert it in `App.tsx` and style with existing theme utilities.

**Assumptions:**
The navigation bar has the id `main-nav` for observation.

**Evaluation Criteria:**
The button should show when the navigation bar is not visible and smoothly scroll the page to the top when clicked.
