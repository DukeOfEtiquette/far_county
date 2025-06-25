## Feature Request: First-Time Create Redirect

**Background:**
When a new user opens the application and has no saved characters, the home page displays an empty list. This can be confusing because the user must manually navigate to the Create page before they can start.

**Design Changes:**
Automatically check for saved characters when the home page first loads. If none are found, immediately navigate to the Create page so the user can make their first character. This redirect should only occur on the initial load of the home page. If a user later navigates to the home page via the navigation bar or their browser's back button, the Character page should load normally, even if it is blank.

**Impact:**
Streamlines the onboarding experience by guiding first-time users directly to character creation while preserving expected navigation behavior for returning users.

**API Changes:**
None.

**Implementation Details:**

- Use the existing local storage utilities to determine whether any characters exist.
- Trigger a programmatic navigation to `/create` when the home page loads and the character list is empty.
- Ensure this redirect is skipped when the user navigates to the home page through the site's navigation links or browser history.
- Add tests verifying both the redirect on first load and the lack of redirect when navigating home through other means.

**Assumptions:**

- Character data continues to be stored in local storage.
- Routing logic can differentiate between an initial page load and subsequent navigation events.

**Evaluation Criteria:**

- Visiting the site with no saved characters redirects directly to the Create page.
- Clicking the Home link or using the browser's back button always shows the Character page, even if empty.
- All existing tests continue to pass.

Status: Completed
