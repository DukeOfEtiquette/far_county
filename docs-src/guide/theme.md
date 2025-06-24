# Styling Themes

The app includes **dark**, **western**, **light**, and **eldritch** themes. Click the logo in the header to cycle through them. The "Far County" text links back to the Characters page. Theme preference is saved in `localStorage` under the key `theme`.

To add a new theme:

1. Create a CSS file under `frontend/src/theme` defining the new color classes.
2. Update `frontend/src/hooks/useTheme.ts` to include the new theme in the `THEMES` array.
3. Update any tests that depend on the theme list.
4. Run `npm test` to ensure everything passes.
