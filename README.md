# BillingCard Component – Demo Project

## Project Overview
This is a small demo page showcasing tariff plan components (`BillingCard`) built with React and Material-UI (MUI). The components are fully responsive, accessible, and support a custom theme.

---

## Approach and Decisions

1. **Component Architecture**
   - Extracted `BillingCard` into a separate component with TypeScript typing (`BillingCardProps`) for **reusability**.
   - All dynamic data is passed via props: plan name, price, feature list, recommended status, billing period, and `onSelect` callback.

2. **Responsive Design**
   - Used MUI `Grid` with `xs`, `sm`, `md` columns for automatic sizing across different screen widths.
   - Inner elements (buttons, fonts, shadows) adapt to screen sizes via `sx` and breakpoints (`xs`, `sm`).

3. **Custom Theme**
   - Created a theme using `createTheme` with custom colors, typography, and border radius.
   - Theme is applied via `ThemeProvider` in `index.tsx`, allowing all MUI components to inherit the styling.

4. **Accessibility and UX**
   - Used `aria-label`, `aria-labelledby`, and `aria-describedby` for screen reader support.
   - Buttons and interactive elements support focus and hover states.
   - Snackbar notifications display the selected plan to the user.

5. **Trade-offs**
   - Tests and Storybook are not included for simplicity, though they can be added for production-level development.
   - Multi-currency support is currently limited via `Intl.NumberFormat`.

---

## Implementation Process

1. Created the `BillingCard` component with support for a custom theme, props, and responsive layout.
2. Set up the `Demo.tsx` page, mapping an array of plans into `BillingCard`.
3. Added a `Snackbar` component to show the selected plan.
4. Connected a custom theme via `ThemeProvider` and `CssBaseline` for baseline MUI styling.
5. All component styles are written with `sx` and the MUI system, without external CSS.

---

This project demonstrates skills in React, TypeScript, Material-UI, responsive design, and accessible interfaces.
