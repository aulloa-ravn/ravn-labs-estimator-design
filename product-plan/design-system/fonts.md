# Typography Configuration

## Google Fonts Import

Add to your HTML `<head>` or CSS:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
```

## Font Usage

- **Headings:** Inter (font-weight: 600–700)
- **Body text:** Inter (font-weight: 400–500)
- **Code/technical/numbers:** JetBrains Mono (font-weight: 400–500)

## Tailwind Usage

Apply via inline style or CSS custom properties:
- Heading/body: `style={{ fontFamily: "'Inter', system-ui, sans-serif" }}`
- Mono: `font-mono` class (configure JetBrains Mono as the mono font)
