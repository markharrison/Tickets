---
applyTo: "*.css"
---

# Styling

- Define the light and dark palettes and token aliases only in
  `tokens.css`.
- In `site.css`, use `var(...)` to reference those tokens for
  colours. Do not hard-code colours or redefine theme tokens there.
- Consider readability in both light and dark themes.
- Support screens as narrow as 320px without horizontal scrolling.
- Keep the booking button visible on mobile screens.
