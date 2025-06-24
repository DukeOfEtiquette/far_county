## Feature Request: Eldritch Theme

**Status: Implemented**

**Background:**
The current application offers dark, western, and light themes. An eldritch theme would provide a mysterious arcane aesthetic for players who prefer a more otherworldly look.

**Design Changes:**
Add a new set of theme classes and colors under `frontend/src/theme` and include the theme in the cycle list. The palette should combine deep purples with eerie green accents.

**Impact:**
Adds more personalization options for users without altering existing themes.

**API Changes:**
None.

**Implementation Details:**
Create an `eldritch` entry in the theme files. Example snippet:

```ts
export const headerClasses: Record<Theme, string> = {
  dark: 'bg-gray-900 text-white border-gray-700 font-serif',
  western: 'bg-charred text-gold border-bronze font-display',
  light: 'bg-white text-gray-900 border-gray-300 font-serif',
  eldritch: 'bg-purple-900 text-green-300 border-green-500 font-mono',
};
```

**Assumptions:**
- Tailwind provides the required purple and green colors.
- Existing theme toggle logic supports another entry without major changes.

**Evaluation Criteria:**
- Eldritch theme appears in the rotation when clicking the logo.
- All tests continue to pass after theme integration.
