---
applyTo: "*.css"
---

# Styling

- Define the light and dark palettes and token aliases only in `tokens.css`.
- In `site.css`, use `var(...)` to reference those tokens for colours. Do not hard-code colours or redefine theme tokens there.
- Consider readability in both light and dark themes.

- Web site must be adaptive - functionality and visuals must work on both desktop and mobile screens.
- Support screens as narrow as 320px without horizontal scrolling.
