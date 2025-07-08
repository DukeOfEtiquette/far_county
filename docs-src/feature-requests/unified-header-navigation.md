## Feature Request: Unified Header and Navigation

**Background:**
The current layout displays a separate header containing the logo and title above the navigation bar. This duplicates screen space on small devices and makes the top of the page feel cluttered.

**Design Changes:**

- Combine the header and navigation bar into a single component.
- Rename the first navigation item from **"Characters"** to **"Far County"** without changing its route.
- Add the existing logo button from the Header component as a final item after **Rules** in the navigation bar.
- Remove the standalone Header component and any containers used solely for layout.
- The resulting top bar should display: `Far County`, `Create`, `Classes`, `Improvements`, `Spells`, `Rules`, and the logo button.

**Impact:**
Simplifies the top-level layout, giving more room for page content and improving clarity on mobile and desktop.

**API Changes:**
None.

**Implementation Details:**

- Update the Navbar component to include the logo button and the renamed first item.
- Delete the Header component and remove its usage from the App layout.
- Adjust tests for Navbar and App to reflect the new structure and remove Header tests.

**Assumptions:**

- Navigation paths remain unchanged except for the renamed label.
- The logo button maintains existing functionality, including theme rotation.

**Evaluation Criteria:**

- Only the navigation bar remains at the top of the application with the specified items.
- All updated unit tests pass.

Status: Completed
