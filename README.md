# E1 UI/UX Brand Kit

This package gives you the base UI/UX styling for the E1 site: luxury black and white, purple/blue/cyan accents, glass cards, glowing borders, premium buttons, form styles, and logo assets.

## Brand Direction

**Trendy. Strong. Luxurious.**

The site should feel like a premium AI-native travel and creator platform.

## Colors

| Token | Hex |
|---|---|
| Onyx Black | `#050509` |
| Midnight | `#1E1E34` |
| Pure White | `#FFFFFF` |
| Luxe Purple | `#7C3AED` |
| Deep Purple | `#4C1D95` |
| Electric Blue | `#2563FF` |
| Cyan Accent | `#18C8FF` |

## Fonts

- Headline: `Inter Bold`
- Body: `Inter`
- Weights: Regular, Medium, Semibold, Bold, Black

## Files

```text
index.html
styles/tokens.css
styles/e1-ui.css
components/E1Hero.jsx
assets/e1-logo-white.svg
assets/e1-logo-black.svg
assets/e1-logo-blue.svg
assets/e1-logo-purple.svg
assets/e1-logo-transparent-white.svg
assets/e1-logo-transparent-black.svg
```

## How to use

### Static HTML

Open `index.html` directly, or move the `styles` and `assets` folders into your website project.

```html
<link rel="stylesheet" href="./styles/e1-ui.css" />
```

### React

Move `components/E1Hero.jsx`, `styles/`, and `assets/` into your React project.

Then import:

```jsx
import E1Hero from "./components/E1Hero";

export default function App() {
  return <E1Hero />;
}
```

## UX Rules

- Keep black and white as the base.
- Use purple, blue, and cyan only for CTAs, borders, hover states, icons, and emphasis.
- Do not overuse accent colors across large text blocks.
- Use strong contrast and clear hierarchy.
- Keep layouts spacious, premium, and easy to scan.
