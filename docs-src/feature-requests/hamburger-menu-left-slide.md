## Feature Request: Mobile Hamburger Menu Slide from Left

**Background:**
On mobile devices, pressing the hamburger icon currently reveals the navigation by sliding it in from the right. Because the toggle is on the left, the motion feels counterintuitive.

**Design Changes:**

- Change the mobile navigation animation so the menu slides in from the left edge.
- Maintain the existing overlay and close interaction.

**Impact:**
Aligns the menu movement with the placement of the hamburger icon, creating a smoother user experience.

**API Changes:**
None.

**Implementation Details:**

- Adjust the CSS or animation logic for the Navbar component so the drawer is positioned off-screen to the left by default.
- When active, translate the drawer from left to right into view.
- Ensure closing the menu and interacting with the overlay still work correctly.

**Assumptions:**

- Only mobile breakpoints display the slide-in drawer.
- Desktop navigation stays the same.

**Evaluation Criteria:**

- On mobile, the navigation drawer slides in from left to right when the hamburger icon is pressed.
- Links remain functional and the overlay behaves as expected.

Status: Completed
